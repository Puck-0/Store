"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/config/store";

const D = Math.PI / 180;
const R = 205; // globe radius on the 500 x 500 drawing
const TILT = 32 * D; // tilt of the flight path against the equator

type Vec = [number, number, number];

// Rough coastlines as "lon,lat" points, only used to decide where the land dots go.
const LAND = [
  "-168,66 -140,70 -95,72 -80,62 -55,52 -70,43 -76,35 -81,25 -90,30 -97,26 -97,18 -83,9 -105,22 -118,33 -125,48 -150,60",
  "-80,9 -60,10 -35,-6 -40,-22 -58,-38 -68,-55 -75,-45 -71,-18 -81,-5",
  "-17,15 -10,30 -6,36 10,37 32,31 43,12 51,11 40,-5 40,-20 30,-34 18,-35 12,-17 9,4 -8,5",
  "-10,36 -9,43 -2,48 8,58 5,62 25,71 70,73 110,77 180,68 160,60 140,50 122,38 122,30 108,20 105,9 98,16 90,22 80,8 72,20 58,25 50,30 58,20 45,13 35,30 27,37 23,37 13,45 3,43 -5,36",
  "-50,60 -20,70 -22,82 -60,82 -72,77",
  "113,-22 130,-12 143,-11 153,-28 146,-39 131,-32 115,-35",
  "-6,50 2,52 -4,58 -8,57",
].map((s) => s.split(" ").map((p) => p.split(",").map(Number)));

const inside = (x: number, y: number, poly: number[][]) =>
  poly.reduce((c, [x1, y1], i) => {
    const [x2, y2] = poly[(i + 1) % poly.length];
    return y1 > y !== y2 > y && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1 ? !c : c;
  }, false);

function landDots() {
  const dots: Vec[] = [];
  for (let lat = -56; lat <= 80; lat += 2.6) {
    const step = 2.6 / Math.max(0.25, Math.cos(lat * D));
    for (let lon = -180; lon < 180; lon += step) {
      if (LAND.some((p) => inside(lon, lat, p))) dots.push([Math.cos(lat * D) * Math.sin(lon * D), Math.sin(lat * D), Math.cos(lat * D) * Math.cos(lon * D)]);
    }
  }
  return dots;
}

/** A point on the flight path at angle `a`. */
const onPath = (a: number): Vec => [Math.cos(TILT) * Math.sin(a), Math.sin(TILT) * Math.sin(a), Math.cos(a)];

const LABEL: Record<Locale, string> = {
  ar: "طائرة تدور حول الكرة الأرضية. اضغط للإيقاف أو التشغيل.",
  en: "A plane flies around the globe. Press to pause or play.",
  fr: "Un avion fait le tour du globe. Appuyez pour mettre en pause ou relancer.",
};

/**
 * A plane that flies endlessly around a dotted globe; the globe turns to keep the plane in view. Tap to pause or play.
 * The colors come from the store theme. With reduced motion it starts paused, and it stops drawing while off screen.
 */
