// The shoe leaps from the product photo into the header cart. Pure DOM + Web Animations, no libraries.

/** Flies a copy of `image` from `from` into [data-cart-target], then makes the cart react. */
export function flyToCart(from: Element | null, image: string | undefined) {
  const target = document.querySelector<HTMLElement>("[data-cart-target]");
  if (!target || typeof target.animate !== "function") return;
  if (!from || !image || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return land(target, false);

  const a = from.getBoundingClientRect();
  const b = target.getBoundingClientRect();
  const size = Math.min(a.width, a.height, 240);
  const x0 = a.left + a.width / 2;
  const y0 = a.top + a.height / 2;
  const x1 = b.left + b.width / 2;
  const y1 = b.top + b.height / 2;
  // Control point of the arc: above both ends, so the shoe jumps rather than slides.
  const cx = x0 + (x1 - x0) * 0.35;
  const cy = Math.max(20, Math.min(y0, y1) - 140);
  const lean = x1 > x0 ? 1 : -1;

  const frames: Keyframe[] = Array.from({ length: 17 }, (_, i) => {
    const t = i / 16;
    const u = 1 - t;
    const x = u * u * x0 + 2 * u * t * cx + t * t * x1;
    const y = u * u * y0 + 2 * u * t * cy + t * t * y1;
    const scale = t < 0.15 ? 1 + t : 1.15 * (1 - ((t - 0.15) / 0.85) * 0.87);
    return { offset: t, transform: `translate(${x - size / 2}px, ${y - size / 2}px) rotate(${lean * Math.sin(t * Math.PI) * 18}deg) scale(${scale})` };
  });

  // The shoe itself (last, on top) and three coloured echoes behind it, like the speed lines in the logo.
  const colors = ["var(--blue)", "var(--orange)", "var(--lime)", null];
  colors.forEach((color, i) => {
    const lag = color ? (3 - i) * 55 : 0;
    const el = document.createElement("div");
    el.setAttribute("aria-hidden", "true");
    el.style.cssText = `position:fixed;left:0;top:0;width:${size}px;height:${size}px;z-index:100;pointer-events:none;border-radius:50%;`;
    if (color) {
      el.style.background = `radial-gradient(circle, ${color} 0 18%, transparent 60%)`;
      el.style.opacity = "0.55";
    } else {
      el.style.background = `#fff url("${image.replace(/"/g, "%22")}") center / 82% no-repeat`;
      el.style.boxShadow = "0 18px 40px rgb(0 0 0 / .35), 0 0 0 3px var(--orange)";
    }
    document.body.appendChild(el);
    const flight = el.animate(frames, { duration: 850, delay: lag, easing: "cubic-bezier(.45,0,.35,1)", fill: "both" });
    flight.onfinish = () => {
      el.remove();
      if (!color) land(target, true);
    };
    flight.oncancel = () => el.remove();
  });
}

/** The cart jumps, and on a full flight a ring and sparks burst out of it. */
function land(target: HTMLElement, burst: boolean) {
  target.animate(
    [{ transform: "scale(1)" }, { transform: "scale(1.35) rotate(-10deg)" }, { transform: "scale(.9) rotate(6deg)" }, { transform: "scale(1)" }],
    { duration: 450, easing: "ease-out" },
  );
  if (!burst) return;
  const r = target.getBoundingClientRect();
  for (let i = 0; i < 11; i++) {
    const ring = i === 0;
    const dot = document.createElement("div");
    const s = ring ? 40 : 7;
    dot.setAttribute("aria-hidden", "true");
    dot.style.cssText = `position:fixed;left:${r.left + r.width / 2 - s / 2}px;top:${r.top + r.height / 2 - s / 2}px;width:${s}px;height:${s}px;border-radius:50%;z-index:100;pointer-events:none;`;
    if (ring) dot.style.border = "3px solid var(--lime)";
    else dot.style.background = ["var(--lime)", "var(--orange)", "var(--blue)"][i % 3];
    document.body.appendChild(dot);
    const angle = (i / 10) * Math.PI * 2;
    const end = ring ? "scale(2.4)" : `translate(${Math.cos(angle) * 38}px, ${Math.sin(angle) * 38}px) scale(.2)`;
    const anim = dot.animate([{ transform: "none", opacity: 1 }, { transform: end, opacity: 0 }], { duration: 550, easing: "ease-out" });
    anim.onfinish = anim.oncancel = () => dot.remove();
  }
}
