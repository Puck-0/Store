// Wordless drawings for the size guide, made in the shop's own colours so they match every other page.
// They are decorative (aria-hidden): the text next to each one says the same thing in words.
// A right foot seen from above, toes up, is drawn once and reused by every scene.

/** The foot, in a box about 81 wide and 247 tall (x 27 to 108, y 21 to 268). */
function Foot({ className }: { className?: string }) {
  return (
    <g className={className}>
      <path d="M30 104 C27 82 33 66 47 61 C60 57 80 60 90 66 C102 73 104 92 102 110 C100 132 91 148 89 172 C87 198 93 222 85 244 C77 266 47 270 39 248 C32 228 37 198 39 174 C41 152 32 128 30 104 Z" />
      <ellipse cx="44" cy="42" rx="15" ry="21" transform="rotate(-8 44 42)" />
      <ellipse cx="68" cy="40" rx="9" ry="12" transform="rotate(-4 68 40)" />
      <ellipse cx="83" cy="47" rx="8" ry="11" transform="rotate(6 83 47)" />
      <ellipse cx="94" cy="58" rx="7.5" ry="10" transform="rotate(14 94 58)" />
      <ellipse cx="101" cy="73" rx="6.5" ry="8.5" transform="rotate(22 101 73)" />
    </g>
  );
}

/** A straight line with an arrowhead at each end. Pass the colour as fill-* and stroke-* classes. */
function DoubleArrow({ x1, y1, x2, y2, className }: { x1: number; y1: number; x2: number; y2: number; className: string }) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  return (
    <g className={className} transform={`translate(${x1} ${y1}) rotate(${angle})`}>
      <line x1="4" y1="0" x2={len - 4} y2="0" strokeWidth="2" />
      <polygon points="0,0 8,-4 8,4" />
      <polygon points={`${len},0 ${len - 8},-4 ${len - 8},4`} />
    </g>
  );
}

/** Foot position shared by the four steps: heel on the paper's bottom edge, which touches the wall. */
const FOOT = "translate(86.5 20) scale(0.5)";
const TOE_Y = 30.5; // top of the longest toe on the page
const WALL_Y = 156;
const WALL_H = 14;

/** Floor, wall (bottom of the picture) and the sheet of paper resting against it. */
function Scene({ children, taped = true }: { children?: React.ReactNode; taped?: boolean }) {
  return (
    <svg viewBox={`0 0 240 ${WALL_Y + WALL_H}`} aria-hidden focusable="false" className="block h-auto w-full">
      <rect width="240" height={WALL_Y + WALL_H} className="fill-chalk" />
      {/* floor boards */}
      <g className="stroke-line" strokeWidth="1">
        <line x1="40" y1="0" x2="40" y2={WALL_Y} />
        <line x1="200" y1="0" x2="200" y2={WALL_Y} />
      </g>
      {/* paper with a soft shadow */}
      <rect x="79" y="19" width="88" height="138" className="fill-ink/10" />
      <rect x="76" y="16" width="88" height="140" className="fill-surface stroke-line" strokeWidth="1.5" />
      {taped && (
        <>
          <rect x="68" y="12" width="22" height="9" className="fill-orange/80" transform="rotate(-14 79 16)" />
          <rect x="150" y="12" width="22" height="9" className="fill-orange/80" transform="rotate(14 161 16)" />
        </>
      )}
      {children}
      {/* wall */}
      <rect y={WALL_Y} width="240" height={WALL_H} className="fill-ink" />
      <rect y={WALL_Y} width="240" height="3" className="fill-lime" />
    </svg>
  );
}

/** Small arrow pointing down at the wall: "push back until your heel touches". */
function PressArrow({ x }: { x: number }) {
  return (
    <g className="fill-blue stroke-blue">
      <line x1={x} y1="112" x2={x} y2="140" strokeWidth="2.5" />
      <polygon points={`${x},150 ${x - 5},139 ${x + 5},139`} />
    </g>
  );
}

/** Step 1: a sheet of paper taped to the floor, one edge against the wall. */
export function StepSetUp() {
  return (
    <Scene>
      <g className="stroke-ink/25" strokeWidth="1.5" strokeDasharray="4 4">
        <line x1="92" y1="46" x2="148" y2="46" />
        <line x1="92" y1="68" x2="148" y2="68" />
        <line x1="92" y1="90" x2="148" y2="90" />
      </g>
      <g className="fill-blue stroke-blue">
        <line x1="120" y1="108" x2="120" y2="138" strokeWidth="2.5" />
        <polygon points="120,150 115,139 125,139" />
      </g>
    </Scene>
  );
}

