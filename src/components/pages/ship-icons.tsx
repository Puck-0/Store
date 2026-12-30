/** Icons for the shipping & returns page: same 24px grid and heavy stroke as the contact icons. */
type P = { size?: number };
const svg = (size = 22) => ({ viewBox: "0 0 24 24", width: size, height: size, fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true }) as const;

export function ConfirmIcon({ size }: P) {
  return (
    <svg {...svg(size)}>
      <rect x="3.5" y="3.5" width="17" height="17" />
      <path d="M8 12.5l3 3 5-6" />
    </svg>
  );
}
export function BoxIcon({ size }: P) {
  return (
    <svg {...svg(size)}>
      <path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z" />
      <path d="M3 7.5l9 4.5 9-4.5M12 12v9" />
    </svg>
  );
}
export function TruckIcon({ size }: P) {
  return (
    <svg {...svg(size)}>
      <path d="M2.5 6.5h11v10h-11zM13.5 10h4l3 3v3.5h-7" />
      <circle cx="7" cy="17.5" r="2" fill="var(--ink)" />
      <circle cx="17" cy="17.5" r="2" fill="var(--ink)" />
    </svg>
  );
}
export function HomeIcon({ size }: P) {
  return (
    <svg {...svg(size)}>
      <path d="M3 11l9-7.5L21 11M5.5 9.5V20.5h13V9.5" />
      <path d="M10 20.5v-5.5h4v5.5" />
    </svg>
  );
}
export function WriteIcon({ size }: P) {
  return (
    <svg {...svg(size)}>
      <path d="M3 5.5h18v13H3z" />
      <path d="M3 6l9 7 9-7" />
    </svg>
  );
}
export function RefundIcon({ size }: P) {
  return (
    <svg {...svg(size)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M14.5 9c-.5-1-1.4-1.5-2.5-1.5-1.4 0-2.5.8-2.5 2 0 3 5 1.6 5 4.5 0 1.2-1.1 2-2.5 2-1.1 0-2.1-.6-2.6-1.6M12 6v1.5M12 16.5V18" />
    </svg>
  );
}
