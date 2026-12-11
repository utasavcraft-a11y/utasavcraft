// Central place for animation: GSAP plugins, smooth scrolling (Lenis) and page-ready timing.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
gsap.defaults({ ease: "power3.out", duration: 1 });
if (import.meta.env.DEV) window.__ST = ScrollTrigger; // handy for debugging in the browser console

export { gsap, ScrollTrigger, SplitText, useGSAP };

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const finePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------------------------------------------------------------- smooth scroll */
let lenis = null;

export function initSmoothScroll() {
  if (lenis || reducedMotion()) return lenis;
  lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.95 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis && lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export const getLenis = () => lenis;

/** Scroll to an element, a selector or a y position. Uses Lenis when it is running. */
export function scrollTo(target, { immediate = false, offset = HEADER_OFFSET } = {}) {
  if (lenis) {
    // Lenis already applies the page's CSS scroll-padding-top to element targets
    lenis.scrollTo(target, { immediate, duration: 1.4, force: true });
    return;
  }
  const top =
    typeof target === "number"
      ? target
      : (typeof target === "string" ? document.querySelector(target) : target)?.getBoundingClientRect().top +
        window.scrollY +
        offset;
  if (Number.isFinite(top)) window.scrollTo({ top, behavior: immediate ? "instant" : "smooth" });
}

/** Freeze page scrolling (menus, lightbox, transitions). */
export function lockScroll(lock) {
  if (lenis) lock ? lenis.stop() : lenis.start();
  document.documentElement.classList.toggle("is-locked", lock);
}

/* ---------------------------------------------------------------- page ready
   Pages wait for this before playing their entrance animation:
   - first visit: resolves when the preloader finishes
   - route change: resolves when the transition curtain starts lifting */
let resolveReady;
let ready = new Promise((r) => (resolveReady = r));

export const whenPageReady = () => ready;
export function markPageReady() {
  resolveReady?.();
}
export function resetPageReady() {
  ready = new Promise((r) => (resolveReady = r));
}

/** Space left above a section when jumping to it without Lenis (matches CSS scroll-padding-top). */
export const HEADER_OFFSET = -96;
