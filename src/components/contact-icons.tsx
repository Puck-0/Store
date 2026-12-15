/** Contact icons: 24px grid, 2.2 stroke, square caps' feel to match the site's hard-edged label style. */
const base = { viewBox: "0 0 24 24", width: 20, height: 20, fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

export function MailIcon() {
  return (
    <svg {...base}>
      <rect x="2.5" y="5" width="19" height="14" rx="1" />
      <path d="M3 6.5l9 7 9-7" />
    </svg>
  );
}

export function ChatIcon() {
  return (
    <svg {...base}>
      <path d="M3.5 20.5l1.5-4.6A8.5 8.5 0 1 1 8.2 19L3.5 20.5z" />
      <path d="M9.4 8.6c-.5.5-.5 1.5.3 2.9 1 1.7 2.3 2.8 3.9 3.3 1 .3 1.6-.1 2-.7l.2-.7-1.9-1-.9.8c-1-.4-1.9-1.3-2.4-2.3l.8-.9-.8-2-.9.1-.3.5z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SiteIcon() {
  return (
    <svg {...base}>
      <rect x="2.5" y="4" width="19" height="16" rx="1" />
      <path d="M2.5 9h19" />
      <path d="M9 17l6-5.5M10.5 11.5H15V16" />
    </svg>
  );
}
