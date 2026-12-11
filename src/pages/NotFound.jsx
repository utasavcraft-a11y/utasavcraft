import { useRef } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import WebGLCanvas from "../components/WebGLCanvas.jsx";
import usePageAnimations from "../lib/usePageAnimations.js";
import { BRAND } from "../data/site.js";

export default function NotFound() {
  const scope = useRef(null);
  usePageAnimations(scope);
  return (
    <main id="main" className="notfound" ref={scope}>
      <Seo title={`Page not found | ${BRAND}`} description="Page not found." noindex />
      <WebGLCanvas scene="petals" options={(small) => ({ petals: small ? 25 : 50, sparks: 80 })} />
      <div className="notfound__content">
        <h1 data-anim="hero">404</h1>
        <h2 data-hero-fade>This page has moved on to the after-party</h2>
        <p data-hero-fade>The page you're looking for doesn't exist. Let's get you back to the celebration.</p>
        <div className="btn-row" data-hero-fade>
          <Link className="btn btn--gold" to="/" data-magnetic><span>Back to Home</span></Link>
          <Link className="btn btn--ghost" to="/contact" data-magnetic><span>Contact Us</span></Link>
        </div>
      </div>
    </main>
  );
}
