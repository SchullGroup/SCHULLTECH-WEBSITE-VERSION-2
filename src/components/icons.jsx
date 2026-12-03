/* Minimal icon set. Photography does the visual work, so this is limited
   to UI arrows, marks and social glyphs. */

export const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4 12L12 4M12 4H6.5M12 4v5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowR = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 8h10M9.2 4.2 13 8l-3.8 3.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Check = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 8.4 6.2 11.6 13 4.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const LinkedIn = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M6.2 8.6H3.4V21h2.8V8.6zM4.8 3a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4zM21 13.8c0-3.3-1.8-4.9-4.2-4.9-1.9 0-2.8 1.1-3.3 1.8V8.6H10.8c0 .8 0 12.4 0 12.4h2.8v-6.9c0-.4 0-.7.1-1 .3-.7 1-1.5 2-1.5 1.5 0 2.1 1.1 2.1 2.8V21H21v-7.2z" />
  </svg>
);

export const Instagram = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="17" cy="7" r="1.1" fill="currentColor" />
  </svg>
);

export const X = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.6 3h3.3l-7.2 8.3L22 21h-6.6l-5.2-6.7L4.2 21H.9l7.7-8.8L.6 3h6.8l4.7 6.2L17.6 3zm-1.2 16h1.8L7.7 4.9H5.8L16.4 19z" />
  </svg>
);

/* Speaker glyphs for the video sound toggle. */
export const SoundOn = () => (
  <svg className="media__on" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 9.5h3.2L12 5.6v12.8L7.2 14.5H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1z" fill="currentColor" />
    <path d="M15.6 9a4 4 0 0 1 0 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    <path d="M18.2 6.6a7.5 7.5 0 0 1 0 10.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

export const SoundOff = () => (
  <svg className="media__off" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 9.5h3.2L12 5.6v12.8L7.2 14.5H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1z" fill="currentColor" />
    <path d="M16.5 9.8l4.2 4.4M20.7 9.8l-4.2 4.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);
