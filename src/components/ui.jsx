/* Shared building blocks, ported from the redesign's build/layout.js and
   the repeated blocks in build/pages/*.js. */

import { Fragment, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Arrow, ArrowR } from './icons';
import { REDUCED } from '../hooks';
import sizes from '../data/imgSizes.json';

const isInternal = (href) => href.startsWith('/');

/* Internal paths go through the router; anything else is a plain anchor
   that opens in a new tab. mailto:/tel: links stay in the same tab. */
export function SmartLink({ href, children, ...rest }) {
  if (isInternal(href)) return <Link to={href} {...rest}>{children}</Link>;
  const newTab = /^https?:/.test(href);
  return (
    <a href={href} {...(newTab ? { target: '_blank', rel: 'noopener' } : {})} {...rest}>
      {children}
    </a>
  );
}

export const Btn = ({ href, mod = '', children }) => (
  <SmartLink className={`btn ${mod}`} href={href}>
    <span>{children}</span>
    <Arrow />
  </SmartLink>
);

export const ALink = ({ href, children }) => (
  <SmartLink className="alink" href={href}>
    {children}
    <ArrowR />
  </SmartLink>
);

export const Label = ({ mod = '', children }) => <span className={`label ${mod}`}>{children}</span>;

export const pad = (n) => String(n).padStart(2, '0');

/* Natural width/height of an image in public/assets/img, if known. */
export const size = (src) => sizes[src] || null;
export const dims = (src) => {
  const d = size(src);
  return d ? { width: d.w, height: d.h } : {};
};

/* An <img> that always ships its intrinsic width/height. */
export const Img = ({ src, alt = '', eager = false, ...rest }) => (
  <img src={src} alt={alt} {...dims(src)} loading={eager ? 'eager' : 'lazy'} decoding="async" {...rest} />
);

/* A full-bleed figure that never upscales its source: the frame is capped
   at the image's own width, so a small asset sits at its native size. */
export function Figure({ src, alt, eager = false, ratio = '16/9' }) {
  const d = size(src);
  return (
    <div className="fig fig--ratio" style={d ? { maxWidth: d.w } : undefined} data-ratio={ratio}>
      <Img src={src} alt={alt} eager={eager} />
    </div>
  );
}

/* Only render a banner when the source can carry it. Anything under
   1100px wide would be upscaled and go soft. */
const MIN_BANNER_W = 1100;
export function Banner({ src, alt }) {
  const d = size(src);
  return d && d.w >= MIN_BANNER_W ? <Figure src={src} alt={alt} eager /> : null;
}

/* A continuously travelling row of logos. Each group repeats until it is
   wider than the widest viewport targeted, otherwise the -50% loop would
   leave a gap; the second group is the loop's duplicate. */
export function LogoRow({ items, mod = '' }) {
  const CELL = 196;
  const reps = Math.max(1, Math.ceil(1900 / (items.length * CELL)));
  const group = (hidden) => (
    <div className="logos__g" aria-hidden={hidden || undefined}>
      {Array.from({ length: reps }).flatMap((_, r) =>
        items.map((i) => (
          <div className="logos__i" key={`${r}-${i.img}`}>
            <img src={i.img} alt={hidden ? '' : i.name || ''} loading="lazy" decoding="async" />
          </div>
        )),
      )}
    </div>
  );
  return (
    <div className={`logos ${mod}`}>
      <div className="logos__t" data-marquee="">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}

/* Counts up from zero the first time it scrolls into view. */
export function Count({ n, suffix = '' }) {
  const ref = useRef(null);
  const [text, setText] = useState(`${n}${suffix}`);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    let raf;
    const run = () => {
      if (REDUCED) return;
      const t0 = performance.now();
      const dur = 1400;
      const step = (now) => {
        const p = Math.min(1, Math.max(0, (now - t0) / dur));
        setText(`${(n * (1 - (1 - p) ** 4)).toFixed(0)}${suffix}`);
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    if (!('IntersectionObserver' in window)) { run(); return () => cancelAnimationFrame(raf); }
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { run(); io.disconnect(); } });
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [n, suffix]);
  return <span ref={ref}>{text}</span>;
}

/* Metric row. Each item is { label, d } plus either n/suffix (counted)
   or v (a static value). */
export const Metrics = ({ items, mod = '' }) => (
  <div className={`metrics ${mod}`} data-stagger="80">
    {items.map((m, i) => (
      <div className="metric" data-reveal="" key={m.label}>
        <div className="metric__top">
          <Label mod="label--plain">{m.label}</Label>
          <span className="label label--num">0{i + 1}</span>
        </div>
        <span className="metric__n">{m.v ? m.v : <Count n={m.n} suffix={m.suffix} />}</span>
        <p className="metric__d">{m.d}</p>
      </div>
    ))}
  </div>
);

export const Steps = ({ items }) => (
  <div className="steps" data-stagger="90">
    {items.map((s) => (
      <div className="step" data-reveal="" key={s.n}>
        <span className="step__n">{s.n}</span>
        <h3 className="step__t">{s.t}</h3>
        <p className="step__d">{s.d}</p>
      </div>
    ))}
  </div>
);

