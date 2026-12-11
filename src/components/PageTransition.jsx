import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { gsap, reducedMotion, resetPageReady, markPageReady, lockScroll } from "../lib/motion.js";
import { NAV } from "../data/site.js";

/**
 * Curtain transition between pages. Internal link clicks are intercepted: the curtain rises over the
 * page, the route changes underneath it, then the curtain lifts away and the new page animates in.
 * Same-page links (#sections), new-tab clicks and back/forward navigation are left alone.
 */
export default function PageTransition() {
  const ref = useRef(null);
  const labelRef = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const covering = useRef(false);

  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.("a[href]");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return; // same page: let the router handle hash/search
      if (reducedMotion()) return;

      e.preventDefault();
      if (covering.current) return;
      covering.current = true;
      resetPageReady();
      lockScroll(true);

      const page = NAV.find((n) => n.to === url.pathname)?.label ?? "Utasavcraft";
      if (labelRef.current) labelRef.current.textContent = page;

      gsap
        .timeline()
        .set(ref.current, { y: 0, yPercent: 100, autoAlpha: 1 })
        .fromTo(labelRef.current, { yPercent: 120 }, { yPercent: 0, duration: 0.7, ease: "power4.out" }, 0.25)
        .to(ref.current, { yPercent: 0, duration: 0.75, ease: "expo.inOut" }, 0)
        .add(() => navigate(url.pathname + url.search + url.hash), "+=0.05");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [navigate]);

  // The new page has rendered under the curtain: lift it.
  useEffect(() => {
    if (!covering.current) return;
    gsap
      .timeline({
        onComplete: () => {
          covering.current = false;
          lockScroll(false);
          gsap.set(ref.current, { y: 0, yPercent: 100, autoAlpha: 0 });
        },
      })
      .to(labelRef.current, { yPercent: -120, duration: 0.5, ease: "power3.in" }, 0.1)
      .add(() => markPageReady(), 0.35)
      .to(ref.current, { yPercent: -100, duration: 0.95, ease: "expo.inOut" }, 0.3);
  }, [pathname]);

  return (
    <div className="curtain" ref={ref} aria-hidden="true">
      <span className="curtain__mono">UC</span>
      <span className="curtain__label-wrap">
        <span className="curtain__label" ref={labelRef} />
      </span>
    </div>
  );
}
