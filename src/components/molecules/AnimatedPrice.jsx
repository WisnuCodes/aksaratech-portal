import { useEffect, useRef } from "react";
import { formatRupiah } from "../../utils/documentEngine";

export default function AnimatedPrice({ amount }) {
  const visible = useRef(null);
  const previous = useRef(amount);
  useEffect(() => {
    const node = visible.current;
    const from = previous.current;
    if (from === amount || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.textContent = formatRupiah(amount);
      previous.current = amount;
      return;
    }
    let frame;
    const start = performance.now();
    function paint(now) {
      const progress = Math.min(1, Math.max(0, (now-start)/270));
      previous.current = Math.round(amount + (from-amount) * (1-progress)**3);
      node.textContent = formatRupiah(previous.current);
      if (progress < 1) frame = requestAnimationFrame(paint);
    }
    node.textContent = formatRupiah(from);
    frame = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(frame);
  }, [amount]);

  return <>
    <span className="sr-text">{formatRupiah(amount)}</span>
    <span className="price-digits" ref={visible} aria-hidden="true">{formatRupiah(amount)}</span>
  </>;
}
