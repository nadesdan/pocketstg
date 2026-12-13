// My Hospital page and the local box on national topics. National content never depends on this.
import { HOSPITALS, hospitalById } from '../data/hospitals.js';
import { localFor, resolveId } from './hospital.js';

const KEY = 'ahc.hospital.v1';
export const chosenHospital = () => { try { return hospitalById(localStorage.getItem(KEY)); } catch { return null; } };
const choose = (id) => { try { if (id) localStorage.setItem(KEY, id); else localStorage.removeItem(KEY); } catch { /* private mode */ } };
const today = () => new Date().toISOString().slice(0, 10);

/** Box under a national topic, only when a hospital is chosen and has an entry for it. */
export function localBox(topicId, esc) {
  const pack = chosenHospital();
  if (!pack) return '';
  const linked = pack.items.filter((i) => i.links.some((l) => l.type === 'topic' && resolveId(l.id) === topicId));
  if (!linked.length) return '';
  const approved = localFor(pack, 'topic', topicId, today());
  return `<details class="local"><summary>${esc(pack.hospital.name)}: local information</summary>${approved.length
    ? approved.map((a) => `<h3>${esc(a.item.title)}</h3>${a.overdue ? '<p class="badge-warn">Review overdue</p>' : ''}${a.difference ? `<p><strong>Differs from national guidance:</strong> ${esc(a.difference)}</p>` : ''}<p>${esc(a.item.body || '')}</p><p class="muted">Approved by ${esc(a.item.approvedBy)}, ${esc(a.item.approvedAt)}. Review due ${esc(a.item.reviewDue)}.</p>`).join('')
    : `<p>No approved local information yet for: ${linked.map((i) => esc(i.title)).join(', ')}. Follow the national guidance.</p>`}</details>`;
}

export function viewHospital({ app, esc, redraw }) {
  const pack = chosenHospital();
  const groups = pack ? [...new Set(pack.items.map((i) => i.module))] : [];
  app.innerHTML = `<h1>My Hospital</h1>
    <label class="hosp">Hospital <select id="hospital"><option value="">None: national guidelines only</option>${HOSPITALS.map((h) => `<option value="${h.hospital.id}"${h === pack ? ' selected' : ''}>${esc(h.hospital.name)}</option>`).join('')}</select></label>
    ${pack ? `<p class="caution" role="note"><strong>Templates only.</strong> No ${esc(pack.hospital.name)} information has been supplied or approved. Do not use this page for phone numbers or referral decisions.</p>
      <h2>${esc(pack.departments.map((d) => d.name).join(', '))}</h2>
      ${groups.map((g) => `<h2 class="sechead">${esc(g)}</h2><ul class="list">${pack.items.filter((i) => i.module === g).map((i) => `<li class="item"><div class="tpl"><strong>${esc(i.title)}</strong><small class="muted">Not yet supplied</small>${i.links.map((l) => `<a href="#/topic/${l.id}">National guidance</a>`).join('')}</div></li>`).join('')}</ul>`).join('')}`
    : '<p class="muted">Choosing a hospital is optional and needs no account. The national guidelines work without it.</p>'}`;
  app.querySelector('#hospital').onchange = (e) => { choose(e.target.value); redraw(); };
}
