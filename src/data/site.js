// All site content lives here. Edit text, contacts, services, photos and FAQs in this one file.

export const SITE_URL = "https://utasavcraft.netlify.app"; // change when a custom domain is set up
export const BRAND = "Utasavcraft Events";
export const ALT_BRAND = "Utsav Craft Events";
export const TAGLINE = "Your Vision, Our Creation";
export const INSTAGRAM = "https://www.instagram.com/utasavcraftevents";
export const INSTAGRAM_HANDLE = "@utasavcraftevents";
export const EMAIL = "utasavcraft@gmail.com";
export const SERVICE_AREA = "Surat & surrounding areas, Gujarat";

export const CONTACTS = {
  primary: { name: "Pavitra Narola", initials: "PN", role: "Primary contact · Bookings", phone: "+91 90239 77465", tel: "+919023977465", wa: "919023977465" },
  secondary: { name: "Jal Isamaliya", initials: "JI", role: "Secondary contact", phone: "+91 90160 28216", tel: "+919016028216", wa: "919016028216" },
};

export const WA_GREETING = `Hi ${CONTACTS.primary.name} (${BRAND}), I would like to enquire about event planning in Surat.`;
export const waLink = (number = CONTACTS.primary.wa, text = WA_GREETING) =>
  `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

// Each photo has a full-size WebP and a 900px-wide "-900.webp" version (see components/Img.jsx).
// `w` is the full-size width in pixels.
export const IMG = {
  weddingGate: "/img/hero-wedding-gate.webp",
  engagement: "/img/engagement-stage.webp",
  birthday: "/img/birthday-decor.webp",
  festival: "/img/festival-decor.webp",
  // Stock photos (Unsplash License, free for commercial use): illustration only, never in GALLERY
  society: "/img/society-garba.webp",
  corporate: "/img/corporate-stage.webp",
  theme: "/img/theme-mandap.webp",
};
export const IMG_WIDTH = {
  [IMG.weddingGate]: 1376,
  [IMG.engagement]: 1376,
  [IMG.birthday]: 1200,
  [IMG.festival]: 1200,
  [IMG.society]: 1800,
  [IMG.corporate]: 1800,
  [IMG.theme]: 1800,
};

// Credit for the stock photos above. Services with `credit` show a small "Photo: …" note.
export const STOCK_CREDITS = {
  [IMG.society]: { name: "Suvankar Naha", url: "https://unsplash.com/photos/woman-in-green-lehenga-dancing-outdoors-d0HEiypVSeI" },
  [IMG.corporate]: { name: "Alexandre Pellaes", url: "https://unsplash.com/photos/speaker-on-stage-addressing-large-audience-6vAjp0pscX0" },
  [IMG.theme]: { name: "Sloshout", url: "https://unsplash.com/photos/a-decorated-stage-with-a-chandelier-and-chandelier-kzBWQDqYqiM" },
};
export const OG_IMAGE = "/img/og-image.jpg";

export const EVENT_TYPES = [
  "Wedding / Engagement",
  "Birthday Party",
  "Society Function",
  "Navratri / Ganpati",
  "Corporate / College Event",
  "Other Celebration",
];

// image: null shows a designed placeholder panel. Stock photos (see STOCK_CREDITS) are
// stand-ins until Utasavcraft has its own photos of that kind of event. `focus` (optional) is the
// CSS object-position used when the photo is cropped.
export const SERVICES = [
  {
    id: "wedding", icon: "rings", name: "Wedding & Engagement", formValue: "Wedding / Engagement",
    short: "Floral mandaps, grand entry gates, royal reception stages and crystal-lit backdrops, all designed around your story.",
    long: "Your wedding should look like you. We build each setup around the couple's story, venue and colours, from the entry gate your guests walk through to the stage where every photo is taken.",
    image: IMG.weddingGate, alt: "Luxury floral wedding entrance archway with crystal chandeliers and pillar candles by Utasavcraft Events in Surat",
    includes: ["Floral mandap design", "Grand entry gates & walkways", "Reception stage & backdrop", "Engagement / ring ceremony stage", "Haldi, mehendi & sangeet setups", "Lighting, candles & chandeliers"],
  },
  {
    id: "birthday", icon: "cake", name: "Birthday Parties", formValue: "Birthday Party",
    short: "Custom balloon arches, neon signs and themed cake tables for kids' parties, milestone birthdays and small get-togethers.",
    long: "From a first birthday to a fiftieth, we design a backdrop worth gathering around, with balloons, neon, florals and a cake table that ties the theme together.",
    image: IMG.birthday, alt: "Champagne gold and blush balloon backdrop birthday decoration by Utasavcraft Events",
    includes: ["Balloon arches & garlands", "Custom neon signage", "Themed cake table & plinths", "Kids' theme parties", "Milestone birthdays (1st, 18th, 50th…)", "Intimate home setups"],
  },
  {
    id: "society", icon: "society", name: "Society Functions", formValue: "Society Function",
    short: "Stage, seating, lighting and hospitality coordination for residential society get-togethers and annual events.",
    long: "Society events have a lot of moving parts and a lot of people to please. We handle the stage, seating, lighting and coordination so the committee can enjoy the evening too.",
    image: IMG.society, focus: "50% 18%", alt: "Garba dancer in a green lehenga at a residential society Navratri night",
    includes: ["Stage & backdrop", "Seating layout", "Lighting & sound coordination", "Annual day & cultural nights", "Community celebrations", "Hospitality coordination"],
  },
  {
    id: "festival", icon: "diya", name: "Navratri & Ganpati", formValue: "Navratri / Ganpati",
    short: "Traditional decor with brass diyas, marigold and jasmine mandaps and festive lighting for homes and community pandals.",
    long: "Festivals deserve decor that feels traditional and still looks fresh. We combine marigold, jasmine, brass and warm light into mandaps and venues that suit the occasion.",
    image: IMG.festival, alt: "Ganpati and Navratri mandap decor with marigold garlands and brass diyas by Utasavcraft Events",
    includes: ["Ganpati sthapana mandap", "Navratri garba venue decor", "Marigold & jasmine florals", "Brass diyas & traditional props", "Festive fairy & string lighting", "Home & community pandals"],
  },
  {
    id: "corporate", icon: "mic", name: "Corporate & College Events", formValue: "Corporate / College Event",
    short: "Stage branding, annual day setups, product launches and campus fests, all delivered on schedule.",
    long: "When your brand or institution is on stage, details and timing matter. We plan to your schedule and make sure everything is set up before your guests arrive.",
    image: IMG.corporate, alt: "Speaker on a lit stage in front of a large seated audience at a corporate event",
    includes: ["Stage branding & backdrops", "Annual day functions", "Product launches", "College & campus fests", "Award nights", "Seating, lighting & sound"],
  },
  {
    id: "theme", icon: "palette", name: "Theme Decor & Management", formValue: "Other Celebration",
    short: "Concept design, vendor sourcing and on-site supervision. One team handles the event from idea to finale.",
    long: "Have an idea but not sure how to make it real? We turn references and Pinterest boards into a clear theme, source the right vendors and supervise the setup on the day.",
    image: IMG.theme, alt: "Themed mandap with hanging floral pillars, a crystal chandelier and warm stage lighting",
    includes: ["Concept & theme design", "Colour palette & moodboard", "Vendor sourcing in Surat", "Florals, lighting, sound & props", "On-site supervision", "Baby showers, anniversaries & more"],
  },
];

// To add a portfolio photo: put it in public/img/ and add an entry here.
// category must be one of the GALLERY_FILTERS ids below.
export const GALLERY = [
  { category: "wedding", label: "Wedding Gate", title: "Royal Floral & Chandelier Walkway", src: IMG.weddingGate, alt: "Luxury floral wedding entrance archway with crystal chandeliers and pillar candles by Utasavcraft Events in Surat" },
  { category: "engagement", label: "Engagement", title: "Ivory & Blush Draped Stage", src: IMG.engagement, alt: "Ivory and blush draped engagement stage decoration by Utasavcraft Events" },
  { category: "birthday", label: "Birthday", title: "Champagne Gold & Blush Balloon Backdrop", src: IMG.birthday, alt: "Champagne gold and blush balloon backdrop birthday decoration by Utasavcraft Events" },
  { category: "festival", label: "Social & Festival", title: "Ganpati & Navratri Mandap Decor", src: IMG.festival, alt: "Ganpati mandap decor with marigold garlands and brass diyas by Utasavcraft Events" },
];

export const GALLERY_FILTERS = [
  { id: "all", label: "All" },
  { id: "wedding", label: "Wedding & Gate" },
  { id: "engagement", label: "Engagement" },
  { id: "birthday", label: "Birthday" },
  { id: "festival", label: "Social & Festival" },
];

export const REASONS = [
  { title: "Creative Concepts", text: "Personalised themes that suit your venue, your mood and your celebration. No copy-paste setups." },
  { title: "Budget-Friendly Packages", text: "A premium look planned around the budget you have, with clear options before anything is final." },
  { title: "Experienced Team", text: "Skilled decorators and coordinators who know how to set up a venue properly." },
  { title: "Quality Vendor Network", text: "Trusted local Surat vendors for florals, lighting, sound and props, coordinated by us." },
  { title: "On-Time Execution", text: "We set up well before your guests arrive, so there's no last-minute stress on the day." },
  { title: "Clear Communication", text: "Transparent updates from the first call to the finale, so you always know where things stand." },
];

export const STEPS = [
  { title: "Share your vision", text: "Call or WhatsApp us with your date, venue, guest count and any ideas or references." },
  { title: "Concept & quote", text: "We suggest a theme, decor elements and options that fit your budget, with no hidden surprises." },
  { title: "Plan & coordinate", text: "We book and brief the vendors: florals, lighting, sound and props, all handled by one team." },
  { title: "Set up & celebrate", text: "Our team sets up before guests arrive and supervises on-site so you can enjoy every moment." },
];

export const OCCASIONS = ["Weddings", "Engagements", "Haldi & Mehendi", "Birthdays", "Baby Showers", "Society Functions", "Navratri", "Ganpati", "Annual Days", "Product Launches", "Anniversaries", "Theme Parties"];

export const GUEST_OPTIONS = ["Under 50", "50–150", "150–300", "300–500", "500+"];
export const BUDGET_OPTIONS = ["Under ₹25,000", "₹25,000 – ₹75,000", "₹75,000 – ₹2 lakh", "₹2 lakh – ₹5 lakh", "Above ₹5 lakh"];

// `link` adds an optional link after the answer text.
export const FAQS = [
  {
    group: "Planning & booking",
    items: [
      { q: "Which areas do you serve?", a: "We are based in Surat and work across Surat and the surrounding areas of Gujarat. If your venue is outside the city, share the location and we'll confirm." },
      { q: "What kinds of events do you handle?", a: "Weddings and engagements (including haldi, mehendi and sangeet), birthday parties, society functions, Navratri and Ganpati celebrations, corporate and college events, and other occasions such as baby showers and anniversaries.", link: { to: "/services", label: "See all our services" } },
      { q: "How do I book Utasavcraft Events?", a: `Fill in the short form on our contact page. It opens WhatsApp with your details already typed in. You can also call Pavitra on ${CONTACTS.primary.phone} or Jal on ${CONTACTS.secondary.phone}.`, link: { to: "/contact", label: "Go to the contact page" } },
      { q: "How early should I contact you?", a: "As early as you can, especially for wedding season, Navratri and Ganpati, when dates fill up fast. Share your date and we'll confirm availability straight away." },
    ],
  },
  {
    group: "Budget & decor",
    items: [
      { q: "Can you work within my budget?", a: "Yes. We offer budget-friendly packages and plan a premium-looking setup around the budget you share, with clear options so you know exactly what you're getting." },
      { q: "Do you create custom themes?", a: "Every event gets a theme designed for your venue, colours and occasion. Send us references, Pinterest boards or photos you like and we'll build from there." },
      { q: "Do you do small home setups?", a: "Yes. We do everything from intimate birthday and festival setups at home to large wedding and society events." },
    ],
  },
  {
    group: "On the day",
    items: [
      { q: "Do you arrange vendors like flowers, lighting and sound?", a: "Yes. We work with a network of trusted local Surat vendors for florals, lighting, sound and props, and coordinate them for you." },
      { q: "Will your team be there during the event?", a: "Yes. We supervise on-site and complete the setup before your guests arrive, so you can focus on celebrating." },
    ],
  },
];

export const LOCAL_BUSINESS_LD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  additionalType: "https://en.wikipedia.org/wiki/Event_management",
  name: BRAND,
  alternateName: ALT_BRAND,
  slogan: TAGLINE,
  description: "Event planning and decoration in Surat for weddings, engagements, birthdays, society functions, Navratri & Ganpati, and corporate and college events.",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}${OG_IMAGE}`,
  telephone: CONTACTS.primary.tel,
  email: EMAIL,
  address: { "@type": "PostalAddress", addressLocality: "Surat", addressRegion: "Gujarat", addressCountry: "IN" },
  areaServed: [{ "@type": "City", name: "Surat" }, { "@type": "State", name: "Gujarat" }],
  sameAs: [INSTAGRAM],
};
