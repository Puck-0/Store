import { useId } from "react";

/**
 * ASport "Cut A" mark: ASPORT in Anton italic, the A sliced by three speed lanes
 * (buttons / signal / highlight colors from the store theme) that shoot out to the left. The wordmark inherits the surrounding
 * text colour (currentColor), so it works on the light header and the dark footer alike.
 * The store name is exposed to assistive tech.
 */
export function Logo({ name, className = "" }: { name: string; className?: string }) {
  const id = useId().replace(/:/g, "");
  const mask = `asport-cut-${id}`;
  return (
    <span className={`flex max-w-full items-center ${className}`}>
      <svg
        role="img"
        aria-label={name}
        viewBox="-64 -67 306 69"
        fill="none"
        className="h-[1.55em] w-auto shrink-0 text-[1rem] min-[400px]:text-[1.1rem] sm:text-[1.5rem]"
      >
        <mask id={mask} maskUnits="userSpaceOnUse" x="-80" y="-80" width="400" height="100">
          <rect x="-80" y="-80" width="400" height="100" fill="#fff" />
          <rect x="-60" y="-46" width="100" height="3" fill="#000" />
          <rect x="-60" y="-32" width="100" height="3" fill="#000" />
          <rect x="-60" y="-18" width="100" height="3" fill="#000" />
        </mask>
        <g transform="skewX(-10)">
          <path d="M1.09 0 7.27 -64H28.98L35.05 0H22.95L22.04 -10.33H14.33L13.53 0ZM15.24 -20.55H21.05L18.25 -53.09H17.67Z M58.18 0.58Q49.42 0.58 45.55 -3.78Q41.67 -8.15 41.67 -17.67V-23.93H54.33V-15.93Q54.33 -13.71 55 -12.45Q55.67 -11.2 57.35 -11.2Q59.09 -11.2 59.76 -12.22Q60.44 -13.24 60.44 -15.56Q60.44 -18.51 59.85 -20.49Q59.27 -22.47 57.84 -24.27Q56.4 -26.07 53.85 -28.47L48.11 -33.93Q41.67 -40 41.67 -47.82Q41.67 -56 45.47 -60.29Q49.27 -64.58 56.47 -64.58Q65.27 -64.58 68.96 -59.89Q72.65 -55.2 72.65 -45.64H59.64V-50.04Q59.64 -51.35 58.89 -52.07Q58.15 -52.8 56.87 -52.8Q55.35 -52.8 54.64 -51.95Q53.93 -51.09 53.93 -49.75Q53.93 -48.4 54.65 -46.84Q55.38 -45.27 57.53 -43.24L64.91 -36.15Q67.13 -34.04 68.98 -31.69Q70.84 -29.35 71.96 -26.24Q73.09 -23.13 73.09 -18.65Q73.09 -9.64 69.76 -4.53Q66.44 0.58 58.18 0.58Z M81.35 0V-64H98.25Q103.56 -64 106.67 -61.64Q109.78 -59.27 111.13 -54.91Q112.47 -50.55 112.47 -44.51Q112.47 -38.69 111.35 -34.38Q110.22 -30.07 107.33 -27.71Q104.44 -25.35 99.13 -25.35H93.93V0ZM93.93 -36.84H94.65Q98.22 -36.84 99.02 -38.84Q99.82 -40.84 99.82 -44.73Q99.82 -48.36 99.04 -50.35Q98.25 -52.33 95.35 -52.33H93.93Z M135.78 0.58Q128.11 0.58 124.05 -4.05Q120 -8.69 120 -17.45V-47.85Q120 -56.07 124.02 -60.33Q128.04 -64.58 135.78 -64.58Q143.53 -64.58 147.55 -60.33Q151.56 -56.07 151.56 -47.85V-17.45Q151.56 -8.69 147.51 -4.05Q143.45 0.58 135.78 0.58ZM135.89 -11.2Q138.8 -11.2 138.8 -16.84V-48.07Q138.8 -52.8 135.96 -52.8Q132.76 -52.8 132.76 -47.96V-16.76Q132.76 -13.78 133.49 -12.49Q134.22 -11.2 135.89 -11.2Z M160.73 0V-64H180.36Q185.27 -64 187.78 -61.76Q190.29 -59.53 191.15 -55.51Q192 -51.49 192 -46.07Q192 -40.84 190.67 -37.71Q189.35 -34.58 185.67 -33.38Q188.69 -32.76 189.91 -30.38Q191.13 -28 191.13 -24.22V0H178.51V-25.05Q178.51 -27.85 177.36 -28.53Q176.22 -29.2 173.67 -29.2V0ZM173.75 -40.29H176.84Q179.49 -40.29 179.49 -46.07Q179.49 -49.82 178.91 -50.98Q178.33 -52.15 176.73 -52.15H173.75Z M205.71 0V-51.71H198.11V-64H226.11V-51.71H218.51V0Z" fill="currentColor" mask={`url(#${mask})`} />
          <rect x="-56" y="-46" width="50" height="3" style={{ fill: "var(--blue)" }} />
          <rect x="-44" y="-32" width="38" height="3" style={{ fill: "var(--orange)" }} />
          <rect x="-32" y="-18" width="26" height="3" style={{ fill: "var(--lime)" }} />
        </g>
      </svg>
    </span>
  );
}
