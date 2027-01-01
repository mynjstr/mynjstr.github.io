import { find, all, limit, moving } from './controls';

const reel = find('[data-reel]');
const frames = all('.frame');
const size = frames.length;
const title = find<HTMLAnchorElement>('[data-title]');
const wrap = (n: number) => ((n % size) + size) % size;
let selected = 0, position = 0, aim = 0, turn = 0;
let blockedClick = false, settleFrame = 0, wheelTime = -Infinity;
type Drag = {
  id: number; x: number; y: number; origin: number; width: number;
  lastX: number; time: number; velocity: number; active: boolean;
};
let drag: Drag | null = null;
function save() {
  try { history.replaceState({ selected }, ''); } catch {}
}
function cancelSettle() {
  cancelAnimationFrame(settleFrame);
  settleFrame = 0;
}

function draw() {
  const mobile = matchMedia('(max-width:720px)').matches;
  frames.forEach((frame,i) => {
    const offset = wrap(i - position + size / 2) - size / 2;
    const depth = Math.min(3,Math.abs(offset));
    const edge = offset < 0 ? 'left' : 'right';
    if (frame.dataset.side !== edge) frame.dataset.side = edge;
    const scale = 1 - depth * .085;
    const drop = depth * (mobile ? 22 : 36);
    const spread = mobile ? 70 : 58;
    const angle = Math.max(-11,Math.min(11,turn - offset * 3.2));
    frame.style.zIndex = String(Math.max(1,40 - Math.round(depth * 9)));
    frame.style.transform = 'translate3d(' + (offset * spread) + '%,' + drop + 'px,' + (-depth * 35) + 'px) rotateY(' + angle + 'deg) rotateX(' + (depth * 1.2) + 'deg) scale(' + scale + ')';
    frame.style.opacity = String(1 - depth * .11);
  });
}
function label(index: number, animate: boolean) {
  const changed = selected !== index;
  selected = index;
  const project = frames[index];
  find('[data-category]').textContent = project.dataset.field!;
  title.textContent = project.dataset.name!;
  title.href = project.dataset.href!;
  find('[data-contribution-text]').textContent = project.dataset.contribution!;
  const code = find<HTMLAnchorElement>('[data-code]');
  code.href = project.dataset.source!;
  code.setAttribute('aria-label', 'View ' + project.dataset.name + ' source code on GitHub');
  const action = find<HTMLAnchorElement>('[data-try]');
  action.href = title.href;
  action.setAttribute('aria-label', 'Read case study for ' + project.dataset.name);
  frames.forEach((frame,i) => {
    const active = i === index;
    frame.querySelector<HTMLElement>('.preview')!.inert = !active;
    frame.querySelector<HTMLButtonElement>('.pick')!.hidden = active;
    if (active) frame.setAttribute('aria-current','true');
    else frame.removeAttribute('aria-current');
  });
  if (changed && animate && moving()) {
    const caption = find('.caption');
    caption.getAnimations().forEach(a => a.cancel());
    caption.animate([{opacity:.35,transform:'translateY(7px)'},{opacity:1,transform:'none'}], { duration: 180, easing: 'ease-out' });
  }
}
function settle(target: number, animate = true, persist = true) {
  cancelSettle();
  aim = target;
  label(wrap(aim),animate);
  if (persist) save();
  const start = position;
  const startTurn = turn;
  const distance = aim - start;
  if (!animate || !moving() || Math.abs(distance) < .002) {
    position = aim;
    turn = 0;
    draw();
    return;
  }
  const time = performance.now();
  const ms = limit(360 + Math.abs(distance) * 38,360,510);
  function tick(now: number) {
    const v = limit((now - time) / ms,0,1);
    position = start + distance * (1 - (1 - v) ** 3.5);
    turn = startTurn * (1 - v) ** 3;
    draw();
    settleFrame = v < 1 ? requestAnimationFrame(tick) : 0;
  }
  settleFrame = requestAnimationFrame(tick);
}
function advance(step: number, keyboard = false) {
  if (drag) return;
  const target = aim + step;
  settle(target, !keyboard);
  if (keyboard) title.focus({ preventScroll: true });
}
frames.forEach((frame,i) => {
  frame.querySelector('.preview')!.addEventListener('click', event => {
    if (!(event.target instanceof Element) || event.target.closest('a, button, label, input, select, .records, .thresholds')) return;
    if (i === selected) location.assign(frame.dataset.href!);
  });
  frame.querySelector('.pick')!.addEventListener('click', () => {
    const offset = wrap(i - selected + size / 2) - size / 2;
    settle(aim + offset);
  });
});
all('[data-step]').forEach(b => b.addEventListener('click',() => advance(Number(b.dataset.step))));
reel.addEventListener('pointerdown',event => {
  if (!event.isPrimary || event.button !== 0 || drag) return;
  blockedClick = false;
  if (event.target instanceof Element && event.target.closest('a, button:not(.pick), input, label, select')) return;
  cancelSettle();
  const width = frames[0].offsetWidth * .99;
  reel.dataset.held = '';
  drag = {id:event.pointerId, x:event.clientX, y:event.clientY, origin:position, width,
    lastX:event.clientX, time:event.timeStamp, velocity:0, active:false};
});
reel.addEventListener('pointermove',event => {
  if (event.pointerId !== drag?.id) return;
  const dx = event.clientX - drag.x;
  if (!drag.active) {
    if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(event.clientY - drag.y)) return;
    reel.setPointerCapture(event.pointerId);
    drag.active = blockedClick = true;
    reel.dataset.dragging = '';
  }
  const elapsed = event.timeStamp - drag.time;
  if (elapsed > 0) {
    drag.velocity = (drag.lastX - event.clientX) / elapsed;
    drag.time = event.timeStamp;
    drag.lastX = event.clientX;
  }
  position = drag.origin - dx / drag.width;
  turn = moving() ? limit((position - drag.origin)*16,-10,10) : 0;
  draw();
});
function release(event: PointerEvent) {
  // On touch, capture transfers from the target to the reel during the first move.
  if (event.type === 'lostpointercapture' && event.target !== reel) return;
  if (event.pointerId !== drag?.id) return;
  const last = drag;
  drag = null;
  delete reel.dataset.dragging;
  delete reel.dataset.held;
  if (!last.active) {
    if (Math.abs(aim - position) > .002) settle(aim,true,false);
    return;
  }
  const fling = moving() && event.type === 'pointerup' && event.timeStamp - last.time < 85
    ? limit(last.velocity * 145 / last.width,-.48,.48) : 0;
  const delta = position - last.origin;
  let end = Math.round(position + fling);
  if (Math.abs(delta) > .18 && end === Math.round(last.origin)) end += Math.sign(delta);
  settle(end);
}
for (const type of ['pointerup','pointercancel','lostpointercapture'] as const) {
  reel.addEventListener(type, release);
}
reel.addEventListener('pointerleave',e => { if (!drag?.active) release(e); });
reel.addEventListener('wheel',e => {
  if (e.ctrlKey || drag) return;
  const horizontal = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
  const delta = Math.abs(horizontal) > Math.abs(e.deltaY) ? horizontal : e.deltaY;
  if (!delta) return;
  e.preventDefault();
  const gap = e.timeStamp - wheelTime;
  wheelTime = e.timeStamp;
  if (gap > 115 || e.deltaMode === 1) advance(Math.sign(delta));
},{passive:false});
reel.addEventListener('click', e => {
  if (blockedClick && e.detail) {
    e.preventDefault();
    e.stopPropagation();
  }
  blockedClick = false;
}, true);
document.addEventListener('keydown', e => {
  if (e.target instanceof Element && e.target.closest('input, select, textarea, [contenteditable]')) return;
  if (e.altKey || e.metaKey || e.ctrlKey || e.shiftKey || e.defaultPrevented) return;
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();
    advance(e.key === 'ArrowLeft' ? -1 : 1, true);
  }
});
document.addEventListener('motionchange', () => {
  if (!moving()) settle(aim, false);
});
window.addEventListener('resize', () => {
  if (drag && drag.width !== frames[0].offsetWidth * .99) {
    drag = null;
    delete reel.dataset.dragging;
    delete reel.dataset.held;
    settle(aim, false);
  }
});

let initial = history.state?.selected;
if (!Number.isInteger(initial) || initial < 0 || initial >= size) {
  initial = Math.max(0, frames.findIndex(frame => new URL(frame.dataset.href!, location.origin).href === document.referrer));
}
settle(initial, false);
reel.dataset.ready = '';
