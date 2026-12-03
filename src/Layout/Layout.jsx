/* Shared chrome: SVG filters, progress bar, nav,
   mobile drawer and footer. Pages render inside <Outlet />. */

import {
  Fragment, useEffect, useLayoutEffect, useRef, useState,
} from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { nav, services, site } from '../data/site';
import { Btn, SmartLink } from '../components/ui';
import { Instagram, LinkedIn, X } from '../components/icons';
import { useReveal } from '../hooks';

/* Merges neighbouring .mark blocks in the hero headline into one shape with
   a concave fillet. Blur + alpha threshold gives the silhouette; the colour
   is then flooded in, because blurring the colour channels washes a
   saturated fill out to pale lavender. */
const FUSE_MATRIX = '0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 26 -13';
const SvgDefs = () => (
  <svg className="svg-defs" aria-hidden="true" focusable="false">
    <defs>
      {[['fuse', '#0E0E10'], ['fuse-accent', '#03228F']].map(([id, color]) => (
        <filter id={id} key={id} x="-12%" y="-12%" width="124%" height="124%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="9" result="b" />
          <feColorMatrix in="b" type="matrix" values={FUSE_MATRIX} result="m" />
          <feFlood floodColor={color} result="c" />
          <feComposite in="c" in2="m" operator="in" />
        </filter>
      ))}
    </defs>
  </svg>
);

function Progress() {
  const bar = useRef(null);
  useEffect(() => {
    const tick = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    window.addEventListener('scroll', tick, { passive: true });
    window.addEventListener('resize', tick);
    tick();
    return () => {
      window.removeEventListener('scroll', tick);
      window.removeEventListener('resize', tick);
    };
  }, []);
  return (
    <div className="progress" aria-hidden="true"><div className="progress__bar" ref={bar} /></div>
  );
}

const navClass = (base) => ({ isActive }) => `${base}${isActive ? ' is-active' : ''}`;

/* A nav item: internal pages go through the router and get the active
   underline; outside addresses (e.g. Training -> Schull.io) open in a new tab. */
function NavItem({ item, base, onClick, children }) {
  if (/^https?:/.test(item.href)) {
    return (
      <a className={base} href={item.href} target="_blank" rel="noopener" onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <NavLink className={navClass(base)} to={item.href} end={item.href === '/'} onClick={onClick}>
      {children}
    </NavLink>
  );
}

function Header({ menuOpen, onToggle }) {
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 4);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav${stuck ? ' is-stuck' : ''}`}>
      <div className="nav__inner">
        <Link className="brand" to="/" aria-label={`${site.name} home`}>
          <img src="/assets/img/logo.png" alt={site.name} width="181" height="32" />
        </Link>
        <nav className="nav__links" aria-label="Primary">
          {nav.map((n) => (
            <NavItem key={n.key} item={n} base="nav__link">{n.label}</NavItem>
          ))}
        </nav>
        <div className="nav__right">
          <Btn href="/contact" mod="btn--sm">Book a consultation</Btn>
          <button className="burger" type="button" aria-label="Menu" aria-expanded={menuOpen} onClick={onToggle}>
            <u><i /><i /><i /></u><span>Menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}

const Drawer = ({ onClose }) => (
  <div className="drawer" role="dialog" aria-label="Menu">
    <nav className="drawer__links">
      {nav.map((n, i) => (
        <NavItem key={n.key} item={n} base="drawer__link" onClick={onClose}>
          {n.label}<em>0{i + 1}</em>
        </NavItem>
      ))}
    </nav>
    <div className="drawer__foot">
      <a href={`mailto:${site.email}`}>{site.email}</a>
      <a href={site.phoneHref}>{site.phone}</a>
      <span>{site.address.join(' ')}</span>
      <span>{site.hours}</span>
    </div>
  </div>
);

const Lines = ({ lines }) => lines.map((l, i) => (
  // eslint-disable-next-line react/no-array-index-key
  <Fragment key={i}>{i > 0 && <br />}{l}</Fragment>
));

const Footer = () => (
  <footer className="footer">
    <div className="wrap">
      <div className="footer__top">
        <div className="footer__brand">
          <Link className="brand" to="/" aria-label={`${site.name} home`}>
            <img src="/assets/img/logo.png" alt={site.name} width="181" height="32" />
          </Link>
          <p className="footer__blurb">
            We combine digital expertise with in-depth knowledge of industry operations to enable
            meaningful transformation and business process modernisation.
          </p>
          <div className="footer__soc">
            <a href={site.social.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn"><LinkedIn /></a>
            <a href={site.social.instagram} target="_blank" rel="noopener" aria-label="Instagram"><Instagram /></a>
            <a href={site.social.x} target="_blank" rel="noopener" aria-label="X"><X /></a>
          </div>
        </div>

        <div className="footer__col">
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Our Services</Link></li>
            <li><Link to="/portfolio">Portfolio</Link></li>
            <li><SmartLink href={nav.find((n) => n.key === 'training').href}>Training</SmartLink></li>
            <li><Link to="/contact">Let’s talk</Link></li>
            <li><SmartLink href={site.newsletter}>Newsletter</SmartLink></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>IT Services</h4>
          <ul>
            {services.map((s) => <li key={s.slug}><Link to={`/${s.slug}`}>{s.short}</Link></li>)}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Connect</h4>
          <ul>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={site.phoneHref}>{site.phone}</a></li>
            <li className="plain">
              <b style={{ fontWeight: 500, color: 'var(--ink)' }}>Nigeria</b><br /><Lines lines={site.address} />
            </li>
            <li className="plain">
              <b style={{ fontWeight: 500, color: 'var(--ink)' }}>USA</b><br /><Lines lines={site.addressUS} />
            </li>
            <li className="plain">{site.hours}</li>
          </ul>
        </div>
      </div>

      <div className="footer__bar">
        <span>© {new Date().getFullYear()} {site.legal}</span>
        <nav>
          <SmartLink href={site.training}>Schull.io</SmartLink>
          <SmartLink href={site.newsletter}>Newsletter</SmartLink>
          <Link to="/contact">Book a consultation</Link>
        </nav>
      </div>
    </div>
  </footer>
);

export default function Layout() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // New page: jump to the top before it paints, and close the menu. The CSS
  // sets scroll-behavior:smooth on <html>, which would otherwise animate the
  // whole way up from wherever the previous page was left.
  useLayoutEffect(() => {
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    getComputedStyle(root).scrollBehavior; // flush so the override applies
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    } catch {
      window.scrollTo(0, 0); // browsers that reject 'instant'
    }
    root.style.scrollBehavior = prev;
    setMenuOpen(false);
  }, [pathname]);

  // The CSS keys the open drawer off body.menu-open; lock page scroll behind it.
  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    document.documentElement.style.overflow = menuOpen ? 'hidden' : '';
    if (!menuOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useReveal(pathname);

  return (
    <>
      <SvgDefs />
      <Progress />
      <Header menuOpen={menuOpen} onToggle={() => setMenuOpen((o) => !o)} />
      <Drawer onClose={() => setMenuOpen(false)} />
      {/* Keyed so that moving between two pages built from the same template
          (one service page to another) remounts and replays the reveals. */}
      <Fragment key={pathname}><Outlet /></Fragment>
      <Footer />
    </>
  );
}
