// Text size preference (glove / low-light use). Stored locally.
const KEY = 'ahc.textsize.v1';
export const SIZES = [100, 115, 130, 150];
export const getSize = (s = globalThis.localStorage) => { try { const v = Number(s.getItem(KEY)); return SIZES.includes(v) ? v : 100; } catch { return 100; } };
export const setSize = (v, s = globalThis.localStorage) => { const n = SIZES.includes(v) ? v : 100; try { s.setItem(KEY, String(n)); } catch { /* private mode */ } return n; };
export const stepSize = (cur, dir) => SIZES[Math.min(SIZES.length - 1, Math.max(0, SIZES.indexOf(cur) + dir))];
