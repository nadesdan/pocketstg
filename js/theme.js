// Light, dark or follow the phone. The dark styles stay written as `prefers-color-scheme: dark`
// media rules; a forced choice rewrites their condition.
const KEY = 'ahc.theme.v1';
export const THEMES = ['system', 'light', 'dark'];
export const getTheme = (s = globalThis.localStorage) => { try { const v = s.getItem(KEY); return THEMES.includes(v) ? v : 'system'; } catch { return 'system'; } };
export const setTheme = (v, s = globalThis.localStorage) => { const t = THEMES.includes(v) ? v : 'system'; try { s.setItem(KEY, t); } catch { /* private mode */ } return t; };

export function mediaFor(original, theme) {
  if (theme === 'light') return 'not all';
  if (theme === 'dark') return 'screen and ' + original.replace(/\(prefers-color-scheme:\s*dark\)/, '(min-width: 0px)');
  return original;
}

const originals = new WeakMap();
export function applyTheme(theme, doc = document) {
  for (const sheet of doc.styleSheets) {
    for (const rule of sheet.cssRules) {
      if (!rule.media) continue;
      if (!originals.has(rule)) originals.set(rule, rule.media.mediaText);
      const original = originals.get(rule);
      if (original.includes('prefers-color-scheme')) rule.media.mediaText = mediaFor(original, theme);
    }
  }
  doc.documentElement.style.colorScheme = theme === 'system' ? 'light dark' : theme;
}
