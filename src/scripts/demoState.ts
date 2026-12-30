// Only local demo choices are remembered in this tab. Storage is optional.
export function restore<T>(key:string, fallback:T):T {
  try {
    const saved = sessionStorage.getItem('preview-v1:' + key);
    if (saved) return JSON.parse(saved) as T;
  } catch {}
  return fallback;
}
export function remember<T>(key:string, value:T) {
  try { sessionStorage.setItem('preview-v1:' + key, JSON.stringify(value)); } catch {}
}
export function rememberInputs(key:string, inputs:HTMLInputElement[], update:()=>void) {
  function read() {
    const state = restore<(string|boolean)[]>(key, []);
    inputs.forEach((input,i) => {
      const value = state[i];
      if (typeof value === 'boolean') input.checked = value;
      if (typeof value === 'string') input.value = value;
    });
    update();
  }
  inputs.forEach(input => input.addEventListener('input', () => {
    remember(key, inputs.map(el => el.type === 'checkbox' ? el.checked : el.value));
    update();
  }));
  read();
  window.addEventListener('pageshow', read);
}
