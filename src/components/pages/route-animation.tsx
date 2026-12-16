"use client";

import { useEffect, useRef, useState } from "react";

const H = 230; // height of the scene in px
const GROUND = 188; // y of the ground line (the house stands on it)
const DUR = 10; // seconds for one loop
const ARRIVE = 0.8; // the parcel reaches the house at this fraction of the loop; the rest of the loop is the arrival moment

const CLOUD = "M0 18h46a9 9 0 0 0-3-14 13 13 0 0 0-24 2A10 10 0 0 0 0 18z";
const CONFETTI = ["var(--lime)", "var(--orange)", "var(--blue)", "var(--ink)"];

const common = (dur = DUR) => ({ dur: `${dur}s`, repeatCount: "indefinite" as const });

function Cloud({ x, y, s = 1, delay = 0 }: { x: number; y: number; s?: number; delay?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g>
        <path d={CLOUD} fill="var(--chalk)" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <animateTransform attributeName="transform" type="translate" values="0 0;16 -3;0 0" dur="8s" begin={`${-delay}s`} repeatCount="indefinite" />
      </g>
    </g>
  );
}

function Tree({ x, s = 1 }: { x: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${GROUND}) scale(${s})`} stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
      <rect x="-4" y="-24" width="8" height="24" fill="var(--chalk)" />
      <circle cx="0" cy="-40" r="18" fill="var(--lime)" />
      <path d="M-6 -42a8 8 0 0 1 8-8" fill="none" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

function Plane() {
  return (
    <g>
      {/* ropes to the parcel */}
      <path d="M-10 8L-8 28M10 8L8 28" stroke="currentColor" strokeWidth="2" fill="none" />
      <g stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        {/* speed lines */}
        <path d="M-52 -7h-18M-48 1h-24M-52 9h-14" strokeWidth="2" opacity="0.35" fill="none" />
        <polygon points="-34,-2 -42,-22 -28,-22 -14,-8" fill="var(--lime)" />
        <path d="M-36 0C-36 -10 -16 -13 12 -13C30 -13 44 -6 46 0C44 6 30 9 12 9C-16 9 -36 8 -36 0Z" fill="#fff" />
        <path d="M-31 3C-10 5 20 5 42 3" stroke="var(--blue)" strokeWidth="3" fill="none" />
        <polygon points="-4,6 -22,26 -8,26 16,7" fill="var(--blue)" />
        <g fill="var(--blue)" strokeWidth="1.5">
          <circle cx="-6" cy="-4" r="2.6" />
          <circle cx="6" cy="-4" r="2.6" />
          <circle cx="18" cy="-4" r="2.6" />
        </g>
        <ellipse cx="48" cy="0" rx="2.5" ry="11" fill="currentColor" opacity="0.55" stroke="none">
          <animate attributeName="ry" values="11;4;11" dur="0.3s" repeatCount="indefinite" />
        </ellipse>
      </g>
    </g>
  );
}

function House({ x }: { x: number }) {
  const t = (a: number, b: number) => `${a} ${b}`;
  return (
    <g transform={`translate(${x} ${GROUND})`} stroke="currentColor" strokeWidth="3" strokeLinejoin="round">
      <g>
        <animateTransform attributeName="transform" type="translate" values={`${t(0, 0)};${t(0, 0)};${t(0, -9)};${t(0, 0)};${t(0, 0)}`} keyTimes="0;0.82;0.86;0.9;1" {...common()} />
        <rect x="20" y="-100" width="13" height="28" fill="var(--blue)" />
        <rect x="-38" y="-62" width="76" height="62" fill="#fff" />
        <polygon points="-50,-60 0,-104 50,-60" fill="var(--orange)" />
        <rect x="-32" y="-48" width="14" height="14" fill="var(--lime)" strokeWidth="2.5" />
        <rect x="18" y="-48" width="14" height="14" fill="var(--lime)" strokeWidth="2.5" />
        {/* open doorway, then the door that swings open when the parcel arrives */}
        <rect x="-12" y="-42" width="24" height="42" fill="currentColor" />
        <g transform="translate(-12 0)">
          <g>
            <rect x="0" y="-42" width="24" height="42" fill="var(--blue)" />
            <circle cx="18" cy="-20" r="2.6" fill="var(--lime)" strokeWidth="2" />
            <animateTransform attributeName="transform" type="scale" values="1 1;1 1;0.15 1;0.15 1;1 1" keyTimes="0;0.77;0.81;0.9;0.95" {...common()} />
          </g>
        </g>
      </g>
    </g>
  );
}

/** Check badge and a small burst of confetti above the house, shown when the parcel arrives. */
function Arrival({ x }: { x: number }) {
  const cy = GROUND - 134;
  return (
    <g transform={`translate(${x} ${cy})`}>
      {CONFETTI.concat(CONFETTI).map((color, i) => {
        const a = (i / 8) * Math.PI * 2 + 0.3;
        const dx = Math.cos(a) * 46;
        const dy = Math.sin(a) * 38;
        return (
          <g key={i}>
            <rect x="-3.5" y="-3.5" width="7" height="7" fill={color} stroke="currentColor" strokeWidth="1.5" transform={`rotate(${i * 25})`} opacity="0">
              <animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;0.84;0.86;0.96;1" {...common()} />
            </rect>
            <animateTransform attributeName="transform" type="translate" values={`0 0;0 0;${dx.toFixed(1)} ${dy.toFixed(1)};${dx.toFixed(1)} ${dy.toFixed(1)}`} keyTimes="0;0.84;0.95;1" {...common()} />
          </g>
        );
      })}
      <g>
        <circle r="16" fill="var(--lime)" stroke="currentColor" strokeWidth="3" />
        <path d="M-7 0l5 5 9-10" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <animateTransform attributeName="transform" type="scale" values="0;0;1.25;1;1;0" keyTimes="0;0.84;0.89;0.92;0.97;1" {...common()} />
      </g>
    </g>
  );
}

/**
 * The delivery route, across the whole width of the page: a dashed line that starts at a pulsing point, a plane that carries
 * the parcel through the sky and peels away, the parcel that rolls on to the house, and a small celebration when it gets there.
 * The width of the scene is measured so it never stretches; with reduced motion everything stands still.
 */
export function RouteAnimation() {
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(1100);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => setW(Math.max(320, Math.round(el.clientWidth / 8) * 8));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => setStill(mq.matches);
    onMq();
    mq.addEventListener("change", onMq);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", onMq);
    };
  }, []);

  const wide = w > 700;
  const sx = wide ? 30 : 58; // on a phone, leave room on the left for the plane to take off
  const sy = 168;
  const hx = w - 78; // the house and the end of the route
  const L = hx - sx;
  const px = (f: number) => (sx + f * L).toFixed(1);
  // takes off, climbs, glides down and rolls along the ground to the door
  const d = `M${sx} ${sy} C${px(0.1)} ${sy} ${px(0.12)} 84 ${px(0.27)} 84 S${px(0.52)} 140 ${px(0.64)} 150 S${px(0.86)} 168 ${hx} 168`;

  return (
    <div ref={box} className="w-full overflow-hidden text-ink">
      <svg aria-hidden key={w} width={w} height={H} viewBox={`0 0 ${w} ${H}`} className="block max-w-full" fill="none">
        {/* sky: sun and clouds */}
        <g transform={`translate(${(w * 0.62).toFixed(0)} 38)`} stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <g>
            {Array.from({ length: 8 }, (_, i) => (
              <line key={i} x1="21" y1="0" x2="28" y2="0" transform={`rotate(${i * 45})`} />
            ))}
            {!still && <animateTransform attributeName="transform" type="rotate" values="0;360" dur="30s" repeatCount="indefinite" />}
          </g>
          <circle r="14" fill="var(--orange)" />
        </g>
        <Cloud x={w * 0.14} y={26} s={0.9} delay={1} />
        <Cloud x={w * (wide ? 0.44 : 0.36)} y={50} delay={4} />
        {wide && <Cloud x={w * 0.78} y={108} s={0.8} delay={2} />}

        {/* ground and the things that stand on it */}
        <line x1={(sx + 0.56 * L).toFixed(0)} y1={GROUND} x2={w - 12} y2={GROUND} stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        {wide && <Tree x={hx - 150} s={0.9} />}
        <Tree x={hx - 104} s={0.7} />

        {/* the route and where it starts */}
        <path d={d} stroke="currentColor" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" className="route-dash" />
        <circle cx={sx} cy={sy} r="9" fill="currentColor" />
        {!still && (
          <circle cx={sx} cy={sy} r="9" fill="none" stroke="var(--lime)" strokeWidth="3">
            <animate attributeName="r" values="9;22" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="1;0" dur="2s" repeatCount="indefinite" />
          </circle>
        )}

        <House x={hx} />

        {still ? (
          <g transform={`translate(${hx - 70} 168)`}>
            <rect x="-20" y="-20" width="40" height="40" fill="var(--lime)" stroke="currentColor" strokeWidth="3" />
            <path d="M-20 -6h40M-5 -20v14" stroke="currentColor" strokeWidth="3" />
          </g>
        ) : (
          <>
            {/* the parcel: rolls along the route, then goes in through the door */}
            <g>
              <g>
                <rect x="-20" y="-20" width="40" height="40" fill="var(--lime)" stroke="currentColor" strokeWidth="3" />
                <path d="M-20 -6h40M-5 -20v14" stroke="currentColor" strokeWidth="3" />
                <animateTransform attributeName="transform" type="scale" values="1;1;0.45;0.45;1" keyTimes="0;0.79;0.85;0.99;1" {...common()} />
              </g>
              <animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.79;0.85;0.99;1" {...common()} />
              <animateMotion {...common()} keyPoints={`0;1;1`} keyTimes={`0;${ARRIVE};1`} calcMode="linear" path={d} />
            </g>
            {/* the plane: carries the parcel through the first part of the sky, then peels away */}
            <g>
              <g transform="translate(0 -48)">
                <g>
                  <g>
                    <Plane />
                    <animateTransform attributeName="transform" type="rotate" values="-4;4;-4" dur="2s" repeatCount="indefinite" />
                  </g>
                  <animateTransform attributeName="transform" type="translate" values="0 0;0 0;80 -70;80 -70" keyTimes="0;0.3;0.4;1" {...common()} />
                </g>
              </g>
              <animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.32;0.4;0.99;1" {...common()} />
              <animateMotion {...common()} keyPoints="0;0.45;0.45" keyTimes="0;0.36;1" calcMode="linear" path={d} />
            </g>
            <Arrival x={hx} />
          </>
        )}
      </svg>
    </div>
  );
}
