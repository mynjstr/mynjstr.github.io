import { find, media, moving } from './controls';

// A browser may skip the shared preview transition when the viewport changes.
// Navigation still completes normally in that case.
window.addEventListener('pageswap', event => {
  if ('viewTransition' in event) {
    (event.viewTransition as ViewTransition | null)?.ready.catch(() => {});
  }
});

const root = find('#tiedra-folio');
function syncMotion() {
  root.dataset.motionState = moving() ? 'on' : 'off';
  if (!moving()) document.getAnimations().forEach(animation => animation.cancel());
  document.dispatchEvent(new Event('motionchange'));
}

media.addEventListener('change', syncMotion);
window.addEventListener('pageshow', syncMotion);
syncMotion();

document.addEventListener('keydown', event => {
  if (!event.defaultPrevented && !event.repeat && event.key === 'Escape' && location.pathname !== '/' && !document.querySelector('dialog[open]')) {
    location.assign('/');
  }
});
