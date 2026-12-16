// "Add to cart": a lime token pops out of the pressed button and rides a dashed route into the header cart,
// the same dashed-route language as the shipping page. Pure DOM + Web Animations, no libraries.

const NS = "http://www.w3.org/2000/svg";
const TOKEN = 46;
const DURATION = 760;
const EASE = "cubic-bezier(.5,0,.2,1)";

/** Flies a token from `button` into [data-cart-target], then makes the cart react. */
export function flyToCart(button: Element | null) {
  const target = document.querySelector<HTMLElement>("[data-cart-target]");
  if (!target || typeof target.animate !== "function") return;
  if (!button || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return land(target, false);

  const a = button.getBoundingClientRect();
  const b = target.getBoundingClientRect();
  const x0 = a.left + a.width / 2;
  const y0 = a.top + a.height / 2;
  const x1 = b.left + b.width / 2;
  const y1 = Math.max(b.top + b.height / 2, 24);
  // One smooth arc that rises above both ends: the token jumps, it does not slide.
  const cx = x0 + (x1 - x0) * 0.3;
  const cy = Math.min(y0, y1) - Math.max(90, Math.abs(x1 - x0) * 0.25);

  press(button as HTMLElement, x0, y0);

  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;z-index:99;pointer-events:none;overflow:visible";
  const d = `M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}`;
  const id = `fly-${Math.random().toString(36).slice(2, 8)}`;
  svg.innerHTML =
    `<defs><mask id="${id}" maskUnits="userSpaceOnUse" x="-50%" y="-50%" width="200%" height="200%">` +
    `<path d="${d}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/></mask></defs>` +
    `<path d="${d}" fill="none" stroke="var(--blue)" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="1 11" mask="url(#${id})"/>`;
  document.body.appendChild(svg);

  const reveal = svg.querySelector<SVGPathElement>("mask path")!;
  const len = reveal.getTotalLength();
  reveal.style.strokeDasharray = `${len}`;
  const trail = reveal.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: DURATION, easing: EASE, fill: "both" });

  // The token follows the very same path, sampled by arc length so token and trail never drift apart.
  const steps = 28;
  const frames: Keyframe[] = Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const p = reveal.getPointAtLength(len * t);
    const scale = t < 0.12 ? 0.55 + (t / 0.12) * 0.6 : 1.15 - ((t - 0.12) / 0.88) * 0.7;
    const spin = Math.sin(t * Math.PI) * (x1 >= x0 ? 14 : -14);
    return { offset: t, transform: `translate(${p.x - TOKEN / 2}px, ${p.y - TOKEN / 2}px) rotate(${spin}deg) scale(${scale})`, opacity: t > 0.96 ? 0.4 : 1 };
  });

  const token = document.createElement("div");
  token.setAttribute("aria-hidden", "true");
  token.style.cssText =
    `position:fixed;left:0;top:0;width:${TOKEN}px;height:${TOKEN}px;z-index:100;pointer-events:none;display:grid;place-items:center;` +
    "border-radius:50%;background:var(--lime);color:var(--ink);border:3px solid var(--ink);box-shadow:3px 3px 0 var(--ink)";
  token.innerHTML =
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M3 4h2.2l2.3 11.2a1 1 0 0 0 1 .8h8.6a1 1 0 0 0 1-.8L19.6 8H6.1"/><path d="M12.5 9.5v4M10.5 11.5h4"/></svg>';
  document.body.appendChild(token);

  const flight = token.animate(frames, { duration: DURATION, easing: EASE, fill: "both" });
  const clean = () => {
    token.remove();
    trail.cancel();
    svg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: "both" }).onfinish = () => svg.remove();
  };
  flight.onfinish = () => {
    clean();
    land(target, true);
  };
  flight.oncancel = () => {
    token.remove();
    svg.remove();
  };
}

/** The pressed button dips, and a lime ring ripples out of it: the token starts here. */
function press(button: HTMLElement, x: number, y: number) {
  button.animate([{ transform: "scale(1)" }, { transform: "scale(.95)" }, { transform: "scale(1)" }], { duration: 260, easing: "ease-out" });
  const ring = document.createElement("div");
  ring.setAttribute("aria-hidden", "true");
  ring.style.cssText = `position:fixed;left:${x - 24}px;top:${y - 24}px;width:48px;height:48px;z-index:98;pointer-events:none;border-radius:50%;border:3px solid var(--lime);`;
  document.body.appendChild(ring);
  const anim = ring.animate([{ transform: "scale(.6)", opacity: 0.9 }, { transform: "scale(2.2)", opacity: 0 }], { duration: 480, easing: "ease-out" });
  anim.onfinish = anim.oncancel = () => ring.remove();
}

/** The cart jumps; on a full flight a ring ripples out and a "+1" floats up. */
function land(target: HTMLElement, full: boolean) {
  target.animate(
    [{ transform: "scale(1)" }, { transform: "scale(1.3) rotate(-8deg)" }, { transform: "scale(.94) rotate(4deg)" }, { transform: "scale(1)" }],
    { duration: 420, easing: "ease-out" },
  );
  if (!full) return;
  const r = target.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;

  const ring = document.createElement("div");
  ring.setAttribute("aria-hidden", "true");
  ring.style.cssText = `position:fixed;left:${cx - 22}px;top:${cy - 22}px;width:44px;height:44px;z-index:100;pointer-events:none;border-radius:50%;border:3px solid var(--lime);`;
  document.body.appendChild(ring);
  const a = ring.animate([{ transform: "scale(.7)", opacity: 1 }, { transform: "scale(2.3)", opacity: 0 }], { duration: 520, easing: "ease-out" });
  a.onfinish = a.oncancel = () => ring.remove();

  const plus = document.createElement("div");
  plus.setAttribute("aria-hidden", "true");
  plus.textContent = "+1";
  plus.style.cssText =
    `position:fixed;left:${cx}px;top:${cy + 12}px;z-index:101;pointer-events:none;padding:1px 8px;border-radius:999px;` +
    "background:var(--lime);color:var(--ink);border:2px solid var(--ink);font:800 13px/18px var(--font-tech, ui-monospace, monospace);margin-left:-17px";
  document.body.appendChild(plus);
  const b = plus.animate(
    [{ transform: "translateY(0) scale(.6)", opacity: 0 }, { transform: "translateY(14px) scale(1)", opacity: 1, offset: 0.25 }, { transform: "translateY(30px) scale(1)", opacity: 1, offset: 0.7 }, { transform: "translateY(38px) scale(.9)", opacity: 0 }],
    { duration: 900, easing: "ease-out" },
  );
  b.onfinish = b.oncancel = () => plus.remove();
}
