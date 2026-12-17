const paths = {
  overview: "M3 3h8v8H3zM13 3h8v5h-8zM13 11h8v10h-8zM3 14h8v7H3z",
  products: "M3 17v-6l5 1 3-5 3 4 6 2q2 1 1 4v2H3zM3 17h18",
  inventory: "M3 8l9-5 9 5v9l-9 5-9-5zM3 8l9 5 9-5M12 13v9",
  orders: "M5 8h14l-1 13H6zM9 8a3 4 0 016 0",
  coupons: "M3 6h18v4a2 2 0 000 4v4H3v-4a2 2 0 000-4zM14 6v12",
  events: "M4 6h16v15H4zM4 10h16M8 3v5M16 3v5",
  brands: "M3 12V3h9l9 9-9 9zM8 8h.01",
  settings: "M4 7h10M18 7h2M4 17h2M10 17h10M16 4v6M8 14v6",
  search: "M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l5 5",
  plus: "M12 4v16M4 12h16",
  truck: "M2 6h12v11H2zM14 10h4l4 4v3h-8M7 17a2 2 0 100 .1M17 17a2 2 0 100 .1",
  clock: "M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l4 2",
  check: "M4 12l5 5L20 6",
  menu: "M4 7h16M4 12h16M4 17h16",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
};
export type IconName = keyof typeof paths;

export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden>
      <path d={paths[name]} />
    </svg>
  );
}
