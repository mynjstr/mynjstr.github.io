import { find, media, moving } from './controls';

// A browser may skip the shared preview transition when the viewport changes.
// Navigation still completes normally in that case.
window.addEventListener('pageswap', event => {
  if ('viewTransition' in event) {
    (event.viewTransition as ViewTransition | null)?.ready.catch(() => {});
  }
});

const root = find('#tiedra-folio');
const motion = find<HTMLButtonElement>('button[data-motion]');
const replay = document.querySelector<HTMLButtonElement>('[data-replay]');

function syncMotion() {
  const on = moving();
  root.dataset.motionState = on ? 'on' : 'off';
  motion.hidden = false;
  motion.disabled = media.matches;
  motion.setAttribute('aria-pressed', String(on));
  motion.querySelector('span')!.textContent = on ? 'Motion on' : media.matches ? 'Reduced motion' : 'Motion off';
  if (replay) replay.hidden = !on;
  if (!on) document.getAnimations().forEach(anim => anim.cancel());
  document.dispatchEvent(new Event('motionchange'));
}

motion.addEventListener('click', () => {
  const state = moving() ? 'off' : 'on';
  document.documentElement.dataset.motion = state;
  try { localStorage.setItem('motion', state); } catch {}
  syncMotion();
});
media.addEventListener('change', syncMotion);
window.addEventListener('pageshow', () => {
  try { document.documentElement.dataset.motion = localStorage.getItem('motion') || 'on'; } catch {}
  syncMotion();
});
syncMotion();
replay?.addEventListener('click', () => {
  if (!moving()) return;
  const spread = find('.spread');
  spread.classList.add('restart');
  void spread.offsetWidth;
  spread.classList.remove('restart');
});
document.addEventListener('keydown', event => {
  if (!event.defaultPrevented && event.key === 'Escape' && location.pathname !== '/') {
    location.assign('/');
  }
});
