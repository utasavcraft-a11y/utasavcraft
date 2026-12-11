import { useMemo, useRef, useState } from "react";
import Seo from "../components/Seo.jsx";
import Gallery from "../components/Gallery.jsx";
import { PageHero, CtaBand, InstaBand } from "../components/Sections.jsx";
import usePageAnimations from "../lib/usePageAnimations.js";
import { BRAND, IMG, GALLERY, GALLERY_FILTERS } from "../data/site.js";

export default function Portfolio() {
  const scope = useRef(null);
  usePageAnimations(scope);
  const [filter, setFilter] = useState("all");
  const items = useMemo(
    () => (filter === "all" ? GALLERY : GALLERY.filter((g) => g.category === filter)),
    [filter],
  );

  return (
    <main id="main" ref={scope}>
      <Seo
        title={`Portfolio | Event Decor in Surat | ${BRAND}`}
        description="See wedding gates, engagement stages, birthday backdrops and Ganpati and Navratri mandap decor by Utasavcraft Events in Surat."
      />
      <PageHero
        eyebrow="Our Portfolio"
        title="Signature setups & celebrations"
        lead="Browse by occasion to see how we transform venues across Surat. Tap any photo to view it larger."
        crumb="Portfolio"
        image={IMG.festival}
      />

      <section className="section">
        <div className="container">
          <div className="filters" role="group" aria-label="Filter by occasion" data-anim="stagger">
            {GALLERY_FILTERS.map((f) => {
              const count = f.id === "all" ? GALLERY.length : GALLERY.filter((g) => g.category === f.id).length;
              return (
                <button key={f.id} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                  {f.label} <sup>{count}</sup>
                </button>
              );
            })}
          </div>
          <Gallery items={items} />
          <div style={{ marginTop: "4rem" }}>
            <InstaBand />
          </div>
        </div>
      </section>

      <CtaBand title="Like what you see?" text="Let's create a setup like this for your celebration." />
    </main>
  );
}
