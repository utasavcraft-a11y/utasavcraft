import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import Icon from "../components/Icon.jsx";
import Img from "../components/Img.jsx";
import WebGLCanvas from "../components/WebGLCanvas.jsx";
import { SectionHead, CtaBand, Steps, Reasons, InstaBand } from "../components/Sections.jsx";
import usePageAnimations from "../lib/usePageAnimations.js";
import { gsap, ScrollTrigger, SplitText, useGSAP, whenPageReady, finePointer } from "../lib/motion.js";
import { BRAND, IMG, SERVICES, GALLERY, OCCASIONS, LOCAL_BUSINESS_LD } from "../data/site.js";

/* ------------------------------------------------------------------ hero */
function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        const split = SplitText.create(q(".hero__title")[0], { type: "lines", mask: "lines", linesClass: "split-line" });
        gsap.set(q("[data-hero-in]"), { autoAlpha: 0, y: 34 });

        const intro = gsap.timeline({ paused: true });
        intro
          .fromTo(q(".hero__bg img"), { scale: 1.32 }, { scale: 1.06, duration: 2.8, ease: "expo.out" }, 0)
          .fromTo(q(".hero__shade"), { opacity: 1 }, { opacity: 0.85, duration: 2 }, 0)
          .from(split.lines, { yPercent: 118, duration: 1.5, ease: "power4.out", stagger: 0.12 }, 0.2)
          .to(q("[data-hero-in]"), { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.09 }, 0.65);
        whenPageReady().then(() => intro.play());

        // scrolling away: content lifts and fades, photo sinks slower (depth)
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to(q(".hero__content"), { yPercent: -28, autoAlpha: 0, ease: "none", scrollTrigger: st });
        gsap.to(q(".hero__bg"), { yPercent: 22, ease: "none", scrollTrigger: st });
        gsap.to(q(".hero__badge"), { rotate: 200, ease: "none", scrollTrigger: st });

        return () => split.revert();
      });
    },
    { scope: root },
  );

  return (
    <section className="hero" ref={root}>
      <div className="hero__bg">
        <Img src={IMG.weddingGate} alt="Luxury floral wedding entrance archway with crystal chandeliers and pillar candles by Utasavcraft Events in Surat" eager />
      </div>
      <div className="hero__shade" aria-hidden="true" />
      <WebGLCanvas scene="petals" options={(small) => ({ petals: small ? 40 : 95, sparks: small ? 70 : 160 })} />

      <div className="container hero__content">
        <p className="eyebrow" data-hero-in>Surat, Gujarat · Event Planning &amp; Decor</p>
        <h1 className="hero__title">
          Turning special moments into <em>unforgettable</em> memories
        </h1>
        <div className="hero__row">
          <p className="hero__lead" data-hero-in>
            Custom event planning and decoration for weddings, birthdays, society functions and festive celebrations,
            designed around your story and planned within your budget.
          </p>
          <div className="btn-row" data-hero-in>
            <Link className="btn btn--gold" to="/contact" data-magnetic><span>Plan Your Event</span></Link>
            <Link className="btn btn--ghost" to="/portfolio" data-magnetic><span>View Our Work</span></Link>
          </div>
        </div>
      </div>

      <div className="hero__badge" data-hero-in aria-hidden="true">
        <svg viewBox="0 0 120 120">
          <defs>
            <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
          </defs>
          <text>
            <textPath href="#badge-circle">Your Vision · Our Creation · Utasavcraft · </textPath>
          </text>
        </svg>
        <span>✦</span>
      </div>

      <div className="hero__bottom container" data-hero-in>
        <span className="hero__scroll"><i /> Scroll to explore</span>
        <ul className="hero__ticks">
          <li>Customised Planning</li>
          <li>Budget-Friendly Packages</li>
          <li>Trusted Surat Vendors</li>
          <li>On-Time Execution</li>
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ marquee (reacts to scroll speed) */
function Marquee() {
  const root = useRef(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tracks = gsap.utils.toArray(".marquee__track", root.current);
        const tweens = tracks.map((t, i) =>
          gsap.fromTo(t, { xPercent: i % 2 ? -50 : 0 }, { xPercent: i % 2 ? 0 : -50, duration: 46, ease: "none", repeat: -1 }),
        );
        ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 260, 7);
            tweens.forEach((tw) => {
              gsap.to(tw, { timeScale: boost * self.direction, duration: 0.2, overwrite: true });
              gsap.to(tw, { timeScale: self.direction, duration: 1.2, delay: 0.25, ease: "power2.out" });
            });
          },
        });
      });
    },
    { scope: root },
  );
  const words = [...OCCASIONS, ...OCCASIONS];
  return (
    <div className="marquee" ref={root} aria-hidden="true">
      <div className="marquee__track">{words.map((w, i) => <span key={i}>{w}</span>)}</div>
      <div className="marquee__track marquee__track--outline">{words.map((w, i) => <span key={i}>{w}</span>)}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ services list with cursor preview */
function ServicesList() {
  const [active, setActive] = useState(null);
  const preview = useRef(null);

  useEffect(() => {
    if (!finePointer()) return undefined;
    const xTo = gsap.quickTo(preview.current, "x", { duration: 0.7, ease: "power3" });
    const yTo = gsap.quickTo(preview.current, "y", { duration: 0.7, ease: "power3" });
    const onMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div className="svc-list" onMouseLeave={() => setActive(null)}>
      <ul data-anim="stagger">
        {SERVICES.map((s, i) => (
          <li key={s.id}>
            <Link to={`/services#${s.id}`} className="svc-row" onMouseEnter={() => setActive(i)} data-cursor="Explore">
              <span className="svc-row__num">{String(i + 1).padStart(2, "0")}</span>
              <span className="svc-row__name">{s.name}</span>
              <span className="svc-row__desc">{s.short}</span>
              <span className="svc-row__arrow" aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className={`svc-preview${active !== null ? " is-visible" : ""}`} ref={preview} aria-hidden="true">
        <div className="svc-preview__inner">
          {SERVICES.map((s, i) => (
            <div key={s.id} className={`svc-preview__item${active === i ? " is-active" : ""}`}>
              {s.image ? (
                <Img src={s.image} alt="" sizes="420px" style={{ objectPosition: s.focus }} />
              ) : (
                <div className="svc-panel"><div><Icon name={s.icon} /><span>{s.name}</span></div></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ horizontal portfolio rail */
function PortfolioRail() {
  const root = useRef(null);
  const track = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        const distance = () => track.current.scrollWidth - window.innerWidth;
        const scroll = { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: 1 };
        const move = gsap.to(track.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: { ...scroll, pin: true, anticipatePin: 1, invalidateOnRefresh: true },
        });
        gsap.fromTo(q(".rail__progress span"), { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { ...scroll, scrub: true } });
        q(".rail__card").forEach((card) => {
          gsap.fromTo(
            card.querySelector("img"),
            { xPercent: -10 },
            { xPercent: 10, ease: "none", scrollTrigger: { trigger: card, containerAnimation: move, start: "left right", end: "right left", scrub: true } },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <section className="rail" ref={root}>
      <div className="rail__track" ref={track}>
        <div className="rail__intro">
          <p className="eyebrow"><span className="eyebrow__index">(03)</span> Our Portfolio</p>
          <h2>Signature setups &amp; <em>celebrations</em></h2>
          <p className="muted">A few of the setups we've created across Surat. Scroll to browse.</p>
          <Link className="link-arrow" to="/portfolio">View full portfolio</Link>
        </div>
        {GALLERY.map((g, i) => (
          <Link key={g.src} to="/portfolio" className={`rail__card rail__card--${i % 2 ? "low" : "high"}`} data-cursor="View">
            <span className="rail__media"><Img src={g.src} alt={g.alt} sizes="(max-width: 900px) 90vw, 46vw" /></span>
            <span className="rail__cap">
              <small>{String(i + 1).padStart(2, "0")} · {g.label}</small>
              <span>{g.title}</span>
            </span>
          </Link>
        ))}
        <Link className="rail__end" to="/portfolio" data-magnetic data-cursor="Open">
          <span>See the full<br /><em>portfolio</em></span>
        </Link>
      </div>
      <div className="rail__progress container" aria-hidden="true"><span /></div>
    </section>
  );
}

/* ------------------------------------------------------------------ page */
export default function Home() {
  const scope = useRef(null);
  usePageAnimations(scope);

  return (
    <main id="main" ref={scope}>
      <Seo
        title={`${BRAND} | Event Planner & Decorator in Surat, Gujarat`}
        description="Utasavcraft Events (Utsav Craft Events): event planning and decoration in Surat for weddings, engagements, birthdays, society functions, Navratri & Ganpati, and corporate events."
        jsonLd={LOCAL_BUSINESS_LD}
      />

      <Hero />

      <section className="statement section">
        <div className="container">
          <p className="eyebrow" data-anim="up"><span className="eyebrow__index">(01)</span> Who we are</p>
          <p className="statement__text" data-anim="words">
            Utasavcraft is a Surat event studio. We design, decorate and manage weddings, birthdays, festivals and
            society celebrations, turning your vision into a setting your guests will remember long after the last
            photo.
          </p>
          <ul className="statement__facts" data-anim="stagger">
            <li><Icon name="palette" /><strong>Custom themes</strong><span>Designed for your venue, colours and occasion</span></li>
            <li><Icon name="rupee" /><strong>Planned to your budget</strong><span>Clear options before anything is final</span></li>
            <li><Icon name="handshake" /><strong>Trusted local vendors</strong><span>Florals, lighting, sound and props</span></li>
            <li><Icon name="clock" /><strong>On-time setup</strong><span>Ready before your first guest arrives</span></li>
          </ul>
        </div>
      </section>

      <section className="section about-split">
        <div className="container split">
          <div className="split__media">
            <div className="img-reveal" data-anim="img">
              <Img src={IMG.engagement} alt="Ivory and blush draped engagement stage by Utasavcraft Events" sizes="(max-width: 900px) 100vw, 50vw" data-parallax="6" />
            </div>
            <div className="badge-float" data-anim="up" data-delay="0.6"><strong>One team</strong>from concept to final setup</div>
          </div>
          <div>
            <p className="eyebrow" data-anim="up"><span className="eyebrow__index">(02)</span> Welcome to Utasavcraft</p>
            <h2 data-anim="lines">Dream it. Plan it. <em>Celebrate</em> it.</h2>
            <p data-anim="up">
              We design custom themes, coordinate trusted vendors and manage the setup, so you can be a guest at your own
              celebration. From intimate home setups to grand wedding entrances, we bring creative ideas and reliable
              execution without stretching your budget.
            </p>
            <ul className="checklist" data-anim="stagger">
              <li>Themes designed for your venue, colours and occasion</li>
              <li>Florals, lighting, sound and props coordinated by one team</li>
              <li>On-site supervision from setup to finale</li>
            </ul>
            <div data-anim="up"><Link className="link-arrow" to="/about">More about us</Link></div>
          </div>
        </div>
      </section>

      <Marquee />

      <section className="section section--cream" id="services">
        <div className="container">
          <div className="section-head section-head--row">
            <SectionHead index="04" eyebrow="What We Craft" title="We make every celebration special" />
            <p className="muted" data-anim="up">
              Tailored themes, careful coordination and decor that photographs beautifully, for every kind of occasion
              in Surat.
            </p>
          </div>
          <ServicesList />
        </div>
      </section>

      <PortfolioRail />

      <section className="section section--dark">
        <div className="container">
          <SectionHead center index="05" eyebrow="How It Works" title="From first call to final setup" text="A simple, four-step process with one point of contact throughout." textClass="" />
          <Steps />
        </div>
      </section>

      <section className="section" id="why-us">
        <div className="container">
          <SectionHead index="06" eyebrow="Why Choose Us" title="Because we care about every detail" text="Creative ideas and dependable execution, for small home setups and large celebrations alike." />
          <Reasons />
        </div>
      </section>

      <CtaBand />

      <section className="section section--cream insta-section">
        <div className="container"><InstaBand /></div>
      </section>
    </main>
  );
}