/** Step 2: standing on the paper with the heel against the wall. */
export function StepStand() {
  return (
    <Scene>
      <g transform={FOOT}>
        <Foot className="fill-ink" />
      </g>
      <PressArrow x={91} />
      <PressArrow x={149} />
    </Scene>
  );
}

/** Step 3: marking the tip of the longest toe with a pencil. */
export function StepMark() {
  return (
    <Scene>
      <g transform={FOOT}>
        <Foot className="fill-ink/25" />
      </g>
      <line x1="62" y1={TOE_Y} x2="180" y2={TOE_Y} className="stroke-blue" strokeWidth="2" strokeDasharray="5 4" />
      <circle cx="108.5" cy={TOE_Y} r="3.5" className="fill-blue" />
      {/* pencil, tip on the mark */}
      <g transform={`translate(108.5 ${TOE_Y}) rotate(40)`}>
        <polygon points="0,0 -3.5,-9 3.5,-9" className="fill-ink" />
        <rect x="-3.5" y="-44" width="7" height="35" className="fill-orange" />
        <rect x="-3.5" y="-48" width="7" height="4" className="fill-ink/30" />
        <rect x="-3.5" y="-54" width="7" height="6" className="fill-lime" />
      </g>
    </Scene>
  );
}

/** Step 4: measuring from the wall edge to the mark with a ruler. */
export function StepMeasure() {
  const ticks = Array.from({ length: 21 }, (_, i) => i);
  return (
    <Scene taped={false}>
      <g transform={FOOT}>
        <Foot className="fill-ink/10" />
      </g>
      {/* the two guide lines and the distance between them */}
      <line x1="46" y1={TOE_Y} x2="186" y2={TOE_Y} className="stroke-blue" strokeWidth="1.5" strokeDasharray="5 4" />
      <line x1="46" y1={WALL_Y - 2} x2="186" y2={WALL_Y - 2} className="stroke-blue" strokeWidth="1.5" strokeDasharray="5 4" />
      <DoubleArrow x1={58} y1={TOE_Y} x2={58} y2={WALL_Y - 2} className="fill-blue stroke-blue" />
      <text transform="translate(50 100) rotate(-90)" textAnchor="middle" className="fill-blue font-tech text-[11px] font-bold">
        cm
      </text>
      {/* ruler */}
      <rect x="170" y={TOE_Y} width="18" height={WALL_Y - 2 - TOE_Y} className="fill-lime stroke-ink" strokeWidth="1.2" />
      <g className="stroke-ink" strokeWidth="1">
        {ticks.map((i) => {
          const y = WALL_Y - 2 - (i * (WALL_Y - 2 - TOE_Y)) / 20;
          return <line key={i} x1="170" y1={y} x2={i % 5 === 0 ? 182 : 177} y2={y} />;
        })}
      </g>
    </Scene>
  );
}

/** The big drawing for the page header: foot length (heel to longest toe) and width (across the ball). */
export function FootDiagram() {
  return (
    <svg viewBox="22 8 170 300" aria-hidden focusable="false" className="block h-auto w-full">
      <g transform="translate(70 16)">
        <Foot className="fill-ink" />
      </g>
      {/* length: along the outside of the foot */}
      <line x1="40" y1="37" x2="86" y2="37" className="stroke-blue" strokeWidth="1.5" strokeDasharray="4 3" />
      <line x1="40" y1="284" x2="116" y2="284" className="stroke-blue" strokeWidth="1.5" strokeDasharray="4 3" />
      <DoubleArrow x1={44} y1={37} x2={44} y2={284} className="fill-blue stroke-blue" />
      <text transform="translate(30 165) rotate(-90)" textAnchor="middle" className="fill-blue font-tech text-[13px] font-bold">
        cm
      </text>
      {/* width: across the ball of the foot, drawn in lime so it stands out on the black foot */}
      <DoubleArrow x1={103} y1={126} x2={168} y2={126} className="fill-lime stroke-lime" />
      {/* the two measuring points */}
      <circle cx="116" cy="37" r="4" className="fill-orange stroke-surface" strokeWidth="2" />
      <circle cx="134" cy="284" r="4" className="fill-orange stroke-surface" strokeWidth="2" />
    </svg>
  );
}
