(() => {
  'use strict';
  const STORAGE_KEY = 'chelmek-gang-system-v1';
  const territories = [
    { id: 'centrum', name: 'Centrum Chełmka', short: 'CENTRUM', color: '#f59e0b', influence: 42, owner: 'Wolni Gracze', risk: 'Średnie', task: 'Patroluj rynek i zaznacz dwa punkty kontaktu.' },
    { id: 'bata', name: 'Kolonia Fabryczna Baty', short: 'BATA', color: '#ef4444', influence: 68, owner: 'Czerwone Wilki', risk: 'Wysokie', task: 'Przejmij magazyn przy kominie i utrzymaj pozycję.' },
    { id: 'gor-zow', name: 'Gorzów', short: 'GORZÓW', color: '#22c55e', influence: 27, owner: 'Zielony Sektor', risk: 'Niskie', task: 'Zdobądź zaufanie lokalnych kierowców.' },
    { id: 'bobrek', name: 'Bobrek', short: 'BOBREK', color: '#8b5cf6', influence: 53, owner: 'Fioletowa Linia', risk: 'Średnie', task: 'Odbij skrytkę i dostarcz ją do bezpiecznego domu.' }
  ];
  const defaultState = {
    crew: 'Wolni Gracze', reputation: 18, cash: 1250, heat: 12, members: 3,
    completed: [], claimed: [], active: 'centrum'
  };
  const load = () => { try { return { ...defaultState, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') }; } catch { return { ...defaultState }; } };
  let state = load();
  const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char]));
  const territory = () => territories.find((item) => item.id === state.active) || territories[0];
  const heatLabel = () => state.heat > 70 ? 'Poszukiwany' : state.heat > 35 ? 'Napięcie' : 'Cicho';
  const toast = (text) => { const node = document.createElement('div'); node.className = 'gang-toast'; node.textContent = text; document.body.appendChild(node); requestAnimationFrame(() => node.classList.add('is-visible')); setTimeout(() => { node.classList.remove('is-visible'); setTimeout(() => node.remove(), 220); }, 2200); };
  const addMission = () => {
    const t = territory();
    if (state.completed.includes(t.id)) return toast('To zadanie jest już ukończone. Wybierz inne terytorium.');
    state.completed.push(t.id); state.reputation += 8; state.cash += 350; state.heat = Math.min(100, state.heat + 6); save(); render(); toast(`Zadanie ukończone: +8 reputacji, +350 zł`);
  };
  const claim = () => {
    const t = territory();
    if (!state.completed.includes(t.id)) return toast('Najpierw wykonaj zadanie dla tego rejonu.');
    if (state.claimed.includes(t.id)) return toast('Ten rejon już należy do twojej ekipy.');
    state.claimed.push(t.id); state.members += 1; state.reputation += 12; state.heat = Math.min(100, state.heat + 10); save(); render(); toast(`${t.name}: terytorium przejęte`);
  };
  const reset = () => { state = { ...defaultState, completed: [], claimed: [] }; save(); render(); toast('Postęp gangów został wyzerowany.'); };
  const render = () => {
    const t = territory();
    const list = territories.map((item) => `<button class="gang-territory ${item.id === state.active ? 'is-active' : ''}" data-territory="${item.id}" style="--gang-color:${item.color}"><span class="gang-territory-dot"></span><span><b>${esc(item.short)}</b><small>${esc(item.owner)}</small></span><strong>${item.influence}%</strong></button>`).join('');
    const map = territories.map((item, index) => `<button class="gang-map-zone zone-${index + 1} ${state.claimed.includes(item.id) ? 'is-owned' : ''}" data-territory="${item.id}" style="--gang-color:${item.color}" title="${esc(item.name)}"><span>${esc(item.short)}</span></button>`).join('');
    document.querySelector('#gang-panel').innerHTML = `<div class="gang-backdrop" data-close-gang></div><section class="gang-window" role="dialog" aria-modal="true" aria-labelledby="gang-title"><header class="gang-header"><div><p class="gang-kicker">CHEŁMEK EXPLORE · SYSTEM EKIP</p><h2 id="gang-title">Lokalne gangi</h2><p class="gang-subtitle">Buduj wpływy, wykonuj zadania i przejmuj rejony miasta.</p></div><button class="gang-close" data-close-gang aria-label="Zamknij">×</button></header><div class="gang-stats"><div><span>REPUTACJA</span><b>${state.reputation}</b></div><div><span>EKIPA</span><b>${state.members}<small>/ 12</small></b></div><div><span>GOTÓWKA</span><b>${state.cash.toLocaleString('pl-PL')} zł</b></div><div><span>ALARM</span><b class="heat-${state.heat > 35 ? 'hot' : 'calm'}">${state.heat}% <small>${heatLabel()}</small></b></div></div><div class="gang-layout"><aside><div class="gang-section-title">REJONY MIASTA <span>${state.claimed.length}/${territories.length}</span></div><div class="gang-territories">${list}</div><button class="gang-reset" data-reset>Resetuj postęp lokalny</button></aside><main><div class="gang-map" aria-label="Mapa wpływów">${map}<div class="gang-map-label">MAPA WPŁYWÓW</div></div><div class="gang-mission"><div><p class="gang-kicker">AKTYWNY REJON · ${esc(t.risk.toUpperCase())}</p><h3>${esc(t.name)}</h3><p>${esc(t.task)}</p></div><div class="gang-mission-actions"><button class="gang-action secondary" data-mission ${state.completed.includes(t.id) ? 'disabled' : ''}>${state.completed.includes(t.id) ? 'ZADANIE UKOŃCZONE' : 'WYKONAJ ZADANIE'}</button><button class="gang-action primary" data-claim ${state.claimed.includes(t.id) ? 'disabled' : ''}>${state.claimed.includes(t.id) ? 'TERYTORIUM TWOJE' : 'PRZEJMIJ REJON'}</button></div></div></main></div><footer class="gang-footer"><span><kbd>G</kbd> otwórz/zamknij panel</span><span>Postęp zapisuje się na tym urządzeniu</span></footer></section>`;
    document.querySelectorAll('[data-territory]').forEach((button) => button.addEventListener('click', () => { state.active = button.dataset.territory; render(); }));
    document.querySelector('[data-mission]')?.addEventListener('click', addMission);
    document.querySelector('[data-claim]')?.addEventListener('click', claim);
    document.querySelector('[data-reset]')?.addEventListener('click', reset);
    document.querySelectorAll('[data-close-gang]').forEach((node) => node.addEventListener('click', close));
  };
  const open = () => { document.body.classList.add('gangs-open'); render(); };
  const close = () => document.body.classList.remove('gangs-open');
  const boot = () => {
    const host = document.createElement('div'); host.id = 'gang-panel'; document.body.appendChild(host);
    const launcher = document.createElement('button'); launcher.id = 'gang-launcher'; launcher.innerHTML = '<span class="gang-launcher-icon">◆</span><span>GANGI</span><kbd>G</kbd>'; launcher.setAttribute('aria-label', 'Otwórz panel lokalnych gangów'); launcher.addEventListener('click', open); document.body.appendChild(launcher);
    document.addEventListener('keydown', (event) => { if (event.key.toLowerCase() === 'g' && !/input|textarea|select/i.test(event.target.tagName)) { event.preventDefault(); document.body.classList.contains('gangs-open') ? close() : open(); } if (event.key === 'Escape') close(); });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
