// How old is the guideline edition this app was built from?
export function editionStatus(updated, now = new Date()) {
  const days = Math.floor((now - new Date(updated + 'T00:00:00Z')) / 86400000);
  if (!Number.isFinite(days) || days < 0) return { days: NaN, stale: true, text: 'Edition date unknown. Check the NDoH site for the current STG.' };
  const months = Math.floor(days / 30);
  const age = months < 1 ? `${days} day${days === 1 ? '' : 's'}` : `${months} month${months === 1 ? '' : 's'}`;
  const stale = days > 180;
  return { days, stale, text: `Built from the STG updated ${updated}, ${age} ago.${stale ? ' Over 6 months old: check the NDoH site for a newer edition or errata.' : ' Guidelines change: check the NDoH site for newer errata.'}` };
}
