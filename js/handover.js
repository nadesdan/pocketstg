// APC <-> Hospital handover helpers (pure). The two apps stay separate; they only exchange a URL.
// Hospital app lives at <base>/index.html, APC app at <base>/apc/index.html.

/** Build a labelled link from APC into a hospital topic, carrying a way back. */
export function hospitalLink({ topic, backPath, label }) {
  const q = new URLSearchParams({ from: 'apc', back: backPath, label });
  return `../index.html#/topic/${encodeURIComponent(topic)}?${q}`;
}

/** Same-origin, APC-only return target. Returns a URL string or null. */
export function safeReturn(back, hospitalHref) {
  if (!back) return null;
  try {
    const base = new URL(hospitalHref);
    const u = new URL(back, base);
    const apcRoot = new URL('apc/', new URL('./', base)); // dir of hospital index + apc/
    if (u.origin !== base.origin) return null;
    if (!u.pathname.startsWith(apcRoot.pathname)) return null;
    return u.href;
  } catch { return null; }
}

/** Parse "?from=apc&back=..." from the hash query. */
export function parseHandover(search, hospitalHref) {
  const p = new URLSearchParams(search);
  if (p.get('from') !== 'apc') return null;
  const back = safeReturn(p.get('back'), hospitalHref);
  if (!back) return null;
  return { back, label: (p.get('label') || 'Adult Primary Care').slice(0, 120) };
}
