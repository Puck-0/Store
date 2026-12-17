// "Add to cart" feedback, nothing flies: the pressed button dips and a lime ring ripples out of it,
// then the header cart jumps and a "+1" floats up. Pure DOM + Web Animations, no libraries.

/** Call with the button that was pressed. */
export function cartFeedback(button: Element | null) {
  const target = document.querySelector<HTMLElement>("[data-cart-target]");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (button && !reduced && typeof (button as HTMLElement).animate === "function") press(button as HTMLElement);
  if (target && typeof target.animate === "function") setTimeout(() => land(target, !reduced), reduced ? 0 : 140);
}

/** The button dips, and a lime ring ripples out of its centre. */
function press(button: HTMLElement) {
  button.animate([{ transform: "scale(1)" }, { transform: "scale(.94)" }, { transform: "scale(1.02)" }, { transform: "scale(1)" }], { duration: 320, easing: "ease-out" });
  const r = button.getBoundingClientRect();
  const size = Math.min(r.height, 56);
  const ring = document.createElement("div");
  ring.setAttribute("aria-hidden", "true");
  ring.style.cssText =
    `position:fixed;left:${r.left + r.width / 2 - size / 2}px;top:${r.top + r.height / 2 - size / 2}px;width:${size}px;height:${size}px;` +
    "z-index:98;pointer-events:none;border-radius:50%;border:3px solid var(--lime);";
  document.body.appendChild(ring);
  const scale = Math.max(2.4, (r.width / size) * 0.9);
  const a = ring.animate([{ transform: "scale(.6)", opacity: 0.95 }, { transform: `scale(${scale})`, opacity: 0 }], { duration: 520, easing: "ease-out" });
  a.onfinish = a.oncancel = () => ring.remove();
}

/** The cart jumps; with motion on, a ring ripples out and a "+1" floats up. */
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
