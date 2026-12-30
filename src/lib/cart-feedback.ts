// "Add to cart" feedback, nothing flies and no rings: the pressed button dips, then the header cart jumps and a "+1" floats up. Pure DOM + Web Animations, no libraries.

/** Call with the button that was pressed. */
export function cartFeedback(button: Element | null) {
  const target = document.querySelector<HTMLElement>("[data-cart-target]");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (button && !reduced && typeof (button as HTMLElement).animate === "function") press(button as HTMLElement);
  if (target && typeof target.animate === "function") setTimeout(() => land(target, !reduced), reduced ? 0 : 140);
}

/** The pressed button dips and springs back. */
function press(button: HTMLElement) {
  button.animate([{ transform: "scale(1)" }, { transform: "scale(.94)" }, { transform: "scale(1.02)" }, { transform: "scale(1)" }], { duration: 320, easing: "ease-out" });
}

/** The cart jumps; with motion on, a "+1" floats up. */
function land(target: HTMLElement, full: boolean) {
  target.animate(
    [{ transform: "scale(1)" }, { transform: "scale(1.3) rotate(-8deg)" }, { transform: "scale(.94) rotate(4deg)" }, { transform: "scale(1)" }],
    { duration: 420, easing: "ease-out" },
  );
  if (!full) return;
  const r = target.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;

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
