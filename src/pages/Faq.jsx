import { useRef } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import { PageHero, CtaBand } from "../components/Sections.jsx";
import usePageAnimations from "../lib/usePageAnimations.js";
import { BRAND, IMG, FAQS } from "../data/site.js";

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.flatMap((g) =>
    g.items.map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a } })),
  ),
};

export default function Faq() {
  const scope = useRef(null);
  usePageAnimations(scope);

  return (
    <main id="main" ref={scope}>
      <Seo
        title={`FAQ | ${BRAND}, Surat`}
        description="Common questions about booking Utasavcraft Events in Surat: service areas, budgets, custom themes, vendors and on-site setup."
        jsonLd={FAQ_LD}
      />
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        lead="Answers to the questions we hear most. Can't find yours? Just ask us on WhatsApp."
        crumb="FAQ"
        image={IMG.engagement}
      />

      <section className="section">
        <div className="container faq">
          {FAQS.map((group, gi) => (
            <div className="faq__group" key={group.group}>
              <div className="faq__aside">
                <span className="faq__index" data-anim="up">0{gi + 1}</span>
                <h2 data-anim="lines">{group.group}</h2>
              </div>
              <div data-anim="stagger">
                {group.items.map((it, qi) => (
                  <details key={it.q} open={gi === 0 && qi === 0}>
                    <summary>{it.q}</summary>
                    <div className="faq__answer">
                      <p>
                        {it.a}
                        {it.link && <> <Link to={it.link.to}>{it.link.label}</Link>.</>}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBand title="Still have a question?" text="Message us on WhatsApp. We're happy to help you plan." />
    </main>
  );
}
