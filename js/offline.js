// Registers the service worker and reports online/offline state via a header pill.
export function initOffline() {
  const pill = document.createElement('span');
  pill.className = 'net'; pill.hidden = true; pill.textContent = 'Offline';
  document.querySelector('.brandrow')?.append(pill);
  const sync = () => { pill.hidden = navigator.onLine; };
  addEventListener('online', sync); addEventListener('offline', sync); sync();
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  const sw = navigator.serviceWorker;
  // A newer version has taken over: load it at the next page change, so nothing is lost mid-page.
  if (sw.controller) sw.addEventListener('controllerchange', () => addEventListener('hashchange', () => location.reload()), { once: true });
  sw.register('sw.js').then((reg) => {
    // An installed app can stay open for days, so look for an update each time it is brought forward.
    document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
  }).catch(() => {});
}
