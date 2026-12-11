import { useRef, useState } from "react";
import { gsap, useGSAP, reducedMotion, markPageReady, lockScroll } from "../lib/motion.js";
import { IMG } from "../data/site.js";

const SESSION_KEY = "uc-intro-seen";

function preload(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = img.onerror = () => resolve();
    img.src = src;
  });
}

/** Opening screen on the first visit of a session: monogram draws, counter runs, curtain lifts. */
export default function Preloader() {
  const root = useRef(null);
  const [done, setDone] = useState(() => {
    try {
      return !!sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });

  useGSAP(
    () => {
      if (done || reducedMotion()) {
        markPageReady();
        if (!done) setDone(true);
        return;
      }
      lockScroll(true);
      const q = gsap.utils.selector(root);
      const counter = { v: 0 };
      const setCount = () => {
        q(".preloader__count")[0].textContent = String(Math.round(counter.v)).padStart(3, "0");
        q(".preloader__bar span")[0].style.transform = `scaleX(${counter.v / 100})`;
      };
      const assets = Promise.race([
        Promise.all([document.fonts?.ready, preload(IMG.weddingGate)]),
        new Promise((r) => setTimeout(r, 4000)),
      ]);

      const intro = gsap.timeline();
      intro
        .fromTo(q(".mono-ring"), { strokeDashoffset: 302 }, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" })
        .from(q(".mono-ring-inner"), { scale: 0.6, autoAlpha: 0, transformOrigin: "50% 50%", duration: 1 }, 0.3)
        .from(q(".preloader__letters span"), { yPercent: 110, duration: 1, stagger: 0.08, ease: "power4.out" }, 0.4)
        .from(q(".preloader__name, .preloader__tag"), { autoAlpha: 0, y: 16, stagger: 0.12 }, 0.7)
        .to(counter, { v: 82, duration: 1.5, ease: "power2.out", onUpdate: setCount }, 0);

      assets.then(() => {
        intro.then(() => {
          gsap
            .timeline({
              onComplete: () => {
                try {
                  sessionStorage.setItem(SESSION_KEY, "1");
                } catch {
                  /* private mode */
                }
                lockScroll(false);
                setDone(true);
              },
            })
            .to(counter, { v: 100, duration: 0.45, ease: "power1.inOut", onUpdate: setCount })
            .to(q(".preloader__inner, .preloader__meta"), { autoAlpha: 0, y: -30, duration: 0.6, ease: "power3.in" }, "+=0.1")
            .add(() => markPageReady(), "-=0.1")
            .to(q(".preloader__panel"), { yPercent: -100, duration: 1.2, ease: "expo.inOut", stagger: 0.08 }, "<");
        });
      });
    },
    { scope: root },
  );

  if (done) return null;

  return (
    <div className="preloader" ref={root} aria-hidden="true">
      <div className="preloader__panel preloader__panel--main">
        <div className="preloader__inner">
          <div className="preloader__mono">
            <svg viewBox="0 0 100 100">
              <circle className="mono-ring" cx="50" cy="50" r="48" pathLength="302" strokeDasharray="302" />
              <circle className="mono-ring-inner" cx="50" cy="50" r="41" />
            </svg>
            <span className="preloader__letters">
              <span>U</span>
              <span>C</span>
            </span>
          </div>
          <p className="preloader__name">Utasavcraft Events</p>
          <p className="preloader__tag">Your Vision · Our Creation</p>
        </div>
        <div className="preloader__meta">
          <span>Surat · Gujarat</span>
          <span className="preloader__count">000</span>
        </div>
        <div className="preloader__bar"><span /></div>
      </div>
      <div className="preloader__panel preloader__panel--gold" />
    </div>
  );
}
