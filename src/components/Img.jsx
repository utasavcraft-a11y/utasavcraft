import { IMG_WIDTH } from "../data/site.js";

/**
 * Responsive photo: serves the 900px version on small screens / small slots and the full original
 * resolution everywhere else. Pass `eager` for above-the-fold images.
 */
export default function Img({ src, alt = "", sizes = "100vw", eager = false, ...rest }) {
  const full = IMG_WIDTH[src];
  const small = src.replace(/\.webp$/, "-900.webp");
  return (
    <img
      src={src}
      srcSet={full ? `${small} 900w, ${src} ${full}w` : undefined}
      sizes={sizes}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      decoding="async"
      {...rest}
    />
  );
}