export function GlobeAnimation({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const playing = useRef(true);

  useEffect(() => {
    const cv = ref.current;
    const g = cv?.getContext("2d");
    if (!cv || !g) return;

    const css = getComputedStyle(cv);
    const color = (name: string) => css.getPropertyValue(name).trim();
    const blue = color("--blue"), orange = color("--orange"), lime = color("--lime");
    const dots = landDots();
    const jet = new Path2D("M30 0C30-3 26-4 21-4H8L-8-28H-15L-7-4H-19L-25-12H-29L-26 0L-29 12H-25L-19 4H-7L-15 28H-8L8 4H21C26 4 30 3 30 0Z");
    let lon0 = 0, lat0 = 0;

    const project = ([x, y, z]: Vec, h = 1): Vec => {
      const x1 = x * Math.cos(lon0) - z * Math.sin(lon0);
      const z1 = x * Math.sin(lon0) + z * Math.cos(lon0);
      const y2 = y * Math.cos(lat0) - z1 * Math.sin(lat0);
      const z2 = y * Math.sin(lat0) + z1 * Math.cos(lat0);
      return [250 + x1 * R * h, 250 - y2 * R * h, z2];
    };
    const dot = (x: number, y: number, r: number, fill: string, alpha = 1) => {
      g.globalAlpha = alpha;
      g.fillStyle = fill;
      g.beginPath();
      g.arc(x, y, r, 0, 7);
      g.fill();
      g.globalAlpha = 1;
    };

    const draw = (t: number) => {
      const a = t * 0.55;
      const [mx, my, mz] = onPath(a);
      lon0 = Math.atan2(mx, mz);
      lat0 = Math.asin(my) * 0.75;
      const path = (u: number) => project(onPath(u), 1.13);

      g.setTransform(cv.width / 500, 0, 0, cv.width / 500, 0, 0);
      g.clearRect(0, 0, 500, 500);
      dot(250, 250, R + 16, orange, 0.2);
      dot(250, 250, R, blue);
      for (const d of dots) {
        const [x, y, z] = project(d);
        if (z > 0) dot(x, y, 1.9 + 1.6 * z, orange, 0.65 + 0.3 * z);
      }

      // fading trail behind the plane
      g.lineCap = "round";
      for (const [stroke, width] of [["#ffffff", 10], [orange, 6]] as const) {
        for (let i = 0; i < 30; i++) {
          const p = path(a - 1.1 + (i * 1.1) / 30);
          const q = path(a - 1.1 + ((i + 1) * 1.1) / 30);
          g.globalAlpha = (i + 1) / 30;
          g.strokeStyle = stroke;
          g.lineWidth = width * (0.4 + (0.6 * i) / 30);
          g.beginPath();
          g.moveTo(p[0], p[1]);
          g.lineTo(q[0], q[1]);
          g.stroke();
        }
      }

      // dashed route ahead of it
      g.globalAlpha = 0.6;
      g.setLineDash([2, 9]);
      g.strokeStyle = "#ffffff";
      g.lineWidth = 2.5;
      g.beginPath();
      for (let i = 0; i <= 30; i++) {
        const [x, y] = path(a + i / 30);
        if (i) g.lineTo(x, y);
        else g.moveTo(x, y);
      }
      g.stroke();
      g.setLineDash([]);
      g.globalAlpha = 1;

      const at = path(a), next = path(a + 0.02), prev = path(a - 0.02);
      g.save();
      g.translate(at[0], at[1] + Math.sin(t * 3) * 3);
      g.rotate(Math.atan2(next[1] - prev[1], next[0] - prev[0]));
      g.scale(1.3, 1.3);
      g.shadowColor = "rgba(0,0,0,.6)";
      g.shadowBlur = 12;
      g.shadowOffsetY = 24;
      g.fillStyle = lime;
      g.fill(jet);
      g.shadowColor = "transparent";
      g.strokeStyle = "#ffffff";
      g.lineWidth = 2;
      g.stroke(jet);
      g.restore();
    };

    playing.current = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let t = playing.current ? 0 : 2;
    let last: number | null = null;
    let frame = 0;
    const tick = (now: number) => {
      const size = Math.round(cv.clientWidth * Math.min(2, window.devicePixelRatio));
      if (cv.width !== size) cv.width = cv.height = size;
      if (playing.current && last !== null) t += Math.min(0.05, (now - last) / 1000);
      last = now;
      draw(t);
      frame = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = null;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    io.observe(cv);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const toggle = () => {
    playing.current = !playing.current;
  };

  return (
    <canvas
      ref={ref}
      role="button"
      tabIndex={0}
      aria-label={LABEL[locale]}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      }}
      className="mx-auto block aspect-square w-[calc(100%-2rem)] max-w-[28rem] cursor-pointer"
    />
  );
}
