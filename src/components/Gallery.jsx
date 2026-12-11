import { useCallback, useEffect, useRef, useState } from "react";
import Img from "./Img.jsx";
import { gsap, lockScroll, reducedMotion } from "../lib/motion.js";

function Lightbox({ items, index, onClose, onMove }) {
  const root = useRef(null);
  const closeRef = useRef(null);
  const imgRef = useRef(null);
  const item = items[index];

  // open animation + keyboard + scroll lock
  useEffect(() => {
    const prevFocus = document.activeElement;
    closeRef.current?.focus();
    lockScroll(true);
    if (!reducedMotion()) {
      gsap.fromTo(root.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.45, ease: "power2.out" });
    }
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onMove(-1);
      if (e.key === "ArrowRight") onMove(1);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      lockScroll(false);
      prevFocus?.focus?.();
    };
  }, [onClose, onMove]);

  // each photo glides in
  useEffect(() => {
    if (reducedMotion()) return;
    gsap.fromTo(
      imgRef.current,
      { autoAlpha: 0, scale: 0.94, clipPath: "inset(6% 6% 6% 6%)" },
      { autoAlpha: 1, scale: 1, clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.out" },
    );
  }, [index]);

  return (
    <div
      ref={root}
      className="lightbox is-open"
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button ref={closeRef} className="lightbox__close" aria-label="Close" onClick={onClose}>×</button>
      <button className="lightbox__nav lightbox__nav--prev" aria-label="Previous photo" onClick={() => onMove(-1)}>←</button>
      <figure className="lightbox__figure">
        <img ref={imgRef} src={item.src} alt={item.alt} />
        <figcaption className="lightbox__cap">
          <small>{item.label} · {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</small>
          {item.title}
        </figcaption>
      </figure>
      <button className="lightbox__nav lightbox__nav--next" aria-label="Next photo" onClick={() => onMove(1)}>→</button>
    </div>
  );
}

/** Photo grid with an animated full-screen viewer. `items` should already be filtered (and memoised). */
export default function Gallery({ items }) {
  const [openIndex, setOpenIndex] = useState(null);
  const grid = useRef(null);
  const first = useRef(true);

  const close = useCallback(() => setOpenIndex(null), []);
  const move = useCallback(
    (step) => setOpenIndex((i) => (i === null ? i : (i + step + items.length) % items.length)),
    [items.length],
  );

  // close the viewer and animate the grid when the filter changes
  useEffect(() => {
    setOpenIndex(null);
    if (first.current) {
      first.current = false;
      return;
    }
    if (!reducedMotion() && grid.current) {
      gsap.fromTo(
        grid.current.children,
        { autoAlpha: 0, y: 40, scale: 0.97 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.07, ease: "power3.out", clearProps: "transform,opacity,visibility" },
      );
    }
  }, [items]);

  return (
    <>
      <div className="gallery" ref={grid} data-anim="stagger">
        {items.map((it, i) => (
          <button
            key={it.src + it.title}
            className="gallery__item"
            aria-label={`View larger: ${it.title}`}
            data-cursor="View"
            onClick={() => setOpenIndex(i)}
          >
            <span className="gallery__media">
              <Img src={it.src} alt={it.alt} sizes="(max-width: 760px) 100vw, 50vw" width="1376" height="768" />
            </span>
            <span className="gallery__cap">
              <small>{it.label}</small>
              <span>{it.title}</span>
            </span>
          </button>
        ))}
      </div>
      {openIndex !== null && items[openIndex] && (
        <Lightbox items={items} index={openIndex} onClose={close} onMove={move} />
      )}
    </>
  );
}
