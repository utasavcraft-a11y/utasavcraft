import { useEffect, useRef } from "react";
import { gsap, finePointer, reducedMotion } from "../lib/motion.js";

/**
 * Gold cursor ring + dot (desktop mouse only).
 * - grows over links and buttons
 * - shows a label over elements with data-cursor="View" (any text)
 * - pulls elements with data-magnetic towards the pointer
 */
export default function Cursor() {
  const ring = useRef(null);
  const dot = useRef(null);
  const label = useRef(null);

  useEffect(() => {
    if (!finePointer() || reducedMotion()) return undefined;
    const root = document.documentElement;
    root.classList.add("has-cursor");

    const rx = gsap.quickTo(ring.current, "x", { duration: 0.55, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.55, ease: "power3" });
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.12, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.12, ease: "power3" });
    let magnet = null;

    const releaseMagnet = () => {
      if (magnet) gsap.to(magnet, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1, 0.4)" });
      magnet = null;
    };

    const onMove = (e) => {
      rx(e.clientX);
      ry(e.clientY);
      dx(e.clientX);
      dy(e.clientY);
      ring.current.classList.add("is-active");

      const m = e.target.closest?.("[data-magnetic]");
      if (m !== magnet) releaseMagnet();
      if (m) {
        magnet = m;
        const r = m.getBoundingClientRect();
        gsap.to(m, {
          x: (e.clientX - (r.left + r.width / 2)) * 0.3,
          y: (e.clientY - (r.top + r.height / 2)) * 0.4,
          duration: 0.5,
          ease: "power3.out",
        });
      }
    };

    const onOver = (e) => {
      const labelled = e.target.closest?.("[data-cursor]");
      const interactive = e.target.closest?.("a, button, summary, select, label, [role='button']");
      const text = e.target.closest?.("input, textarea");
      ring.current.classList.toggle("is-label", !!labelled);
      ring.current.classList.toggle("is-link", !labelled && !!interactive);
      ring.current.classList.toggle("is-text", !!text);
      label.current.textContent = labelled ? labelled.dataset.cursor : "";
    };

    const onLeave = () => ring.current.classList.remove("is-active");
    const onDown = () => ring.current.classList.add("is-down");
    const onUp = () => ring.current.classList.remove("is-down");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <>
      <div className="cursor-ring" ref={ring} aria-hidden="true">
        <span className="cursor-ring__label" ref={label} />
      </div>
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
    </>
  );
}
