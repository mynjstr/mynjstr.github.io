import { all, find, moving } from './controls';

import { remember, restore } from './demoState';

const labs = {
  list: { rule: 'Remove a track to reconnect its neighbors.', remove: 'Remove selected' },
  stack: { rule: 'Last in, first out. Push a record onto the top or pop the newest one.', remove: 'Pop' },
  queue: { rule: 'First in, first out. Add to the back or take the front record.', remove: 'Dequeue' },
};
type Lab = keyof typeof labs;
let lab: Lab = 'list';
let records: number[] = [];
let selected = 0;
let serial = 0;
const rack = find('.records');
const log = find('[data-log]');
const add = find<HTMLButtonElement>('[data-add]');
const remove = find<HTMLButtonElement>('[data-remove]');
const names = ['Drums', 'Bass', 'Keys', 'Vox', 'Brass', 'Flute', 'Clap', 'Harp'];
const recordLabel = (n: number) => names[(n - 1) % names.length];

function save(message:string) {
  remember('playlist', {lab, records, serial, selected, message});
}
function draw(message: string) {
  save(message);
  const initial = !rack.hasChildNodes();
  const positions = new Map(all<HTMLElement>('.records li').map(li =>
    [li.dataset.id, li.getBoundingClientRect().left]));
  rack.replaceChildren();
  for (const id of records) {
    const li = document.createElement('li');
    li.dataset.id = String(id);
    const disc = document.createElement('button');
    disc.className = 'disc';
    disc.setAttribute('aria-label', (lab === 'list' ? 'Select ' : '') + recordLabel(id));
    disc.setAttribute('aria-pressed', String(id === selected));
    disc.disabled = lab !== 'list';
    const label = document.createElement('span');
    label.textContent = recordLabel(id);
    disc.append(label);
    disc.addEventListener('click', () => {
      selected = id;
      all<HTMLButtonElement>('.disc').forEach(el => el.setAttribute('aria-pressed', String(el === disc)));
      log.textContent = 'Selected ' + recordLabel(id) + '.';
      save(log.textContent);
      if (moving()) {
        disc.getAnimations().filter(a => a.id === 'spin').forEach(a => a.cancel());
        disc.animate([{rotate:'0deg'},{rotate:'-5deg'},{rotate:'0deg'}], {id:'spin',duration:240,easing:'cubic-bezier(.17,.67,.34,1)'});
      }
    });
    li.append(disc);
    rack.append(li);
  }
  add.disabled = records.length >= 5;
  remove.disabled = !records.length;
  log.textContent = message;
  if (!moving() || initial) return;
  for (const li of all('.records li')) {
    const previous = positions.get(li.dataset.id);
    const shift = previous === undefined ? 0 : previous - li.getBoundingClientRect().left;
    if (previous === undefined || shift) {
      const from = previous === undefined ? 'translateY(8px) rotate(-5deg)' : 'translateX(' + shift + 'px)';
      li.animate([{transform: from, opacity: previous === undefined ? .3 : 1}, {transform:'none',opacity:1}],
        {duration:280, easing:'cubic-bezier(.2,.75,.25,1)'});
    }
  }
}

function setLab() {
  all('[data-lab]').forEach(item => item.setAttribute('aria-pressed', String(item.dataset.lab === lab)));
  find('[data-rule]').textContent = labs[lab].rule;
  add.textContent = lab === 'queue' ? 'Enqueue' : lab === 'stack' ? 'Push' : 'Add record';
  remove.textContent = labs[lab].remove;
}

function reset() {
  records = [1,2,3,4];
  serial = records.length;
  selected = lab === 'list' ? 2 : lab === 'queue' ? 1 : serial;
  setLab();
  draw(lab === 'list' ? 'Bass links Drums to Keys.' : 'Next out is ' + recordLabel(selected) + '.');
}
all('[data-lab]').forEach(button => button.addEventListener('click', () => {
  lab = button.dataset.lab as Lab;
  reset();
}));
add.addEventListener('click', () => {
  // Keep the labels unique even after repeated additions and removals.
  do { serial++; } while (records.some(id => recordLabel(id) === recordLabel(serial)));
  records.push(serial);
  selected = lab === 'queue' ? records[0] : serial;
  draw('Added ' + recordLabel(serial) + ' at the end.' + (records.length === 5 ? ' The rack is full.' : ''));
});
remove.addEventListener('click', () => {
  const index = records.indexOf(selected);
  if (index < 0) return;
  const [id] = records.splice(index, 1);
  selected = lab === 'stack' ? records[records.length - 1] : lab === 'queue' ? records[0]
    : records[Math.min(index, records.length - 1)];
  let result = records.length ? 'Next out is ' + recordLabel(selected) + '.' : 'The rack is empty.';
  if (lab === 'list' && records.length) {
    result = index === 0 ? recordLabel(records[0]) + ' is now first.'
      : index === records.length ? recordLabel(records[index - 1]) + ' is now last.'
      : recordLabel(records[index - 1]) + ' now links to ' + recordLabel(records[index]) + '.';
  }
  draw('Removed ' + recordLabel(id) + '. ' + result);
});
find('[data-reset]').addEventListener('click', reset);
function read() {
  const state = restore('playlist', {lab,records,serial,selected,message:''});
  if (!state.message || !Object.hasOwn(labs, state.lab) || !Array.isArray(state.records)) return reset();
  if (rack.hasChildNodes() && log.textContent === state.message && lab === state.lab && serial === state.serial && records.join() === state.records.join()) return;
  ({lab,records,serial,selected} = state);
  setLab();
  draw(state.message);
}
read();
window.addEventListener('pageshow', read);
