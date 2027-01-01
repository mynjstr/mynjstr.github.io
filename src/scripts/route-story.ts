import { all, find, limit, moving } from './controls';

const story = document.querySelector<HTMLElement>('[data-scroll-story]');
if (story) {
  const art = find<HTMLElement>('[data-route-art]');
  const shadow = find<HTMLElement>('[data-route-shadow]');
  const notes = all<HTMLElement>('[data-route-note]');
  let frame = 0;

  function paint() {
    frame = 0;
    const bounds = story!.getBoundingClientRect();
    const travel = Math.max(1, story!.offsetHeight - innerHeight);
    const progress = limit((innerHeight * .72 - bounds.top) / travel, 0, 1);
    const target = innerHeight * .56;
    let active = notes[0];
    let distance = Infinity;
    for (const note of notes) {
      const rect = note.getBoundingClientRect();
      const current = Math.abs(rect.top + rect.height / 2 - target);
      if (current < distance) { active = note; distance = current; }
    }
    if (active) {
      const step = active.dataset.routeNote!;
      if (art.dataset.step !== step) art.dataset.step = step;
      for (const note of notes) {
        if (note === active) note.setAttribute('data-active', '');
        else note.removeAttribute('data-active');
      }
    }
    const amount = moving() ? progress : .5;
    art.style.setProperty('--route-angle', `${(amount - .5) * 34}deg`);
    art.style.setProperty('--route-lift', `${moving() ? Math.sin(amount * Math.PI * 2) * 13 : 0}px`);
    shadow.style.setProperty('--shadow-shift', `${moving() ? (amount - .5) * 20 : 0}px`);
    shadow.style.setProperty('--shadow-size', `${1 + (amount - .5) * .12}`);
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  schedule();
}
