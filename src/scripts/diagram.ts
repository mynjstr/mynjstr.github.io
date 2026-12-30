import { find, all, limit, finePointer, moving } from './controls';

const inspect = find('.inspect');
const lens = find('.lens');
let x = .5, y = .5, pinned = false;
function closeLens() {
  pinned = false;
  lens.hidden = true;
  inspect.setAttribute('aria-pressed','false');
}
function showLens() {
  const img = find<HTMLImageElement>('.inspect img:not([hidden])');
  const w = img.clientWidth, h = img.clientHeight;
  if (!w || !h) return;
  const side = Math.min(h,w,Math.round(limit(w * .23,104,205)));
  const zoom = Math.max(2.2, img.naturalWidth / w * .93);
  const left = limit(x * w - side/2,0,w-side);
  const top = limit(y * h - side/2,0,h-side);
  const u = limit(x * w * zoom - side/2,0,w*zoom-side);
  const v = limit(y * h * zoom - side/2,0,h*zoom-side);
  lens.style.width = lens.style.height = side+'px';
  lens.style.transform = 'translate('+left+'px,'+top+'px)';
  lens.style.backgroundSize = (w*zoom)+'px '+(h*zoom)+'px';
  lens.style.backgroundPosition = -u+'px '+(-v)+'px';
  lens.hidden = false;
  inspect.setAttribute('aria-pressed',String(pinned));
}
function point(e: MouseEvent) {
  const b = inspect.getBoundingClientRect();
  x = limit((e.clientX - b.left) / b.width,0,1);
  y = limit((e.clientY - b.top) / b.height,0,1);
}
inspect.addEventListener('pointermove',e => {
  if (e.pointerType === 'touch' || !finePointer.matches || pinned || !moving()) return;
  point(e);
  showLens();
});
inspect.addEventListener('pointerleave',() => {if (!pinned) closeLens();});
inspect.addEventListener('blur',closeLens);
inspect.addEventListener('click',e => {
  const lastX = x, lastY = y;
  if (e.detail > 0) point(e);
  if (pinned && (!e.detail || (Math.abs(x-lastX)<.025 && Math.abs(y-lastY)<.025))) return closeLens();
  pinned = true;
  showLens();
});
inspect.addEventListener('keydown',e => {
  if (!e.key.startsWith('Arrow')) return;
  e.preventDefault();
  e.stopPropagation();
  pinned = true;
  x = limit(x + (e.key === 'ArrowLeft' ? -.045 : e.key === 'ArrowRight' ? .045 : 0),0,1);
  y = limit(y + (e.key === 'ArrowUp' ? -.07 : e.key === 'ArrowDown' ? .07 : 0),0,1);
  showLens();
});
function switchDiagram(view?: string) {
  closeLens();
  x = y = .5;
  const pictures = all<HTMLImageElement>('[data-picture]');
  const chosen = pictures.find(img => img.dataset.picture === view) ?? pictures[0];
  all('[data-view]').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.view === chosen.dataset.picture)));
  pictures.forEach(img => { img.hidden = img !== chosen; });
  lens.style.backgroundImage = 'url("' + chosen.src + '")';
  find('[data-note]').textContent = chosen.dataset.caption!;
  const link = find<HTMLAnchorElement>('[data-original]');
  link.href = chosen.src;
  link.setAttribute('aria-label', 'Open full size ' + find('[data-view][aria-pressed=true]').textContent);
}
all('[data-view]').forEach(button => button.addEventListener('click',() => switchDiagram(button.dataset.view)));
switchDiagram();
function sync() {
  if (!pinned) closeLens();
  find('[data-instruction]').textContent = moving() && finePointer.matches
    ? 'Point or click to magnify. Use the arrow keys to inspect labels.'
    : 'Tap or click to magnify. Use the arrow keys to inspect labels.';
}
sync();
document.addEventListener('motionchange', sync);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !lens.hidden) {
    e.preventDefault();
    closeLens();
  }
}, true);
window.addEventListener('resize', () => { if (!lens.hidden) showLens(); });