export const WhyRows = ({ items }) => (
  <div className="why" data-stagger="70">
    {items.map((w) => (
      <div className="why__row" data-reveal="" key={w.n}>
        <span className="why__n">{w.n}</span>
        <span className="why__t">{w.t}</span>
        <span className="why__tag">{w.tag}</span>
      </div>
    ))}
  </div>
);

/* Numbered text cells (core values, team disciplines). */
export const Cells = ({ items, cols, mod = '' }) => (
  <div className={`cells cells--${cols} ${mod}`} data-stagger="70">
    {items.map((c, i) => (
      <div data-reveal="" key={c.title}>
        <span className="label label--num" style={{ display: 'block', paddingBottom: 'var(--s5)' }}>{pad(i + 1)}</span>
        <h3 className="d4" style={{ paddingBottom: 'var(--s4)' }}>{c.title}</h3>
        <p className="body" style={{ fontSize: '.9375rem' }}>{c.text}</p>
      </div>
    ))}
  </div>
);

/* Team portraits in full colour, name and role beneath. Used on Home and About. */
export const TeamGrid = ({ team, eager = false }) => (
  <div className="team" data-stagger="60">
    {team.map((m) => (
      <figure className="member" data-reveal="" key={m.name}>
        <div className="member__img">
          <img src={m.img} alt={`${m.name}, ${m.role}`} loading={eager ? 'eager' : 'lazy'} decoding="async" />
        </div>
        <figcaption className="member__meta">
          <b>{m.name}</b>
          <span>{m.role}</span>
        </figcaption>
      </figure>
    ))}
  </div>
);

/* Project card. Opens the case study, or — for a project without one —
   the live site in a new tab. */
export const CaseCard = ({ p, eager = false, hidden = false }) => (
  <SmartLink
    className={`case${hidden ? ' is-hidden' : ''}`}
    href={p.overview ? `/${p.slug}` : p.url}
    data-cat={p.cat}
    data-reveal=""
  >
    <div className="case__img">
      <Img src={p.img} alt={p.name} eager={eager} />
      <span className="case__tag">{p.sector}</span>
      <span className="case__view">{p.overview ? 'View details' : 'Visit website'} <Arrow /></span>
    </div>
    <h3 className="case__t">{p.name}</h3>
    <p className="case__d">{p.blurb}</p>
  </SmartLink>
);

/* Section heading: label + title on the left, lead + optional link on the right. */
export const Head = ({ label, title, lead, children, stack = false, style }) => (
  <div className={`head${stack ? ' head--stack' : ''}`} style={style}>
    <div className="head__l">
      <Label>{label}</Label>
      {title && <h2 className="d2" data-reveal="">{title}</h2>}
    </div>
    {(lead || children) && (
      <div className="head__r">
        {lead && <p className="lead" data-reveal="">{lead}</p>}
        {children}
      </div>
    )}
  </div>
);

/* A label-only heading above a logo row. */
export const LogoSection = ({ label, items, mod }) => (
  <section className="section section--sm wrap">
    <div className="head head--stack" style={{ paddingBottom: 'var(--s7)' }}>
      <div className="head__l"><Label>{label}</Label></div>
    </div>
    <LogoRow items={items} mod={mod} />
  </section>
);

/* Page header: breadcrumb, line-by-line headline, lead, buttons. */
export function PageHead({ crumbs, lines, lead, leadStyle, before, children }) {
  return (
    <section className="phead wrap">
      <div className="phead__in">
        <nav className="crumb" data-reveal="">
          <Link to="/">Home</Link>
          {crumbs.map((c) => (
            <Fragment key={c.label}>
              <i>/</i>
              {c.href ? <Link to={c.href}>{c.label}</Link> : <span>{c.label}</span>}
            </Fragment>
          ))}
        </nav>
        {before}
        <h1 className="d1 lines">
          {lines.map((l, i) => (
            // eslint-disable-next-line react/no-array-index-key
            <span className="ln" key={i}><span>{l}</span></span>
          ))}
        </h1>
        {lead && (
          <p className="lead" data-reveal="" style={{ '--d': '200ms', ...leadStyle }}>{lead}</p>
        )}
        {children && (
          <div className="btns" data-reveal="" style={{ '--d': '260ms' }}>{children}</div>
        )}
      </div>
    </section>
  );
}

/* FAQ accordion: one item open at a time, height animated to its content. */
export function Accordion({ items }) {
  const [open, setOpen] = useState(-1);
  const panels = useRef([]);
  const [heights, setHeights] = useState({});

  useEffect(() => {
    const measure = () => {
      const el = panels.current[open];
      setHeights(open >= 0 && el ? { [open]: el.firstElementChild.offsetHeight } : {});
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [open]);

  return (
    <div className="acc">
      {items.map((f, i) => (
        <div className={`acc__i${open === i ? ' open' : ''}`} key={f.q}>
          <button
            className="acc__b"
            type="button"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? -1 : i)}
          >
            {f.q}<i />
          </button>
          <div
            className="acc__p"
            ref={(el) => { panels.current[i] = el; }}
            style={{ height: `${heights[i] || 0}px` }}
          >
            <div>{f.a}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
