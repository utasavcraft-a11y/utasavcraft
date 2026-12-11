# Utasavcraft Events: React website

Built with React 19, React Router 7 and Vite. It has the same design and content as the static site in `../utsavcraft-website`.

## Run it
```bash
npm install
npm run dev       # local dev server at http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build locally
```

## Motion & 3D
| Piece | File | What it does |
|---|---|---|
| Preloader | `src/components/Preloader.jsx` | First visit per browser session: monogram draws, counter runs to 100, curtain lifts |
| Page transitions | `src/components/PageTransition.jsx` | Maroon curtain with the page name between routes |
| Smooth scroll | `src/lib/motion.js` | Lenis smooth scrolling, synced with GSAP ScrollTrigger |
| Scroll animations | `src/lib/usePageAnimations.js` | Add `data-anim="up" / "stagger" / "lines" / "words" / "img"` or `data-parallax="8"` to any element |
| Petal scene | `src/three/PetalScene.js` | Three.js: falling rose/marigold petals and gold bokeh over hero photos |
| Mandala scene | `src/three/MandalaScene.js` | Three.js: gold particles that gather into a turning mandala in the call-to-action |
| Cursor | `src/components/Cursor.jsx` | Gold cursor ring (mouse only); `data-cursor="View"` shows a label, `data-magnetic` pulls buttons |

Three.js loads lazily in its own chunk and only renders while a canvas is on screen.
Visitors with "reduce motion" turned on in their system settings get a still, fully visible site: no preloader, no 3D, no smooth scroll.

## Photos
`public/img/*.webp` are made from the untouched originals at high quality (full size + a 900px version for small screens).
The originals are only about 1200–1376px wide, so for a sharper full-screen hero send photos that are 2400px wide or more.
To add one: save `name.webp` (full) and `name-900.webp` (900px wide) in `public/img/`, then add it to `IMG` and `IMG_WIDTH` in `src/data/site.js`.

### Stock photos (stand-ins)
Three services had no photo of their own, so they use free photos from Unsplash for now. Each one shows a small "Photo: … / Unsplash" credit and is **never** used in the portfolio, so visitors aren't told it is Utasavcraft's own work.

| Service | File | Photographer | Source |
|---|---|---|---|
| Society Functions | `society-garba.webp` | Suvankar Naha | https://unsplash.com/photos/woman-in-green-lehenga-dancing-outdoors-d0HEiypVSeI |
| Corporate & College Events | `corporate-stage.webp` | Alexandre Pellaes | https://unsplash.com/photos/speaker-on-stage-addressing-large-audience-6vAjp0pscX0 |
| Theme Decor & Management | `theme-mandap.webp` | Sloshout | https://unsplash.com/photos/a-decorated-stage-with-a-chandelier-and-chandelier-kzBWQDqYqiM |

All three are under the [Unsplash License](https://unsplash.com/license): free for commercial use, no permission needed. The untouched downloads are in `../original-photos/stock-unsplash/`.
**Replace them with your own event photos as soon as you have them:** change `image` and `alt` for that service in `SERVICES` (the credit disappears automatically once the photo isn't in `STOCK_CREDITS`).

## Where things are
| Path | What it is |
|---|---|
| `src/data/site.js` | **All content**: contacts, services, portfolio photos, FAQs, reasons, steps, form options. Edit here first. |
| `src/pages/` | One file per page: Home, About, Services, Portfolio, Faq, Contact, NotFound |
| `src/components/Layout.jsx` | Header (with mobile menu), footer, WhatsApp button, scroll handling |
| `src/components/Sections.jsx` | Shared blocks: page hero, call-to-action band, steps, reasons, Instagram band, service card |
| `src/components/Gallery.jsx` | Photo grid and full-screen viewer |
| `src/components/Seo.jsx` | Per-page title, description, canonical link, social tags and JSON-LD |
| `src/styles/style.css` | All styles |
| `public/img/` | Photos |
| `public/_redirects` | Netlify rules: old `.html` links redirect to the new routes, and every other path goes to the app |

Routes: `/`, `/about`, `/services`, `/portfolio`, `/faq`, `/contact`. Any other path shows the 404 page.

## Common edits
- **Add a portfolio photo:** put the JPG (1600px wide or less) in `public/img/`, then add an entry to `GALLERY` in `src/data/site.js`.
- **Replace a stock photo with your own:** set `image` and `alt` for that service in `SERVICES` (`focus: "50% 20%"` moves the crop if heads get cut off). `image: null` shows the designed placeholder panel.
- **Change a phone number, the budget options or an FAQ:** edit `src/data/site.js`.
- **Custom domain:** change `SITE_URL` in `src/data/site.js`, and the address in `public/robots.txt` and `public/sitemap.xml`.

## Deploy (Netlify)
Netlify reads `netlify.toml` (build command `npm run build`, publish folder `dist`), so you can deploy it either way:
- **From Git:** push this folder to GitHub and import it in Netlify.
- **By drag and drop:** run `npm run build` and drag the `dist/` folder onto the site's **Deploys** page.

## Note on SEO
This is a single-page app, so the page HTML is built in the browser. Google renders JavaScript and will index it. Some social-media link previews (WhatsApp, Facebook) only read the initial HTML, so every page shows the home page's preview card. If per-page previews matter, add prerendering later, for example by moving to React Router's framework mode with `prerender`.
# utasavcraft
# utasavcraft
# utasavcraft
# utasavcraft
