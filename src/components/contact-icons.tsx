/** Contact and service icons: 24px grid, heavy 2.2 stroke, hard corners to match the site's label style. `size` is in px. */
type P = { size?: number };
const svg = (size = 20) => ({ viewBox: "0 0 24 24", width: size, height: size, fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true }) as const;

/** Envelope with a "new message" dot. */
export function MailIcon({ size }: P) {
  return (
    <svg {...svg(size)}>
      <path d="M3 8.5V19h18V8.5" />
      <path d="M3 8.5L12 15l9-6.5" />
      <path d="M3 8.5V5h12" />
      <circle cx="19.5" cy="5.5" r="3" fill="var(--orange)" stroke="none" />
    </svg>
  );
}

/** Speech bubble with handset. */
export function ChatIcon({ size }: P) {
  return (
    <svg {...svg(size)}>
      <path d="M3.5 20.5l1.5-4.6A8.5 8.5 0 1 1 8.2 19L3.5 20.5z" />
      <path d="M9.4 8.6c-.5.5-.5 1.5.3 2.9 1 1.7 2.3 2.8 3.9 3.3 1 .3 1.6-.1 2-.7l.2-.7-1.9-1-.9.8c-1-.4-1.9-1.3-2.4-2.3l.8-.9-.8-2-.9.1-.3.5z" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Browser window with a pointer: the portfolio. */
export function SiteIcon({ size }: P) {
  return (
    <svg {...svg(size)}>
      <path d="M2.5 18.5V4.5h19v8" />
      <path d="M2.5 9h19" />
      <path d="M5.5 6.8h.01M8 6.8h.01" strokeWidth="2.6" />
      <path d="M12 12.5l8 3-3.4 1.4L15 20z" fill="currentColor" />
    </svg>
  );
}

/** Shopping bag: an online store. */
export function StoreIcon({ size }: P) {
  return (
    <svg {...svg(size)}>
      <path d="M4.5 8h15l-1.2 12.5H5.7L4.5 8z" />
      <path d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8" />
      <path d="M9 13.5c.6 1.3 1.7 2 3 2s2.4-.7 3-2" />
    </svg>
  );
}

/** Briefcase: a business website. */
export function BriefcaseIcon({ size }: P) {
  return (
    <svg {...svg(size)}>
      <rect x="2.5" y="7" width="19" height="13" rx="1" />
      <path d="M8.5 7V4.5h7V7" />
      <path d="M2.5 13h19" />
      <rect x="10.5" y="11.5" width="3" height="3" fill="currentColor" />
    </svg>
  );
}

/** Pencil over a refresh loop: a redesign. */
export function RedoIcon({ size }: P) {
  return (
    <svg {...svg(size)}>
      <path d="M20 12a8 8 0 0 1-13.7 5.6" />
      <path d="M4 12a8 8 0 0 1 13.7-5.6" />
      <path d="M17.7 3v3.4h-3.4M6.3 21v-3.4h3.4" />
      <path d="M9.5 14.5l.5-2.5 4.6-4.6 2 2-4.6 4.6z" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Globe: several languages. */
export function GlobeIcon({ size }: P) {
  return (
    <svg {...svg(size)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z" />
    </svg>
  );
}

/** Card: online payments. */
export function CardIcon({ size }: P) {
  return (
    <svg {...svg(size)}>
      <rect x="2.5" y="5" width="19" height="14" rx="1" />
      <path d="M2.5 10h19M6 15h4" />
    </svg>
  );
}

/** Sliders: admin panel. */
export function PanelIcon({ size }: P) {
  return (
    <svg {...svg(size)}>
      <path d="M4 7h9M17 7h3M4 17h3M11 17h9M4 12h16" />
      <circle cx="15" cy="7" r="2" fill="currentColor" />
      <circle cx="9" cy="17" r="2" fill="currentColor" />
    </svg>
  );
}

/** Phone: mobile-first design. */
export function PhoneIcon({ size }: P) {
  return (
    <svg {...svg(size)}>
      <rect x="6.5" y="2.5" width="11" height="19" rx="1.5" />
      <path d="M11 18.5h2" />
    </svg>
  );
}
