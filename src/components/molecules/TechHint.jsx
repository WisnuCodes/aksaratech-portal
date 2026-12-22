import { createPortal } from "react-dom";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { Info } from "../atoms/StudioIcons";

import { glossary } from "../../data/glossary";

export default function TechHint({ term }) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const trigger = useRef(null);
  const tip = useRef(null);
  const delay = useRef(null);

  function show() {
    clearTimeout(delay.current);
    setVisible(true);
  }
  function hide() {
    clearTimeout(delay.current);
    setVisible(false);
  }
  function leave() {
    clearTimeout(delay.current);
    delay.current = setTimeout(hide, 160);
  }

  useLayoutEffect(() => {
    if (!visible) return;
    const position = () => {
      const box = trigger.current.getBoundingClientRect();
      if (box.bottom < 0 || box.top > innerHeight) {
        hide();
        return;
      }
      const el = tip.current;
      const above = box.bottom + 8 + el.offsetHeight > innerHeight && box.top > innerHeight - box.bottom;
      const x = Math.max(16, Math.min(box.left + box.width/2 - el.offsetWidth/2, innerWidth - el.offsetWidth - 16));
      const y = above ? box.top - el.offsetHeight - 8 : box.bottom + 8;
      el.style.left = x + "px";
      el.style.top = Math.max(8, Math.min(y, innerHeight - el.offsetHeight - 8)) + "px";
      el.style.setProperty("--pointer", (box.left + box.width/2 - x) + "px");
      el.dataset.above = above;
    };
    const outside = e => {
      if (!trigger.current.contains(e.target) && !tip.current.contains(e.target)) hide();
    };
    const escape = e => { if (e.key === "Escape") hide(); };
    position();
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, true);
    return () => {
      clearTimeout(delay.current);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position, true);
    };
  }, [visible]);

  if (!glossary[term]) return null;
  return (
    <span className="tech-hint">
      <button type="button" ref={trigger} aria-label="Penjelasan istilah" aria-describedby={visible ? id : undefined}
        onPointerEnter={e=>{if(e.pointerType==="mouse") show()}}
        onPointerLeave={e=>{if(e.pointerType==="mouse") leave()}}
        onFocus={e=>{if (e.target.matches(":focus-visible")) show()}}
        onBlur={hide} onClick={e=>{if (visible && e.detail && !matchMedia("(hover:hover)").matches) hide(); else show();}}>
        <Info size={18}/>
      </button>
      {visible && createPortal(
        <span id={id} ref={tip} role="tooltip" className="term-tip" onPointerEnter={show}
          onPointerLeave={e=>{if(e.pointerType==="mouse") leave()}}>{glossary[term]}</span>,
        document.body
      )}
    </span>
  );
}
