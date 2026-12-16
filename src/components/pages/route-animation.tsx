"use client";

import { useEffect, useRef, useState } from "react";

const H = 250; // height of the scene in px
const GROUND = 232; // y of the door step: where the route ends
const DUR = 10; // seconds for one loop
const ARRIVE = 0.8; // the parcel reaches the house at this fraction of the loop; the rest of the loop is the arrival moment

// Ready-made icon shapes (Lucide, ISC licence), drawn on a 24 x 24 grid and scaled up.
const PLANE = "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z";
const HOUSE = "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z";
const DOOR = "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8";

const CONFETTI = ["var(--lime)", "var(--orange)", "var(--blue)", "var(--ink)"];

const common = (dur = DUR) => ({ dur: `${dur}s`, repeatCount: "indefinite" as const });

/** The plane icon, turned so its nose points right, with a tail of speed lines behind it. */
function Plane() {
  return (
    <g>
      <path d="M-60 -4h-22M-52 6h-30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.3" fill="none" />
      <g transform="rotate(45) scale(3.4) translate(-12 -12)">
        <path d={PLANE} fill="var(--lime)" stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinejoin="round" strokeLinecap="round" />
      </g>
    </g>
  );
}

/** The house icon with its door, standing on the door step. `s` is the scale of the 24 x 24 icon. */
function House({ s }: { s: number }) {
  return (
    <g transform={`translate(${-12 * s} ${-21 * s}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <g>
        <path d={HOUSE} fill="var(--orange)" stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        <path d={DOOR} fill="var(--lime)" stroke="currentColor" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        <animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 -1.6;0 0;0 0" keyTimes="0;0.82;0.86;0.9;1" {...common()} />
      </g>
    </g>
  );
}

/** Check badge and a small burst of confetti above the house, shown when the parcel arrives. */
function Arrival({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {CONFETTI.concat(CONFETTI).map((color, i) => {
        const a = (i / 8) * Math.PI * 2 + 0.3;
        const dx = Math.cos(a) * 48;
        const dy = Math.sin(a) * 40;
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
 * The delivery route, across the whole width of the page: a winding dashed line that starts at a pulsing point, a plane that
 * carries the parcel and peels away, the parcel that rolls on to the house, and a small celebration when it gets there.
 * Only the route, the plane, the parcel and the house are drawn, so it reads like a loading screen. The width of the scene is
 * measured so it never stretches; with reduced motion everything stands still.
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
  const hs = wide ? 5 : 4.2; // scale of the house icon
  const sx = wide ? 30 : 58; // on a phone, leave room on the left for the plane to take off
  const sy = 214;
  const hx = w - (wide ? 78 : 56); // the door of the house: where the route ends
  const L = hx - sx;
  const px = (f: number) => (sx + f * L).toFixed(1);
  // a lazy, winding line: up, down, up, then down to the door
  const d = `M${sx} ${sy} C${px(0.12)} ${sy} ${px(0.1)} 96 ${px(0.2)} 96 S${px(0.34)} 176 ${px(0.46)} 176 S${px(0.58)} 108 ${px(0.7)} 108 S${px(0.84)} ${GROUND} ${hx} ${GROUND}`;

  return (
    <div ref={box} className="w-full overflow-hidden text-ink">
      <svg aria-hidden key={w} width={w} height={H} viewBox={`0 0 ${w} ${H}`} className="block max-w-full" fill="none">
        {/* the route and where it starts */}
        <path d={d} stroke="currentColor" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" className="route-dash" />
        <circle cx={sx} cy={sy} r="9" fill="currentColor" />
        {!still && (
          <circle cx={sx} cy={sy} r="9" fill="none" stroke="var(--lime)" strokeWidth="3">
            <animate attributeName="r" values="9;22" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="1;0" dur="2s" repeatCount="indefinite" />
          </circle>
        )}

        <g transform={`translate(${hx} ${GROUND})`}>
          <House s={hs} />
        </g>

        {still ? (
          <g transform={`translate(${hx - 72} ${GROUND - 20})`}>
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
              <animateMotion {...common()} keyPoints="0;1;1" keyTimes={`0;${ARRIVE};1`} calcMode="linear" path={d} />
            </g>
            {/* the plane: carries the parcel through the first part of the sky, then peels away */}
            <g>
              <g transform="translate(0 -58)">
                <g>
                  <g>
                    {/* ropes to the parcel */}
                    <path d="M-12 10L-8 38M12 10L8 38" stroke="currentColor" strokeWidth="2" fill="none" />
                    <Plane />
                    <animateTransform attributeName="transform" type="rotate" values="-3;3;-3" dur="2s" repeatCount="indefinite" />
                  </g>
                  <animateTransform attributeName="transform" type="translate" values="0 0;0 0;90 -70;90 -70" keyTimes="0;0.3;0.4;1" {...common()} />
                </g>
              </g>
              <animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.32;0.4;0.99;1" {...common()} />
              <animateMotion {...common()} keyPoints="0;0.45;0.45" keyTimes="0;0.36;1" calcMode="linear" path={d} />
            </g>
            <Arrival x={hx} y={GROUND - 21 * hs - 30} />
          </>
        )}
      </svg>
    </div>
  );
}
