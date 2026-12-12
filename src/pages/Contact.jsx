import { useRef } from "react";
import usePageAnimations from "../lib/usePageAnimations.js";
import { useSearchParams } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import Icon from "../components/Icon.jsx";
import { PageHero } from "../components/Sections.jsx";
import {
  BRAND, IMG, CONTACTS, EMAIL, INSTAGRAM, INSTAGRAM_HANDLE, EVENT_TYPES, GUEST_OPTIONS, BUDGET_OPTIONS, waLink,
} from "../data/site.js";

function ContactItem({ href, icon, label, title, sub }) {
  const body = (
    <>
      <span className="contact-item__icon"><Icon name={icon} /></span>
      <span><small>{label}</small><strong>{title}</strong><span>{sub}</span></span>
    </>
  );
  // mailto: opens the mail app, so it must not open a blank tab
  const newTab = href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return href ? (
    <a className="contact-item" href={href} {...newTab}>{body}</a>
  ) : (
    <div className="contact-item">{body}</div>
  );
}

function formatDate(value) {
  if (!value) return "Not fixed yet";
  return new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function EnquiryForm() {
  const formRef = useRef(null);
  const [params] = useSearchParams();
  const preset = params.get("event");
  const defaultType = EVENT_TYPES.includes(preset) ? preset : "";
  const today = new Date().toISOString().split("T")[0];
  const { primary } = CONTACTS;

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form.reportValidity()) return;
    const d = Object.fromEntries(new FormData(form).entries());
    const lines = [
      `Hi ${primary.name} (${BRAND}), I would like to enquire about an event.`,
      "",
      `Name: ${d.name.trim()}`,
      `Phone: ${d.phone.trim()}`,
      `Event type: ${d.type}`,
      `Date: ${formatDate(d.date)}`,
      `Area / venue: ${d.venue.trim() || "-"}`,
      `Approx. guests: ${d.guests || "-"}`,
      `Budget range: ${d.budget || "-"}`,
    ];
    if (d.notes.trim()) lines.push(`Theme / notes: ${d.notes.trim()}`);
    if (d.contactPref) lines.push(`Preferred contact: ${d.contactPref}`);
    window.open(waLink(primary.wa, lines.join("\n")), "_blank", "noopener");
  };

  return (
    <div className="form-card" id="enquiry" data-anim="up" data-delay="0.15">
      <h2>Quick Event Enquiry</h2>
      <p className="muted">Takes under a minute. Fields marked optional can be left blank.</p>
      <form ref={formRef} onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="f-name">Your name</label>
            <input id="f-name" name="name" required autoComplete="name" />
          </div>
          <div className="field">
            <label htmlFor="f-phone">Phone / WhatsApp</label>
            <input id="f-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" pattern="[0-9+ \-]{10,15}" placeholder="+91" />
          </div>
          <div className="field">
            <label htmlFor="f-type">Event type</label>
            {/* key forces a reset when arriving from a different "Enquire" link */}
            <select id="f-type" name="type" required defaultValue={defaultType} key={defaultType}>
              <option value="">Select…</option>
              {EVENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="f-date">Tentative date <span className="opt">(optional)</span></label>
            <input id="f-date" name="date" type="date" min={today} />
          </div>
          <div className="field">
            <label htmlFor="f-venue">Area / venue in Surat</label>
            <input id="f-venue" name="venue" placeholder="e.g. Vesu, Adajan, Varachha…" />
          </div>
          <div className="field">
            <label htmlFor="f-guests">Approx. guests <span className="opt">(optional)</span></label>
            <select id="f-guests" name="guests" defaultValue="">
              <option value="">Select…</option>
              {GUEST_OPTIONS.map((g) => <option key={g}>{g}</option>)}
            </select>
          </div>
          <div className="field full">
            <label htmlFor="f-budget">Budget range <span className="opt">(optional)</span></label>
            <select id="f-budget" name="budget" defaultValue="">
              <option value="">Prefer to discuss</option>
              {BUDGET_OPTIONS.map((b) => <option key={b}>{b}</option>)}
            </select>
          </div>
          <div className="field full">
            <label htmlFor="f-notes">Theme or notes <span className="opt">(optional)</span></label>
            <textarea id="f-notes" name="notes" placeholder="Colours, theme ideas, reference links, anything else…" />
          </div>
          <div className="field full">
            <label>Best way to reach you</label>
            <div className="radio-row">
              <label><input type="radio" name="contactPref" value="WhatsApp" defaultChecked /> WhatsApp</label>
              <label><input type="radio" name="contactPref" value="Phone call" /> Phone call</label>
            </div>
          </div>
        </div>
        <button className="btn btn--wa" type="submit"><span><Icon name="wa" /> Send Enquiry on WhatsApp</span></button>
        <p className="form-note">
          Your details go straight into a WhatsApp message to {primary.name} ({primary.phone}). Nothing is stored on this website.
        </p>
      </form>
    </div>
  );
}

export default function Contact() {
  const { primary, secondary } = CONTACTS;
  const scope = useRef(null);
  usePageAnimations(scope);
  return (
    <main id="main" ref={scope}>
      <Seo
        title={`Contact & Book | ${BRAND}, Surat`}
        description="Book Utasavcraft Events for your wedding, birthday, society function or festival in Surat. Call or WhatsApp +91 90239 77465 for a free quote."
      />
      <PageHero
        eyebrow="Book Your Event"
        title="Let's create something special"
        lead="Share a few details and we'll get back to you on WhatsApp with ideas and a free quote."
        crumb="Contact"
        image={IMG.weddingGate}
      />

      <section className="section">
        <div className="container contact-grid">
          <div>
            <p className="eyebrow" data-anim="up"><span className="eyebrow__index">(01)</span> Get In Touch</p>
            <h2 data-anim="lines">We'd love to hear about your <em>celebration</em></h2>
            <p className="muted" data-anim="up">Call, WhatsApp or send the form. It opens WhatsApp with your details filled in, so you just press send.</p>
            <div className="contact-list" data-anim="stagger">
              <ContactItem href={waLink()} icon="wa" label="Primary · WhatsApp / Call" title={primary.name} sub={primary.phone} />
              <ContactItem href={waLink(secondary.wa, "")} icon="wa" label="Secondary · WhatsApp / Call" title={secondary.name} sub={secondary.phone} />
              <ContactItem href={`mailto:${EMAIL}`} icon="mail" label="Email" title={EMAIL} sub="Write to us anytime" />
              <ContactItem href={INSTAGRAM} icon="insta" label="Instagram" title={INSTAGRAM_HANDLE} sub="Latest setups & behind the scenes" />
              <ContactItem icon="pin" label="Service area" title="Surat, Gujarat" sub="Surat & surrounding areas" />
            </div>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </main>
  );
}
