import { useRef } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import Icon from "../components/Icon.jsx";
import Img from "../components/Img.jsx";
import { PageHero, SectionHead, CtaBand, Steps } from "../components/Sections.jsx";
import usePageAnimations from "../lib/usePageAnimations.js";
import { BRAND, IMG, SERVICES, STOCK_CREDITS } from "../data/site.js";

function ServiceBlock({ service, index }) {
  const reverse = index % 2 === 1;
  const credit = STOCK_CREDITS[service.image];
  return (
    <section className="svc" id={service.id}>
      <div className={`container split${reverse ? " split--reverse" : ""}`}>
        <div className="split__media split__media--wide">
          <div className="img-reveal" data-anim="img">
            {service.image ? (
              <Img src={service.image} alt={service.alt} sizes="(max-width: 900px) 100vw, 50vw" style={{ objectPosition: service.focus }} data-parallax="5" />
            ) : (
              <div className="svc-panel">
                <div><Icon name={service.icon} /><span>{service.name}</span></div>
              </div>
            )}
            {credit && (
              <a className="photo-credit" href={credit.url} target="_blank" rel="noopener noreferrer">
                Photo: {credit.name} / Unsplash
              </a>
            )}
          </div>
        </div>
        <div>
          <span className="svc__tag" data-anim="up">{String(index + 1).padStart(2, "0")}</span>
          <h2 data-anim="lines">{service.name}</h2>
          <p className="lead-para" data-anim="up">{service.long}</p>
          <p className="muted" data-anim="up">{service.short}</p>
          <h3 className="svc__sub" data-anim="up">What we can handle</h3>
          <ul className="chips" data-anim="stagger">
            {service.includes.map((c) => <li key={c}>{c}</li>)}
          </ul>
          <div className="btn-row" data-anim="up">
            <Link className="btn btn--maroon" to={`/contact?event=${encodeURIComponent(service.formValue)}#enquiry`} data-magnetic>
              <span>Enquire about this</span>
            </Link>
            <Link className="btn btn--outline" to="/portfolio" data-magnetic><span>See our work</span></Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Services() {
  const scope = useRef(null);
  usePageAnimations(scope);

  return (
    <main id="main" ref={scope}>
      <Seo
        title={`Services | Wedding, Birthday & Event Decoration in Surat | ${BRAND}`}
        description="Wedding and engagement decor, birthday parties, society functions, Navratri and Ganpati decor, corporate and college events, and theme decor in Surat."
      />
      <PageHero
        eyebrow="Our Services"
        title="Everything your celebration needs"
        lead="Decor, planning and coordination for weddings, birthdays, society functions, festivals and corporate events in Surat."
        crumb="Services"
        image={IMG.birthday}
      />

      <div className="svc-index-bar">
        <nav className="container svc-index" aria-label="Services">
          {SERVICES.map((s, i) => (
            <Link key={s.id} to={`#${s.id}`}><small>0{i + 1}</small> {s.name}</Link>
          ))}
        </nav>
      </div>

      {SERVICES.map((s, i) => <ServiceBlock key={s.id} service={s} index={i} />)}

      <section className="section section--dark">
        <div className="container">
          <SectionHead center eyebrow="How It Works" title="Four simple steps" />
          <Steps />
        </div>
      </section>

      <CtaBand title="Not sure which service you need?" text="Tell us about the occasion and we'll suggest what will work best for your venue and budget." />
    </main>
  );
}
