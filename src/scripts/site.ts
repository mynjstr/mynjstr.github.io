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

const intro = find<HTMLElement>('#intro');
if (intro) {
  const finish = () => {
    intro.hidden = true;
    delete document.documentElement.dataset.intro;
    try { sessionStorage.setItem('jt-intro-seen','1'); } catch {}
  };
  if (document.documentElement.dataset.intro === 'on' && moving()) {
    try { sessionStorage.setItem('jt-intro-seen','1'); } catch {}
    window.setTimeout(() => {
      intro.dataset.exit = '';
      window.setTimeout(finish,220);
    },320);
    intro.querySelector('.intro-skip')?.addEventListener('click',finish);
  } else finish();
}

document.addEventListener('keydown', event => {
  if (!event.defaultPrevented && !event.repeat && event.key === 'Escape' && location.pathname !== '/' && !document.querySelector('dialog[open]')) {
    location.assign('/');
  }
});
