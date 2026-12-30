export const find = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!;
export const all = <T extends HTMLElement = HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s));
export const limit = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
export const media = matchMedia('(prefers-reduced-motion: reduce)');
export const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
export const moving = () => document.documentElement.dataset.motion !== 'off' && !media.matches;
