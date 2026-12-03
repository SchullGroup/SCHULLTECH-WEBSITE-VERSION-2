import { useEffect, useRef, useState } from 'react';
import { REDUCED } from '../hooks';
import { SoundOff, SoundOn } from './icons';

const safePlay = (v) => {
  const p = v.play();
  if (p && p.catch) p.catch(() => {});
};

/* Decorative loop behind the hero panel and the CTA band: silent, no
   controls, never interactive. The source is attached here rather than in
   the markup so it is only fetched where it will be used — not under
   reduced motion and not on a connection that asked to go easy. Wherever
   it is skipped, the poster image underneath still stands in.

   Save-Data is an explicit choice, so it is honoured. effectiveType is a
   rough estimate that routinely reports "3g" on good links, so only real
   2g is excluded. */
export function BgVideo({ src }) {
  const ref = useRef(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const v = ref.current;
    const conn = navigator.connection || {};
    const frugal = conn.saveData === true || /^(2g|slow-2g)$/.test(conn.effectiveType || '');
    if (!v || REDUCED || frugal) return undefined;

    v.muted = true;
    v.src = src;
    const onPlaying = () => setLive(true);
    // preload="none" fetches nothing until asked, and play() is the ask.
    // Don't call load() first — it resets the element and aborts the play.
    const start = () => safePlay(v);
    v.addEventListener('playing', onPlaying, { once: true });
    v.addEventListener('canplay', start, { once: true });
    start();

    let io;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver((es) => {
        es.forEach((e) => (e.isIntersecting ? start() : v.pause()));
      }, { threshold: 0.05 });
      io.observe(v);
    }
    const onVis = () => (document.hidden ? v.pause() : start());
    document.addEventListener('visibilitychange', onVis);

    return () => {
      io?.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      v.removeEventListener('playing', onPlaying);
      v.removeEventListener('canplay', start);
      v.pause();
    };
  }, [src]);

  return (
    <video
      ref={ref}
      className={live ? 'is-live' : undefined}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}

/* Statement video with sound. Browsers block autoplay with audio, so it
   starts muted; the viewer's first interaction anywhere on the page is the
   earliest moment sound is allowed, so it unmutes then. A toggle lets
   anyone mute it again, and it pauses (and mutes) when scrolled out of view
   or when the tab is hidden, so audio never plays off-screen. */
export function SoundVideo({ src, poster, label }) {
  const ref = useRef(null);
  const [muted, setMuted] = useState(true);
  const state = useRef({ userMuted: false, unmuted: false });

  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    const s = state.current;
    const sync = () => setMuted(v.muted);

    v.muted = true;
    safePlay(v);

    const EVENTS = ['pointerdown', 'keydown', 'touchstart', 'wheel'];
    const off = () => EVENTS.forEach((e) => window.removeEventListener(e, unmute));
    function unmute() {
      if (!s.userMuted) {
        v.muted = false;
        v.volume = 0.65;
        s.unmuted = true;
        safePlay(v);
      }
      sync();
      off();
    }
    if (!REDUCED) EVENTS.forEach((e) => window.addEventListener(e, unmute, { once: true, passive: true }));

    const halt = () => { v.pause(); v.muted = true; sync(); };
    const resume = () => {
      if (!s.userMuted && s.unmuted) v.muted = false;
      safePlay(v);
      sync();
    };

    let io;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver((es) => {
        es.forEach((e) => (e.intersectionRatio >= 0.4 ? resume() : halt()));
      }, { threshold: [0, 0.2, 0.4, 0.6, 1] });
      io.observe(v);
    }
    const onVis = () => { if (document.hidden) halt(); };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      off();
      io?.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      v.pause();
    };
  }, []);

  const toggle = (e) => {
    e.stopPropagation();
    const v = ref.current;
    v.muted = !v.muted;
    state.current.userMuted = v.muted;
    if (!v.muted) { v.volume = 0.65; safePlay(v); }
    setMuted(v.muted);
  };

  return (
    <div className="fig media" data-reveal="clip">
      <video
        ref={ref}
        className="media__v"
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
      />
      <button
        className={`media__sound${muted ? ' is-muted' : ''}`}
        type="button"
        aria-label={muted ? 'Unmute' : 'Mute'}
        onClick={toggle}
      >
        <SoundOn />
        <SoundOff />
      </button>
    </div>
  );
}
