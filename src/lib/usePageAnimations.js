import { gsap, ScrollTrigger, SplitText, useGSAP, whenPageReady } from "./motion.js";

/**
 * Wires up every scroll animation inside `scopeRef` using data attributes, so pages stay declarative:
 *
 *   data-anim="up"       fade + rise when scrolled into view (data-delay="0.2" optional)
 *   data-anim="stagger"  children fade + rise one after another
 *   data-anim="lines"    text reveals line by line from behind a mask
 *   data-anim="words"    words light up as you scroll past (scrubbed)
 *   data-anim="img"      image wipes open and settles from a zoom
 *   data-anim="hero"     page-hero title: lines reveal once the page is ready
 *   data-parallax="12"   element drifts vertically by ±12% while scrolling
 *   data-anim="draw"     element scales in along X (lines/rules), scrubbed
 *
 * Everything is reverted automatically when the page unmounts.
 */
export default function usePageAnimations(scopeRef) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(scopeRef);
        const once = (trigger, start = "top 86%") => ({ trigger, start, once: true });

        // Explicit end values (fromTo) + clearProps: never read "final" styles from the page, because
        // CSS hover transitions on these elements could be mid-flight when ScrollTrigger re-measures.
        const shown = { y: 0, autoAlpha: 1, clearProps: "transform,opacity,visibility" };

        q('[data-anim="up"]').forEach((el) => {
          gsap.fromTo(
            el,
            { y: 48, autoAlpha: 0 },
            { ...shown, duration: 1.2, delay: parseFloat(el.dataset.delay || 0), scrollTrigger: once(el) },
          );
        });

        q('[data-anim="stagger"]').forEach((el) => {
          gsap.fromTo(
            el.children,
            { y: 56, autoAlpha: 0 },
            { ...shown, duration: 1.1, stagger: 0.09, scrollTrigger: once(el, "top 84%") },
          );
        });

        q('[data-anim="lines"]').forEach((el) => {
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            linesClass: "split-line",
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 105,
                duration: 1.15,
                ease: "power4.out",
                stagger: 0.09,
                scrollTrigger: once(el, "top 90%"),
              }),
          });
        });

        q('[data-anim="words"]').forEach((el) => {
          SplitText.create(el, {
            type: "words",
            autoSplit: true,
            onSplit: (self) =>
              gsap.fromTo(
                self.words,
                { opacity: 0.14 },
                {
                  opacity: 1,
                  ease: "none",
                  stagger: 0.06,
                  scrollTrigger: { trigger: el, start: "top 78%", end: "bottom 50%", scrub: 0.6 },
                },
              ),
          });
        });

        q('[data-anim="img"]').forEach((el) => {
          const img = el.querySelector("img, .svc-panel");
          const tl = gsap.timeline({ scrollTrigger: once(el, "top 88%") });
          tl.fromTo(
            el,
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" },
          );
          if (img) tl.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 2, ease: "expo.out" }, 0.15);
        });

        q("[data-parallax]").forEach((el) => {
          const amount = parseFloat(el.dataset.parallax || 10);
          gsap.fromTo(
            el,
            { yPercent: -amount },
            {
              yPercent: amount,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        q('[data-anim="draw"]').forEach((el) => {
          gsap.fromTo(
            el,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              transformOrigin: "left center",
              scrollTrigger: { trigger: el.parentElement, start: "top 75%", end: "bottom 60%", scrub: 0.5 },
            },
          );
        });

        // Inner-page hero: title lines + supporting text, played once the page is ready
        const heroTitle = q('[data-anim="hero"]')[0];
        if (heroTitle) {
          const rest = q("[data-hero-fade]");
          gsap.set(rest, { autoAlpha: 0, y: 30 });
          SplitText.create(heroTitle, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            linesClass: "split-line",
            onSplit: (self) => {
              const tl = gsap.timeline({ paused: true });
              tl.from(self.lines, { yPercent: 110, duration: 1.3, ease: "power4.out", stagger: 0.1 }).to(
                rest,
                { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08, clearProps: "transform,opacity,visibility" },
                0.35,
              );
              whenPageReady().then(() => tl.play());
              return tl;
            },
          });
        }

        // Images and fonts change the page height after load: re-measure triggers
        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener("load", refresh);
        document.fonts?.ready.then(refresh);
        const t = setTimeout(refresh, 600);
        return () => {
          window.removeEventListener("load", refresh);
          clearTimeout(t);
        };
      });

      return () => mm.revert();
    },
    { scope: scopeRef },
  );
}
