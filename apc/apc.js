import { APC_PATHWAYS } from './data.js';
import { hospitalLink } from '../js/handover.js';

const $app = document.getElementById('app');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function route() {
  const parts = location.hash.replace(/^#/, '').split('/').filter(Boolean).map(decodeURIComponent);
  if (parts[0] === 'p') {
    const p = APC_PATHWAYS.find((x) => x.id === parts[1]);
    if (p) return pathway(p, parts[2]);
  }
  home();
}

function home() {
  $app.innerHTML = `<h1>Adult Primary Care pathways</h1><p class="muted">Recommendations here apply to primary care. When referral or specialist discussion is needed, a labelled link opens the hospital-level topic.</p>
  <ul class="list">${APC_PATHWAYS.map((p) => `<li class="item"><a href="#/p/${p.id}"><strong>${esc(p.title)}</strong><span class="tag">Primary care</span></a></li>`).join('')}</ul>`;
}

function pathway(p, openId) {
  const open = p.steps.find((s) => s.id === openId)?.id || p.steps[0].id;
  $app.innerHTML = `<p class="muted"><a href="#/">Pathways</a></p><h1>${esc(p.title)}</h1>
  <div id="acc">${p.steps.map((s) => {
    const on = s.id === open;
    const link = s.handover ? hospitalLink({ topic: s.handover.topic, backPath: `apc/index.html#/p/${p.id}/${s.id}`, label: s.handover.label }) : '';
    return `<section class="acc" id="s-${s.id}"><button aria-expanded="${on}" data-step="${s.id}" id="b-${s.id}" aria-controls="p-${s.id}">${s.urgent ? '<span class="u-label">Urgent</span>' : ''}${esc(s.title)}</button>
      <div class="body" id="p-${s.id}" ${on ? '' : 'hidden'}><ul>${s.lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
      ${s.handover ? `<div class="handoff"><span class="tag">Hospital level</span> <strong>${esc(s.handover.reason)}</strong><p class="muted">Opens the Adult Hospital Care topic, written for doctors. You do not need to carry out its steps at the clinic; use it to understand what the receiving doctor will do.</p><a class="btn primary" href="${esc(link)}" data-handover>Open: ${esc(s.handover.reason)}</a></div>` : ''}</div></section>`;
  }).join('')}</div>`;
  $app.querySelector('#acc').onclick = (e) => {
    const b = e.target.closest('[data-step]'); if (!b) return;
    const was = b.getAttribute('aria-expanded') === 'true';
    p.steps.forEach((s) => {
      const on = !was && s.id === b.dataset.step;
      $app.querySelector(`#b-${s.id}`).setAttribute('aria-expanded', String(on));
      $app.querySelector(`#p-${s.id}`).hidden = !on;
    });
  };
  if (openId) $app.querySelector(`#s-${open}`)?.classList.add('step-hl');
}

window.addEventListener('hashchange', route);
route();
