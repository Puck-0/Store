import { BoxIcon, HomeIcon, TruckIcon } from "@/components/pages/ship-icons";

/**
 * The parcel's whole trip in one looping scene: plane, then delivery bike, then truck, then the house (door opens, the house hops, a check pops).
 * Everything runs on one SMIL clock (DUR) so the hand-offs stay in sync; each vehicle only shows during its own slice of the cycle.
 */
const DUR = "15s";
const GROUND = 220;
const HOUSE_X = 740;

const PLANE = "M40 205 C 110 20, 220 20, 280 208";
const BIKE = `M280 ${GROUND} L480 ${GROUND}`;
const TRUCK = `M480 ${GROUND} L620 ${GROUND}`;
const HOP = `M640 ${GROUND - 30} Q 690 ${GROUND - 80} ${HOUSE_X - 6} ${GROUND - 14}`;

const f = (n: number) => String(+n.toFixed(4));

/** Moves its parent along `path` between fractions a and b of the cycle; before and after it rests at the start and the end. */
function Move({ path, a, b, auto = false, ease = true }: { path: string; a: number; b: number; auto?: boolean; ease?: boolean }) {
  return (
    <animateMotion
      dur={DUR}
      repeatCount="indefinite"
      path={path}
      rotate={auto ? "auto" : "0"}
      keyPoints="0;0;1;1"
      keyTimes={`0;${f(a)};${f(b)};1`}
      calcMode="spline"
      keySplines={ease ? "0 0 1 1;0.45 0 0.55 1;0 0 1 1" : "0 0 1 1;0 0 1 1;0 0 1 1"}
    />
  );
}

/** Shows its parent only between fractions a and b of the cycle. */
function Show({ a, b }: { a: number; b: number }) {
  const t = (x: number) => f(x);
  return a <= 0 ? (
    <animate attributeName="opacity" dur={DUR} repeatCount="indefinite" calcMode="discrete" values="1;0" keyTimes={`0;${t(b)}`} />
  ) : (
    <animate attributeName="opacity" dur={DUR} repeatCount="indefinite" calcMode="discrete" values="0;1;0" keyTimes={`0;${t(a)};${t(b)}`} />
  );
}

function Wheel({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <circle r={r} fill="#fff" stroke="var(--ink)" strokeWidth="3" />
      <g>
        <path d={`M${-r + 3} 0H${r - 3}M0 ${-r + 3}V${r - 3}`} stroke="var(--ink)" strokeWidth="2.5" />
        <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="0.6s" repeatCount="indefinite" />
      </g>
    </g>
  );
}

const Parcel = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect width="20" height="18" fill="var(--lime)" stroke="var(--ink)" strokeWidth="3" />
    <path d="M0 6h20M7 0v6" stroke="var(--ink)" strokeWidth="2.5" />
  </g>
);

