import { all, find } from './controls';

const viewer = find<HTMLDialogElement>('.image-viewer');
const stage = find('.viewer-stage');
const image = find<HTMLImageElement>('[data-enlarged]');
const zoom = find<HTMLButtonElement>('[data-zoom]');
const close = find<HTMLButtonElement>('[data-close]');
const pictures = all<HTMLImageElement>('[data-picture]');
let trigger: HTMLButtonElement | undefined;
let pendingBack = false;

function sizeImage(enlarge: boolean, x = .5, y = .5) {
  const fit = Math.min(stage.clientWidth, stage.clientHeight * image.naturalWidth / image.naturalHeight);
  const width = enlarge ? Math.max(fit * 1.8, image.naturalWidth) : fit;
  if (!Number.isFinite(width) || !width) return;
  image.style.width = width + 'px';
  viewer.dataset.zoomed = String(enlarge);
  zoom.textContent = enlarge ? 'Fit image' : 'Zoom in';
  stage.scrollLeft = image.clientWidth * x - stage.clientWidth / 2;
  stage.scrollTop = image.clientHeight * y - stage.clientHeight / 2;
}

function show(source: HTMLImageElement) {
  const tab = document.querySelector<HTMLButtonElement>('[data-view="' + source.dataset.picture + '"]');
  if (tab && source.hidden) tab.click();
  find('#image-label').textContent = source.dataset.label!;
  image.alt = source.alt;
  image.src = source.src;
  if (!viewer.open) viewer.showModal();
  close.focus({preventScroll:true});
  if (image.complete) sizeImage(false);
}
image.addEventListener('load', () => sizeImage(false));

function dismiss() {
  if (!viewer.open) return;
  viewer.close();
  trigger?.focus({preventScroll:true});
}
function requestClose() {
  if (pendingBack || !viewer.open) return;
  if (history.state?.expandedPicture) {
    pendingBack = true;
    history.back();
  } else dismiss();
}

for (const button of all<HTMLButtonElement>('[data-open-image]')) {
  button.hidden = button.disabled = false;
  button.setAttribute('aria-haspopup', 'dialog');
  button.addEventListener('click', () => {
    const current = pictures.find(el => !el.hidden);
    if (!current || viewer.open || pendingBack) return;
    trigger = button;
    // A single same-page entry lets Back dismiss the viewer without leaving the project.
    try { history.pushState({...history.state, expandedPicture:current.dataset.picture}, ''); } catch {}
    show(current);
  });
}
close.addEventListener('click', requestClose);
viewer.addEventListener('cancel', event => {
  event.preventDefault();
  requestClose();
});
stage.addEventListener('click', event => {
  if (event.target === stage) requestClose();
});
zoom.addEventListener('click', () => {
  sizeImage(viewer.dataset.zoomed !== 'true');
  stage.focus({preventScroll:true});
});
image.addEventListener('click', event => {
  const bounds = image.getBoundingClientRect();
  sizeImage(viewer.dataset.zoomed !== 'true', (event.clientX - bounds.left)/bounds.width,
    (event.clientY - bounds.top)/bounds.height);
  stage.focus({preventScroll:true});
});
window.addEventListener('resize', () => { if (viewer.open) sizeImage(false); });
function syncHistory() {
  pendingBack = false;
  const source = pictures.find(el => el.dataset.picture === history.state?.expandedPicture);
  if (source) show(source);
  else dismiss();
}
window.addEventListener('popstate', syncHistory);
window.addEventListener('pageshow', syncHistory);
