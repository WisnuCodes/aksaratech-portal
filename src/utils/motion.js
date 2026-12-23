import { flushSync } from "react-dom";

const ease = "cubic-bezier(.22,1,.36,1)";
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Slide an element in from x pixels away; negative values enter from the left. */
export function slideIn(element, x) {
  if (element && !still()) element.animate([{ opacity: 0, translate: x + "px 0" }, {}], { duration: 320, easing: ease });
}

/** Apply a state update, then let the children of `list` travel from their old place to the new one. */
export function glide(list, update) {
  const before = new Map([...list.children].map(item => [item, item.getBoundingClientRect()]));
  flushSync(update);
  if (still()) return;
  for (const item of list.children) {
    item.getAnimations().forEach(animation => animation.cancel());
    const from = before.get(item);
    const to = item.getBoundingClientRect();
    const start = from ? { translate: `${from.left - to.left}px ${from.top - to.top}px` } : { opacity: 0, scale: .96 };
    item.animate([start, {}], { duration: 420, easing: ease });
  }
}
