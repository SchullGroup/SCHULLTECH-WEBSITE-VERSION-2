import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { REDUCED } from '../hooks';
import { ArrowR } from './icons';
import { Img, pad } from './ui';

const AUTOPLAY_MS = 4500;  // time on each card
const RESUME_MS = 7000;    // quiet period after the visitor touches the carousel

/* Horizontal carousel of service cards.
   Native scrolling with snap, so trackpads and touch swipe work as normal;
   arrows and the auto-advance glide one card at a time; mouse users can drag.
   Auto-advance pauses on hover, focus, interaction, when off-screen, and is
   off entirely under prefers-reduced-motion. */
export default function ServiceCarousel({ services }) {
  const root = useRef(null);
  const track = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const pausedUntil = useRef(0);
  const hovered = useRef(false);
  const visible = useRef(false);
  const drag = useRef(null);

  const step = () => {
    const t = track.current;
    const card = t?.querySelector('.scard');
    if (!card) return 0;
    return card.getBoundingClientRect().width + parseFloat(getComputedStyle(t).columnGap || 0);
  };

  const goTo = useCallback((index) => {
    const t = track.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    t.scrollTo({ left: Math.max(0, Math.min(max, index * step())), behavior: REDUCED ? 'auto' : 'smooth' });
  }, []);

  const current = () => {
    const s = step();
    return s ? Math.round(track.current.scrollLeft / s) : 0;
  };

  const hold = () => { pausedUntil.current = Date.now() + RESUME_MS; };

  // Track which ends are reached, to disable the arrows there.
  useEffect(() => {
    const t = track.current;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = t.scrollWidth - t.clientWidth;
      setEdges({ start: t.scrollLeft <= 2, end: t.scrollLeft >= max - 2 });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    t.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      t.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Auto-advance, looping back to the first card at the end.
  useEffect(() => {
    if (REDUCED) return undefined;
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting; }, { threshold: 0.35 });
    io.observe(root.current);
    const timer = setInterval(() => {
      const t = track.current;
      if (!t || !visible.current || hovered.current || drag.current || document.hidden) return;
      if (Date.now() < pausedUntil.current || root.current.contains(document.activeElement)) return;
      const max = t.scrollWidth - t.clientWidth;
      if (t.scrollLeft >= max - 2) goTo(0);
      else goTo(current() + 1);
    }, AUTOPLAY_MS);
    return () => { clearInterval(timer); io.disconnect(); };
  }, [goTo]);

  // Mouse drag. Touch and trackpads already scroll natively.
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
    hold();
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      track.current.classList.add('is-dragging');
    }
    if (d.moved) track.current.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    if (d.moved) {
      track.current.classList.remove('is-dragging');
      goTo(current()); // settle on the nearest card
      // swallow the click that follows a drag so it doesn't open a card
      const block = (ev) => { ev.preventDefault(); ev.stopPropagation(); };
      track.current.addEventListener('click', block, { capture: true, once: true });
      setTimeout(() => track.current?.removeEventListener('click', block, { capture: true }), 0);
    }
  };

  return (
    <div
      className="scar"
      ref={root}
      data-reveal=""
      role="region"
      aria-roledescription="carousel"
      aria-label="Our services"
      onMouseEnter={() => { hovered.current = true; }}
      onMouseLeave={() => { hovered.current = false; endDrag(); }}
      onTouchStart={hold}
      onWheel={hold}
    >
      <div
        className="scar__track"
        ref={track}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {services.map((s, i) => (
          <Link className="scard" to={`/${s.slug}`} key={s.slug} draggable={false}>
            <div className="scard__img">
              <Img src={s.img} alt="" draggable={false} />
            </div>
            <div className="scard__body">
              <span className="scard__n">{pad(i + 1)}</span>
              <h3 className="scard__t">{s.name}</h3>
              <p className="scard__d">{s.blurb}</p>
              <span className="scard__go">Explore <ArrowR /></span>
            </div>
          </Link>
        ))}
      </div>

      <div className="wrap scar__nav">
        <button
          type="button"
          className="scar__btn"
          aria-label="Previous services"
          disabled={edges.start}
          onClick={() => { hold(); goTo(current() - 1); }}
        >
          <ArrowR />
        </button>
        <button
          type="button"
          className="scar__btn"
          aria-label="Next services"
          disabled={edges.end}
          onClick={() => { hold(); goTo(current() + 1); }}
        >
          <ArrowR />
        </button>
      </div>
    </div>
  );
}
