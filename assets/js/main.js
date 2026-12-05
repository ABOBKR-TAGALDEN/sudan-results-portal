/* Shared micro-interactions used across every page. */

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("button").forEach((button) => {
    button.addEventListener("mousedown", () => button.classList.add("scale-95", "opacity-90"));
    ["mouseup", "mouseleave"].forEach((evt) =>
      button.addEventListener(evt, () => button.classList.remove("scale-95", "opacity-90"))
    );
  });
});

/** Animates a counter from 0 to `target`, writing the formatted value into `el`. */
function snrpAnimateCount(el, target, { duration = 1200, suffix = "", decimals = 0 } = {}) {
  if (!el) return;
  const start = performance.now();
  const from = 0;
  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = from + (target - from) * eased;
    el.textContent = value.toLocaleString(undefined, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/** IntersectionObserver helper: runs `callback` once when `el` enters the viewport. */
function snrpOnVisible(el, callback) {
  if (!el) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        callback();
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });
  observer.observe(el);
}
