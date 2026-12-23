import { flushSync } from "react-dom";

const ease = "cubic-bezier(.22,1,.36,1)";
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Slide an element in from x pixels away; negative values enter from the left. */
export function slideIn(element, x) {
  if (element && !still()) element.animate([{ opacity: 0, translate: x + "px 0" }, {}], { duration: 320, easing: ease });
}

/** Apply a state update, then let the children of each list travel from their old place to the new one. */
export function glide(lists, update) {
  const items = () => [lists].flat().flatMap(list => [...list.children]);
  const before = new Map(items().map(item => [item, item.getBoundingClientRect()]));
  flushSync(update);
  if (still()) return;
  for (const item of items()) {
    item.getAnimations().forEach(animation => animation.cancel());
    const from = before.get(item);
    const to = item.getBoundingClientRect();
    if (from && from.left === to.left && from.top === to.top) continue;
    const start = from ? { translate: `${from.left - to.left}px ${from.top - to.top}px` } : { opacity: 0, scale: .96 };
    item.animate([start, {}], { duration: 420, easing: ease });
  }
}

/** Apply a state update, then let the selection frame travel from the old choice to the new one. */
export function moveFrame(group, selector, update) {
  const from = group.querySelector(selector).getBoundingClientRect();
  flushSync(update);
  if (still()) return;
  const frame = group.querySelector(selector);
  const to = frame.getBoundingClientRect();
  frame.animate([{
    transformOrigin: "0 0",
    transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`
  }, { transformOrigin: "0 0", transform: "none" }], { duration: 360, easing: ease });
}

/** Run a synchronous update, then light up each choice it unlocked once the visitor can see it. */
export function lightUnlocked(group, update) {
  const locked = [...group.querySelectorAll(":disabled")];
  update();
  if (still()) return;
  const glow = { backgroundColor: "#ffefbd", boxShadow: "inset 0 0 0 2px #ffce32" };
  const observer = new IntersectionObserver(entries => entries.filter(entry => entry.isIntersecting).forEach(({ target }) => {
    observer.unobserve(target);
    if (!target.matches(":disabled, :has(:disabled)")) target.animate([glow, { ...glow, offset: .6 }, {}], 4000);
  }), { threshold: .6 });
  locked.filter(item => !item.disabled).forEach(item => observer.observe(item.closest("label")?.parentElement ?? item));
}

/** Shake a field sideways to point at its error. */
export function nudge(element) {
  if (!still()) element.animate({ translate: ["0", "-6px", "5px", "-3px", "2px", "0"] }, { duration: 380, easing: "ease-out" });
}
