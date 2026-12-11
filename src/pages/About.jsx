import { useRef } from "react";
import Seo from "../components/Seo.jsx";
import Img from "../components/Img.jsx";
import { PageHero, SectionHead, CtaBand, Reasons, ValueCard } from "../components/Sections.jsx";
import usePageAnimations from "../lib/usePageAnimations.js";
import { BRAND, IMG, CONTACTS, waLink } from "../data/site.js";

const VALUES = [
  { icon: "heart", title: "Personal, not generic", text: "No catalogue copy-paste. Every theme starts with you: your story, your colours, your venue." },
  { icon: "rupee", title: "Honest budgets", text: "We plan a premium-looking event within the budget you set and explain the options clearly before you decide." },
  { icon: "clock", title: "On time, every time", text: "Setup is finished before guests arrive. Your event day should be about celebrating, not chasing vendors." },
];

function Person({ person, greet }) {
  return (
    <div className="person">
      <div className="person__avatar">{person.initials}</div>
      <div>
        <h3>{person.name}</h3>
        <p className="person__role">{person.role}</p>
        <div className="person__links">
          <a href={`tel:${person.tel}`}>{person.phone}</a>
          <a href={waLink(person.wa, greet ? undefined : "")} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  const scope = useRef(null);
  usePageAnimations(scope);

  return (
    <main id="main" ref={scope}>
      <Seo
        title={`About Us | ${BRAND}, Surat`}
        description="Meet Utasavcraft Events, a Surat-based event planning and decoration team. Custom themes, trusted local vendors and on-time execution."
      />
      <PageHero
        eyebrow="About Us"
        title="Your vision, our creation"
        lead="We're a Surat-based event planning and decoration team that turns your ideas into celebrations people remember."
        crumb="About"
        image={IMG.engagement}
      />

      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow" data-anim="up"><span className="eyebrow__index">(01)</span> Our Story</p>
            <h2 data-anim="lines">Celebrations, crafted with <em>care</em></h2>
            <p className="lead-para" data-anim="up">
              <em>Utsav</em> means celebration. We believe every celebration, whether a wedding for five hundred or a
              birthday at home, deserves the same care and attention to detail.
            </p>
            <p data-anim="up">
              Utasavcraft Events was started to give families, societies and businesses in Surat one team that handles
              the whole event: the concept, the decor, the vendors and the setup. You share the vision. We plan it,
              craft it and make sure it's ready before your first guest walks in.
            </p>
            <p className="muted" data-anim="up">
              We work across Surat and the surrounding areas of Gujarat, at banquet halls, lawns, society clubhouses,
              offices, campuses and homes.
            </p>
          </div>
          <div className="split__media">
            <div className="img-reveal" data-anim="img">
              <Img src={IMG.festival} alt="Traditional Ganpati mandap with marigold garlands and brass diyas by Utasavcraft Events" sizes="(max-width: 900px) 100vw, 50vw" data-parallax="6" />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <SectionHead center index="02" eyebrow="What We Believe" title="The way we work" />
          <div className="cards" data-anim="stagger">
            {VALUES.map((v) => <ValueCard key={v.title} {...v} />)}
          </div>
        </div>
      </section>

      <section className="section" id="why-us">
        <div className="container">
          <SectionHead index="03" eyebrow="Why Choose Us" title="Because we care about every detail" />
          <Reasons />
        </div>
      </section>

      <section className="section section--cream" id="team">
        <div className="container">
          <SectionHead
            center
            index="04"
            eyebrow="Talk To Us"
            title="The people behind your event"
            text="Call or WhatsApp either of us directly. You'll speak to the people who plan your event, not a call centre."
          />
          <div className="people" data-anim="stagger">
            <Person person={CONTACTS.primary} greet />
            <Person person={CONTACTS.secondary} />
          </div>
        </div>
      </section>

      <CtaBand title="Ready to plan your celebration?" text="Share a few details and we'll come back with ideas and a free quote." />
    </main>
  );
}
