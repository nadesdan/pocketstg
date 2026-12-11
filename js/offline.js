// Registers the service worker and reports online/offline state via a header pill.
export function initOffline() {
  const pill = document.createElement('span');
  pill.className = 'net'; pill.hidden = true; pill.textContent = 'Offline';
  document.querySelector('.brandrow')?.append(pill);
  const sync = () => { pill.hidden = navigator.onLine; };
  addEventListener('online', sync); addEventListener('offline', sync); sync();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
