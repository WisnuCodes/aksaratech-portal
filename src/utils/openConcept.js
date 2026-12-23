import { flushSync } from "react-dom";

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const loadPortfolio = () => import("../pages/PortfolioPage");
/** Fetch the page on hover or focus; a failed fetch is retried on the click. */
export const warmPortfolio = () => {loadPortfolio().catch(() => {})};

function appears(selector) {
  return new Promise(resolve => {
    const check = () => {
      const element = document.querySelector(selector);
      if (!element) return;
      observer.disconnect();
      resolve(element);
    };
    const observer = new MutationObserver(check);
    observer.observe(document.body, { childList: true, subtree: true });
    check();
    setTimeout(() => {observer.disconnect(); resolve(null)}, 1500);
  });
}

/** Grow the clicked artwork into the portfolio preview. Falls back to a plain visit. */
export async function openConcept(event, navigate, to) {
  if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
    || !document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  event.preventDefault();
  const art = event.currentTarget.querySelector(".concept-art");
  const ready = await Promise.race([loadPortfolio().then(() => true, () => false), wait(400).then(() => false)]);
  if (!ready || !art) return navigate(to);

  let target;
  art.style.viewTransitionName = "konsep";
  const transition = document.startViewTransition(async () => {
    flushSync(() => navigate(to));
    const preview = await appears(".concept-content .concept-art");
    art.style.viewTransitionName = "";
    window.scrollTo({ top: 0, behavior: "instant" });
    // On phones the preview sits below the first screen, so the selected thumbnail receives the artwork.
    target = [preview, document.querySelector(".concept-gallery [aria-pressed=true] .concept-art")]
      .find(element => element && element.getBoundingClientRect().top < innerHeight * .85);
    if (target) target.style.viewTransitionName = "konsep";
  });
  try {
    await transition.finished;
  } catch {
    // The visit itself already happened; only the animation was skipped.
  } finally {
    art.style.viewTransitionName = "";
    if (target) target.style.viewTransitionName = "";
  }
}
