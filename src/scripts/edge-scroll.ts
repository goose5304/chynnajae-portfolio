const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let pull = 0;
let releaseTimer: number | undefined;
let touchY: number | undefined;

function release() {
  clearTimeout(releaseTimer);
  pull = 0;
  document.body.classList.remove("edge-pull");
  document.body.style.removeProperty('--edge-offset');
}

function stretch(delta: number) {
  if (reducedMotion.matches || !delta || document.querySelector('dialog[open]')) return;
  const limit = document.documentElement.scrollHeight - innerHeight;
  const atEdge = delta < 0 ? scrollY <= 0 : scrollY >= limit - 1;
  if (!atEdge || limit <= 1 || delta * pull < 0) {
    if (pull) release();
    return;
  }

  pull = Math.sign(delta) * Math.min(400, Math.abs(pull) + Math.abs(delta));
  const distance = 38 * (1 - Math.exp(-Math.abs(pull) / 180));
  document.body.classList.add("edge-pull");
  document.body.style.setProperty('--edge-offset', -Math.sign(pull) * distance + 'px');
}

window.addEventListener('wheel', event => {
  if (event.ctrlKey || event.defaultPrevented || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
  const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 :
    event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? innerHeight : 1;
  stretch(event.deltaY * unit);
  if (pull) {
    clearTimeout(releaseTimer);
    releaseTimer = window.setTimeout(release, 105);
  }
}, { passive: true });

window.addEventListener('touchstart', event => {
  release();
  touchY = event.touches.length === 1 ? event.touches[0].clientY : undefined;
}, { passive: true });

window.addEventListener('touchmove', event => {
  if (touchY === undefined || event.touches.length !== 1) return;
  const nextY = event.touches[0].clientY;
  stretch(touchY - nextY);
  touchY = nextY;
}, { passive: true });

window.addEventListener('touchend', release);
window.addEventListener('touchcancel', release);
window.addEventListener('blur', release);
document.addEventListener('astro:before-preparation', release);
reducedMotion.addEventListener('change', release);
