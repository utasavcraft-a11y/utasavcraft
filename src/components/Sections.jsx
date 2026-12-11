import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";
import Img from "./Img.jsx";
import WebGLCanvas from "./WebGLCanvas.jsx";
import { IMG, INSTAGRAM, INSTAGRAM_HANDLE, REASONS, STEPS, waLink } from "../data/site.js";

const pad2 = (n) => String(n).padStart(2, "0");

/** Inner-page hero: photo with slow parallax, drifting petals, title revealed line by line. */
export function PageHero({ eyebrow, title, lead, crumb, image = IMG.weddingGate }) {
  return (
    <section className="page-hero">
      <div className="page-hero__bg">
        <Img src={image} alt="" eager data-parallax="8" />
      </div>
      <WebGLCanvas scene="petals" options={(small) => ({ petals: small ? 22 : 40, sparks: small ? 50 : 90 })} />
      <div className="container page-hero__content">
        <ol className="breadcrumb" data-hero-fade>
          <li><Link to="/">Home</Link></li>
          <li aria-current="page">{crumb}</li>
        </ol>
        <p className="eyebrow" data-hero-fade>{eyebrow}</p>
        <h1 data-anim="hero">{title}</h1>
        <p className="page-hero__lead" data-hero-fade>{lead}</p>
      </div>
      <div className="page-hero__scroll" data-hero-fade><span /></div>
    </section>
  );
}

/** Section heading: small index + eyebrow, title revealed line by line, optional intro text. */
export function SectionHead({ index, eyebrow, title, text, center = false, textClass = "muted" }) {
  return (
    <div className={`section-head${center ? " center" : ""}`}>
      <p className="eyebrow" data-anim="up">
        {index && <span className="eyebrow__index">({index})</span>} {eyebrow}
      </p>
      <h2 data-anim="lines">{title}</h2>
      {text && <p className={textClass} data-anim="up" data-delay="0.15">{text}</p>}
    </div>
  );
}

/** Closing call to action over a gold particle mandala (three.js). */
export function CtaBand({
  title = "Let's create something special",
  text = "Tell us your date, venue and the feeling you want guests to walk away with. We'll take it from there.",
}) {
  return (
    <section className="cta-mandala">
      <WebGLCanvas scene="mandala" revealOnView options={(small) => ({ points: small ? 5000 : 11000 })} />
      <div className="cta-mandala__glow" aria-hidden="true" />
      <div className="container cta-mandala__content">
        <p className="eyebrow" data-anim="up">Book your celebration</p>
        <h2 data-anim="lines">{title}</h2>
        <p data-anim="up" data-delay="0.15">{text}</p>
        <div className="btn-row" data-anim="up" data-delay="0.3">
          <Link className="btn btn--gold" to="/contact" data-magnetic><span>Request a Free Quote</span></Link>
          <a className="btn btn--ghost" href={waLink()} target="_blank" rel="noopener noreferrer" data-magnetic>
            <span><Icon name="wa" /> WhatsApp Us</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function Steps() {
  return (
    <div className="steps">
      <div className="steps__track" aria-hidden="true"><span data-anim="draw" /></div>
      <div className="steps__grid" data-anim="stagger">
        {STEPS.map((s, i) => (
          <div key={s.title} className="step">
            <div className="step__num">{pad2(i + 1)}</div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Reasons() {
  return (
    <div className="reasons" data-anim="stagger">
      {REASONS.map((r, i) => (
        <div key={r.title} className="reason">
          <div className="reason__num">{pad2(i + 1)}</div>
          <h3>{r.title}</h3>
          <p>{r.text}</p>
          <span className="reason__glow" aria-hidden="true" />
        </div>
      ))}
    </div>
  );
}

export function InstaBand() {
  return (
    <div className="insta" data-anim="up">
      <div className="insta__icon"><Icon name="insta" /></div>
      <div>
        <h3>See our latest setups on Instagram</h3>
        <p>New decor, behind-the-scenes and recent celebrations: follow <strong>{INSTAGRAM_HANDLE}</strong>.</p>
      </div>
      <a className="btn btn--maroon" href={INSTAGRAM} target="_blank" rel="noopener noreferrer" data-magnetic>
        <span>Follow on Instagram</span>
      </a>
    </div>
  );
}

export function ValueCard({ icon, title, text }) {
  return (
    <article className="card">
      <div className="card__icon"><Icon name={icon} /></div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}
