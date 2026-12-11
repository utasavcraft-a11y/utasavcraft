import { useEffect, useRef, useState } from "react";
import { reducedMotion } from "../lib/motion.js";

// Scenes are loaded on demand so three.js never delays the first paint.
const SCENES = {
  petals: () => import("../three/PetalScene.js"),
  mandala: () => import("../three/MandalaScene.js"),
};

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Mounts a three.js scene into a full-bleed canvas.
 * Renders only while on screen and the tab is visible; skipped entirely for reduced motion / no WebGL.
 */
export default function WebGLCanvas({ scene, options, className = "", revealOnView = false }) {
  const canvasRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reducedMotion() || !webglAvailable()) return undefined;
    const canvas = canvasRef.current;
    let instance = null;
    let visible = false;
    let disposed = false;
    let io, ro;

    const sync = () => {
      if (!instance) return;
      if (visible && !document.hidden) instance.start();
      else instance.stop();
    };

    SCENES[scene]().then(({ default: Scene }) => {
      if (disposed) return;
      const small = window.innerWidth < 768;
      const opts = typeof options === "function" ? options(small) : options;
      try {
        instance = new Scene(canvas, opts);
      } catch (err) {
        console.warn("WebGL scene could not start", err);
        return;
      }
      ro = new ResizeObserver(() => instance.resize());
      ro.observe(canvas);
      io = new IntersectionObserver(
        ([entry]) => {
          visible = entry.isIntersecting;
          if (visible && revealOnView && entry.intersectionRatio > 0.25) instance.reveal?.();
          sync();
        },
        { threshold: [0, 0.25, 0.5] },
      );
      io.observe(canvas);
      document.addEventListener("visibilitychange", sync);
      requestAnimationFrame(() => setReady(true));
    });

    return () => {
      disposed = true;
      io?.disconnect();
      ro?.disconnect();
      document.removeEventListener("visibilitychange", sync);
      instance?.dispose();
    };
    // options are read once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene, revealOnView]);

  return <canvas ref={canvasRef} className={`webgl ${ready ? "is-ready" : ""} ${className}`} aria-hidden="true" />;
}
