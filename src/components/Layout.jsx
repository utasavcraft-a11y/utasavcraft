import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import Icon from "./Icon.jsx";
import Preloader from "./Preloader.jsx";
import PageTransition from "./PageTransition.jsx";
import Cursor from "./Cursor.jsx";
import { initSmoothScroll, scrollTo, lockScroll, ScrollTrigger, HEADER_OFFSET } from "../lib/motion.js";
import {
  NAV, CONTACTS, EMAIL, INSTAGRAM, INSTAGRAM_HANDLE, BRAND, ALT_BRAND, SERVICES, waLink,
} from "../data/site.js";

export function Brand({ onClick }) {
  return (
    <Link className="brand" to="/" aria-label={`${BRAND} home`} onClick={onClick}>
      <span className="brand__mark">UC</span>
      <span className="brand__text">
        <span className="brand__name">Utasavcraft</span>
        <span className="brand__sub">Events · Surat</span>
      </span>
    </Link>
  );
}

function Header({ solid }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > 320 && y > lastY);
        lastY = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    if (open) lockScroll(true);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      if (open) lockScroll(false);
    };
  }, [open]);

  const cls = ["site-header", solid || scrolled ? "is-solid" : "", hidden && !open ? "is-hidden" : ""].join(" ");

  return (
    <header className={cls}>
      <div className="container nav">
        <Brand />
        <nav className="nav__menu" id="site-menu" aria-label="Main">
          <ul className="nav__links">
            {NAV.map((item, i) => (
              <li key={item.to} style={{ "--i": i }}>
                <NavLink to={item.to} end={item.to === "/"}>
                  <span className="nav__num">0{i + 1}</span>
                  <span className="nav__label" data-text={item.label}>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="nav__mobile-foot">
            <a href={`tel:${CONTACTS.primary.tel}`}>{CONTACTS.primary.phone}</a>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">{INSTAGRAM_HANDLE}</a>
          </div>
        </nav>
        <div className="nav__actions">
          <Link className="btn btn--gold btn--sm nav__cta" to="/contact" data-magnetic>
            <span>Plan Your Event</span>
          </Link>
          <button
            className="nav__toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  const { primary, secondary } = CONTACTS;
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-cta">
          <p className="eyebrow">Have a date in mind?</p>
          <h2 className="footer-cta__title">
            Let's make it <em>unforgettable.</em>
          </h2>
          <div className="footer-cta__actions">
            <Link className="btn-orb" to="/contact" data-magnetic data-cursor="Book">
              <span>Plan your<br />event</span>
            </Link>
            <a className="footer-cta__wa" href={waLink()} target="_blank" rel="noopener noreferrer">
              <Icon name="wa" /> WhatsApp {primary.phone}
            </a>
          </div>
        </div>

        <div className="footer-grid">
          <div>
            <Brand />
            <p className="footer-about">
              Event planning and decoration for weddings, birthdays, society functions, festivals and corporate events
              across Surat, Gujarat.
            </p>
            <div className="socials">
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Icon name="insta" /></a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><Icon name="wa" /></a>
              <a href={`tel:${primary.tel}`} aria-label="Call"><Icon name="phone" /></a>
              <a href={`mailto:${EMAIL}`} aria-label="Email"><Icon name="mail" /></a>
            </div>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              {NAV.slice(1).map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              {SERVICES.map((s) => <li key={s.id}><Link to={`/services#${s.id}`}>{s.name}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4>Get in touch</h4>
            <ul>
              <li><a href={`tel:${primary.tel}`}>{primary.name}<br /><span>{primary.phone}</span></a></li>
              <li><a href={`tel:${secondary.tel}`}>{secondary.name}<br /><span>{secondary.phone}</span></a></li>
              <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
              <li><a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">{INSTAGRAM_HANDLE}</a></li>
              <li>Surat &amp; surrounding areas, Gujarat</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {BRAND} ({ALT_BRAND}). All rights reserved.</span>
          <button className="to-top" onClick={() => scrollTo(0)}>Back to top ↑</button>
        </div>
      </div>
      <div className="footer-wordmark" aria-hidden="true">Utasavcraft</div>
    </footer>
  );
}

/** Top of page on route change; smooth glide to #section links; re-measure scroll animations. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  const prevPath = useRef(pathname);
  useEffect(() => {
    const samePage = prevPath.current === pathname;
    prevPath.current = pathname;
    if (hash) {
      const jump = () => {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (el) scrollTo(el, { immediate: !samePage, offset: HEADER_OFFSET });
      };
      // wait for the new page to render; on a new page, correct once more after fonts/layout settle
      setTimeout(jump, samePage ? 0 : 60);
      if (!samePage) setTimeout(jump, 550);
    } else if (!samePage) {
      scrollTo(0, { immediate: true });
    }
    const t = setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => clearTimeout(t);
  }, [pathname, hash]);
  return null;
}

export default function Layout() {
  const { pathname } = useLocation();
  // pages without a dark hero (the 404 page) get a solid header from the start
  const solidHeader = !NAV.some((n) => n.to === pathname);
  useEffect(() => {
    initSmoothScroll();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Preloader />
      <PageTransition />
      <Cursor />
      <div className="grain" aria-hidden="true" />
      <ScrollManager />
      <Header solid={solidHeader} />
      <Outlet />
      <Footer />
      <a className="wa-float" href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
        <Icon name="wa" />
      </a>
    </>
  );
}