export function DeliveryScene({ labels, title }: { labels: { air: string; bike: string; truck: string; home: string }; title: string }) {
  const stops = [
    { l: labels.air, icon: <BoxIcon size={20} />, tone: "bg-blue text-white" },
    { l: labels.bike, icon: <BoxIcon size={20} />, tone: "bg-orange text-ink" },
    { l: labels.truck, icon: <TruckIcon size={20} />, tone: "bg-lime text-ink" },
    { l: labels.home, icon: <HomeIcon size={20} />, tone: "bg-surface text-ink" },
  ];
  const confetti = [
    { dx: -46, dy: -46, c: "var(--lime)" },
    { dx: -24, dy: -68, c: "var(--orange)" },
    { dx: 0, dy: -78, c: "var(--blue)" },
    { dx: 26, dy: -66, c: "var(--lime)" },
    { dx: 48, dy: -44, c: "var(--orange)" },
    { dx: 14, dy: -52, c: "var(--blue)" },
  ];

  return (
    <section aria-labelledby="route" className="border-t border-line bg-surface">
      <div className="container-page flex flex-col gap-8 py-12 sm:py-16">
        <h2 id="route" className="section-title">{title}</h2>

        <svg aria-hidden style={{ direction: "ltr" }} viewBox="0 0 800 250" className="w-full" fill="none">
          {/* clouds */}
          <g fill="var(--chalk)" stroke="var(--ink)" strokeWidth="2" opacity="0.9">
            <g transform="translate(120 40)">
              <path d="M0 18h46a9 9 0 0 0-3-14 13 13 0 0 0-24 2A10 10 0 0 0 0 18z" />
              <animateTransform attributeName="transform" type="translate" values="120 40;160 40;120 40" dur="12s" repeatCount="indefinite" />
            </g>
            <g transform="translate(520 28)">
              <path d="M0 18h46a9 9 0 0 0-3-14 13 13 0 0 0-24 2A10 10 0 0 0 0 18z" />
              <animateTransform attributeName="transform" type="translate" values="520 28;480 28;520 28" dur="14s" repeatCount="indefinite" />
            </g>
          </g>

          {/* route: flight arc + road */}
          <path d={PLANE} stroke="var(--ink)" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" className="route-dash" />
          <path d={`M0 ${GROUND} H800`} stroke="var(--ink)" strokeWidth="3" />
          <path d={`M280 ${GROUND + 12} H${HOUSE_X - 60}`} stroke="var(--ink)" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" className="route-dash" />
          <circle cx="40" cy="205" r="9" fill="var(--ink)" />
          <circle cx="40" cy="205" r="9" fill="none" stroke="var(--lime)" strokeWidth="3">
            <animate attributeName="r" values="9;22" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="1;0" dur="2s" repeatCount="indefinite" />
          </circle>

          {/* house */}
          <g transform={`translate(${HOUSE_X} ${GROUND})`}>
            <g>
              <rect x="-40" y="-60" width="80" height="60" fill="#fff" stroke="var(--ink)" strokeWidth="3" />
              <rect x="22" y="-98" width="12" height="26" fill="var(--blue)" stroke="var(--ink)" strokeWidth="3" />
              <path d="M-52 -60L0 -102L52 -60z" fill="var(--orange)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
              <rect x="18" y="-46" width="14" height="14" fill="var(--lime)" stroke="var(--ink)" strokeWidth="3" />
              <rect x="-12" y="-38" width="24" height="38" fill="var(--ink)" />
              <g transform="translate(-12 -38)">
                <rect width="24" height="38" fill="var(--blue)" stroke="var(--ink)" strokeWidth="3" />
                <circle cx="18" cy="21" r="2" fill="#fff" />
                <animateTransform attributeName="transform" additive="sum" type="scale" calcMode="linear" keyTimes="0;0.78;0.82;0.93;0.97;1" values="1 1;1 1;0.1 1;0.1 1;1 1;1 1" dur={DUR} repeatCount="indefinite" />
              </g>
              <animateTransform attributeName="transform" type="scale" keyTimes="0;0.78;0.82;0.86;0.9;1" values="1 1;1 1;1.1 0.9;0.97 1.06;1 1;1 1" dur={DUR} repeatCount="indefinite" />
            </g>
            {/* check badge */}
            <g transform="translate(0 -122)">
              <g>
                <circle r="15" fill="var(--lime)" stroke="var(--ink)" strokeWidth="3" />
                <path d="M-6 0l4 5 8-10" stroke="var(--ink)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                <animateTransform attributeName="transform" type="scale" calcMode="linear" keyTimes="0;0.8;0.84;0.87;0.96;0.99;1" values="0;0;1.3;1;1;0;0" dur={DUR} repeatCount="indefinite" />
              </g>
            </g>
            {/* confetti */}
            <g transform="translate(0 -100)">
              {confetti.map((k, i) => (
                <rect key={i} x="-3" y="-3" width="6" height="6" fill={k.c} stroke="var(--ink)" strokeWidth="1.5" opacity="0">
                  <animateMotion dur={DUR} repeatCount="indefinite" path={`M0 0 L${k.dx} ${k.dy}`} keyPoints="0;0;1;1" keyTimes="0;0.82;0.93;1" calcMode="linear" />
                  <animate attributeName="opacity" dur={DUR} repeatCount="indefinite" calcMode="discrete" values="0;1;0" keyTimes="0;0.82;0.93" />
                </rect>
              ))}
            </g>
          </g>

          {/* plane */}
          <g>
            <g transform="scale(1.25)">
              <path d="M-34 0L-42 -17H-30L-20 -9z" fill="var(--blue)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
              <path d="M-34 0L-20 -9H26Q40 -9 42 0Q40 9 26 9H-20z" fill="#fff" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
              <path d="M-4 8L-20 27H-8L14 8z" fill="var(--blue)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
              <circle cx="22" cy="-1" r="2.5" fill="var(--ink)" />
              <circle cx="12" cy="-1" r="2.5" fill="var(--ink)" />
              <circle cx="2" cy="-1" r="2.5" fill="var(--ink)" />
              <Parcel x={-8} y={13} s={0.75} />
            </g>
            <Move path={PLANE} a={0} b={0.28} auto />
            <Show a={0} b={0.29} />
          </g>

          {/* delivery bike */}
          <g opacity="0">
            <g transform="scale(1.25)">
              <Parcel x={-36} y={-50} />
              <path d="M-26 -12L-8 -30H14L26 -12M14 -30L20 -44H30" stroke="var(--ink)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="-14" y="-40" width="24" height="9" fill="var(--orange)" stroke="var(--ink)" strokeWidth="3" />
              <Wheel cx={-26} cy={-12} r={12} />
              <Wheel cx={26} cy={-12} r={12} />
            </g>
            <Move path={BIKE} a={0.28} b={0.46} ease={false} />
            <Show a={0.28} b={0.47} />
          </g>

          {/* truck */}
          <g opacity="0">
            <g transform="scale(1.2)">
              <rect x="-56" y="-60" width="70" height="46" fill="#fff" stroke="var(--ink)" strokeWidth="3" />
              <Parcel x={-39} y={-50} s={1.3} />
              <path d="M14 -14V-46H34L50 -30V-14z" fill="var(--blue)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round" />
              <path d="M20 -41H32L42 -30H20z" fill="#fff" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" />
              <Wheel cx={-36} cy={-11} r={11} />
              <Wheel cx={34} cy={-11} r={11} />
            </g>
            <Move path={TRUCK} a={0.46} b={0.7} />
            <Show a={0.46} b={0.78} />
          </g>

          {/* the parcel hops from the truck to the door */}
          <g opacity="0">
            <Parcel x={-10} y={-9} />
            <Move path={HOP} a={0.7} b={0.78} />
            <animate attributeName="opacity" dur={DUR} repeatCount="indefinite" calcMode="discrete" values="0;1;0" keyTimes="0;0.7;0.78" />
          </g>
        </svg>

        <ul className="grid grid-cols-4 gap-2 sm:gap-4">
          {stops.map((s) => (
            <li key={s.l} className="flex flex-col items-start gap-2 sm:flex-row sm:items-center">
              <span aria-hidden className={`grid size-9 shrink-0 place-items-center border-2 border-ink ${s.tone}`}>{s.icon}</span>
              <span className="font-heading text-xs font-extrabold sm:text-sm">{s.l}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
