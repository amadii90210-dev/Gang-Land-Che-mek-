(() => {
  'use strict';
  const STORAGE_KEY = 'chelmek-gang-system-v1';
  const territories = [
    { id: 'centrum', name: 'Centrum Chełmka', short: 'CENTRUM', color: '#f59e0b', influence: 42, owner: 'Wolni Gracze', risk: 'Średnie', mission: { type: 'patrol', label: 'PATROL WPŁYWÓW', enemy: 'Lokalni informatorzy', task: 'Patroluj rynek i zaznacz dwa punkty kontaktu.', rep: 8, cash: 350, heat: 6 } },
    { id: 'bata', name: 'Kolonia Fabryczna Baty', short: 'BATA', color: '#ef4444', influence: 68, owner: 'Czerwone Wilki', risk: 'Wysokie', mission: { type: 'defense', label: 'OBRONA TERYTORIUM', enemy: 'Czerwone Wilki', task: 'Rywalizujący gang ruszył na magazyn przy kominie. Utrzymaj pozycję i odeprzyj atak.', rep: 14, cash: 500, heat: 10 } },
    { id: 'gor-zow', name: 'Gorzów', short: 'GORZÓW', color: '#22c55e', influence: 27, owner: 'Zielony Sektor', risk: 'Niskie', mission: { type: 'escort', label: 'ESKORTA KONTAKTU', enemy: 'Zielony Sektor', task: 'Przeprowadź lokalnego kierowcę przez rejon i zdobądź zaufanie jego ekipy.', rep: 10, cash: 420, heat: 4 } },
    { id: 'bobrek', name: 'Bobrek', short: 'BOBREK', color: '#8b5cf6', influence: 53, owner: 'Fioletowa Linia', risk: 'Średnie', mission: { type: 'takeover', label: 'ODBICIE REJONU', enemy: 'Fioletowa Linia', task: 'Odbij skrytkę Fioletowej Linii i dostarcz ją do bezpiecznego domu.', rep: 12, cash: 460, heat: 8 } }
  ];
  const crewGear = [
    { id: 'service-sidearm', name: 'Pistolet serwisowy', kind: 'BROŃ', description: 'Podstawowe wyposażenie ochronne ekipy.', cost: 500, members: 5, bonus: '+8 obrony ekipy' },
    { id: 'compact-smg', name: 'SMG Compact', kind: 'BROŃ', description: 'Fikcyjna broń automatyczna do misji gangowych.', cost: 1100, members: 6, bonus: '+14 obrony ekipy' },
    { id: 'pulse-carbine', name: 'Karabinek impulsowy', kind: 'BROŃ', description: 'Eksperymentalny sprzęt z trybu futurystycznego.', cost: 1900, members: 8, bonus: '+22 obrony ekipy' }
  ];
  const vehicleUpgrades = [
    { id: 'reinforced-suspension', name: 'Wzmocnione zawieszenie', description: 'Lepsza kontrola pojazdu na drogach Chełmka.', cost: 700, members: 5, bonus: '+10 prowadzenia' },
    { id: 'door-armor', name: 'Opancerzenie drzwi', description: 'Większa odporność pojazdu podczas wojen gangów.', cost: 1400, members: 6, bonus: '+16 odporności' },
    { id: 'street-boost', name: 'Dopalacz uliczny', description: 'Krótki zastrzyk prędkości w misjach eskortowych.', cost: 1800, members: 7, bonus: '+12 prędkości' }
  ];
  const defaultState = { crew: 'Wolni Gracze', reputation: 18, cash: 1250, heat: 12, members: 3, crewGathered: false, pvpEnabled: false, gangWarsEnabled: false, weapons: [], vehicleUpgrades: [], completed: [], claimed: [], active: 'centrum' };
  const load = () => { try { const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); return { ...defaultState, ...saved, weapons: Array.isArray(saved.weapons) ? saved.weapons : [], vehicleUpgrades: Array.isArray(saved.vehicleUpgrades) ? saved.vehicleUpgrades : [], completed: Array.isArray(saved.completed) ? saved.completed : [], claimed: Array.isArray(saved.claimed) ? saved.claimed : [] }; } catch { return { ...defaultState }; } };
  let state = load();
  const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char]));
  const territory = () => territories.find((item) => item.id === state.active) || territories[0];
  const heatLabel = () => state.heat > 70 ? 'Poszukiwany' : state.heat > 35 ? 'Napięcie' : 'Cicho';
  const toast = (text) => { const node = document.createElement('div'); node.className = 'gang-toast'; node.textContent = text; document.body.appendChild(node); requestAnimationFrame(() => node.classList.add('is-visible')); setTimeout(() => { node.classList.remove('is-visible'); setTimeout(() => node.remove(), 220); }, 2200); };
  const gatherCrew = () => {
    if (state.crewGathered) return toast('Ekipa jest już zebrana.');
    state.crewGathered = true; state.members = Math.max(state.members, 5); state.reputation += 5;
    save(); render(); toast('Ekipa zebrana: +2 członków, +5 reputacji');
  };
  const toggleMode = (mode) => {
    state[mode] = !state[mode]; save(); render();
    toast(state[mode] ? (mode === 'pvpEnabled' ? 'PvP oznaczone jako dozwolone' : 'Wojny gangów oznaczone jako dozwolone') : 'Opcja multiplayer wyłączona');
  };
  const buyGear = (category, id) => {
    if (!state.crewGathered) return toast('Najpierw zbierz ekipę.');
    const catalog = category === 'weapons' ? crewGear : vehicleUpgrades; const item = catalog.find((entry) => entry.id === id);
    if (!item || state[category].includes(id)) return toast('To wyposażenie jest już odblokowane.');
    if (state.members < item.members) return toast(`Potrzebujesz co najmniej ${item.members} członków ekipy.`);
    if (state.cash < item.cost) return toast(`Brakuje ${(item.cost - state.cash).toLocaleString('pl-PL')} zł.`);
    state.cash -= item.cost; state[category].push(id); save(); render(); toast(`${item.name}: wyposażenie odblokowane`);
  };
  const addMission = () => {
    const t = territory(); const mission = t.mission;
    if (state.completed.includes(t.id)) return toast('Ta misja jest już ukończona. Wybierz inny rejon.');
    state.completed.push(t.id); state.reputation += mission.rep; state.cash += mission.cash; state.heat = Math.min(100, state.heat + mission.heat);
    save(); render(); toast(`${mission.label}: +${mission.rep} reputacji, +${mission.cash} zł`);
  };
  const claim = () => {
    const t = territory();
    if (!state.completed.includes(t.id)) return toast('Najpierw wykonaj misję terytorialną.');
    if (state.claimed.includes(t.id)) return toast('Ten rejon już należy do twojej ekipy.');
    state.claimed.push(t.id); state.members += 1; state.reputation += 12; state.heat = Math.min(100, state.heat + 10); save(); render(); toast(`${t.name}: terytorium przejęte`);
  };
  const reset = () => { state = { ...defaultState, completed: [], claimed: [] }; save(); render(); toast('Postęp gangów został wyzerowany.'); };
  const render = () => {
    const t = territory(); const mission = t.mission;
    const list = territories.map((item) => `<button class="gang-territory ${item.id === state.active ? 'is-active' : ''}" data-territory="${item.id}" style="--gang-color:${item.color}"><span class="gang-territory-dot"></span><span><b>${esc(item.short)}</b><small>${esc(item.owner)}</small></span><strong>${item.influence}%</strong></button>`).join('');
    const map = territories.map((item, index) => `<button class="gang-map-zone zone-${index + 1} ${state.claimed.includes(item.id) ? 'is-owned' : ''}" data-territory="${item.id}" style="--gang-color:${item.color}" title="${esc(item.name)}"><span>${esc(item.short)}</span></button>`).join('');
    document.querySelector('#gang-panel').innerHTML = `<div class="gang-backdrop" data-close-gang></div><section class="gang-window" role="dialog" aria-modal="true" aria-labelledby="gang-title"><header class="gang-header"><div><p class="gang-kicker">CHEŁMEK EXPLORE · SYSTEM EKIP</p><h2 id="gang-title">Lokalne gangi</h2><p class="gang-subtitle">Buduj wpływy, wykonuj zadania i przejmuj rejony miasta.</p><button class="gang-crew-start ${state.crewGathered ? 'is-ready' : ''}" data-gather-crew>${state.crewGathered ? '✓ EKIPA ZEBRANA' : 'ZBIERZ EKIPĘ NA START'}</button></div><button class="gang-close" data-close-gang aria-label="Zamknij">×</button></header><div class="gang-stats"><div><span>REPUTACJA</span><b>${state.reputation}</b></div><div><span>EKIPA</span><b>${state.members}<small>/ 12</small></b></div><div><span>GOTÓWKA</span><b>${state.cash.toLocaleString('pl-PL')} zł</b></div><div><span>ALARM</span><b class="heat-${state.heat > 35 ? 'hot' : 'calm'}">${state.heat}% <small>${heatLabel()}</small></b></div></div><div class="gang-layout"><aside><div class="gang-section-title">REJONY MIASTA <span>${state.claimed.length}/${territories.length}</span></div><div class="gang-territories">${list}</div><button class="gang-reset" data-reset>Resetuj postęp lokalny</button></aside><main><div class="gang-map" aria-label="Mapa wpływów">${map}<div class="gang-map-label">MAPA WPŁYWÓW</div></div><div class="gang-mission mission-${mission.type}"><div><p class="gang-kicker">${esc(mission.label)} · ${esc(t.risk.toUpperCase())}</p><h3>${esc(t.name)}</h3><p class="gang-enemy"><span>RYWAL:</span> ${esc(mission.enemy)}</p><p>${esc(mission.task)}</p></div><div class="gang-mission-actions"><button class="gang-action secondary" data-mission ${state.completed.includes(t.id) ? 'disabled' : ''}>${state.completed.includes(t.id) ? 'MISJA UKOŃCZONA' : 'ROZPOCZNIJ MISJĘ'}</button><button class="gang-action primary" data-claim ${state.claimed.includes(t.id) ? 'disabled' : ''}>${state.claimed.includes(t.id) ? 'TERYTORIUM TWOJE' : 'PRZEJMIJ REJON'}</button></div></div><section class="gang-multiplayer"><div><p class="gang-kicker">MULTIPLAYER · KONFIGURACJA</p><h4>Rywalizacja ekip</h4><p>Przełączniki zapisują preferencje trybu. Do działania online potrzebny jest serwer synchronizujący graczy.</p></div><div class="gang-mode-list"><label><span><b>PvP</b><small>Gracze mogą atakować siebie nawzajem</small></span><input type="checkbox" data-mode="pvpEnabled" ${state.pvpEnabled ? 'checked' : ''}><i></i></label><label><span><b>Wojny gangów</b><small>Rywalizujące ekipy walczą o terytoria</small></span><input type="checkbox" data-mode="gangWarsEnabled" ${state.gangWarsEnabled ? 'checked' : ''}><i></i></label></div><section class="gang-loadout"><div class="gang-loadout-header"><div><p class="gang-kicker">EKIPA · WYPOSAŻENIE</p><h4>Arsenał i garaż</h4><p>Odblokowania są dostępne tylko dla zebranej ekipy i zapisują się lokalnie.</p></div><span class="gang-loadout-count">${state.weapons.length + state.vehicleUpgrades.length}/${crewGear.length + vehicleUpgrades.length}</span></div><div class="gang-loadout-grid">${crewGear.map((item) => { const owned = state.weapons.includes(item.id); const locked = !state.crewGathered || state.members < item.members || state.cash < item.cost; return `<article class="gang-item ${owned ? 'is-owned' : ''}"><div><span class="gang-item-kind">${item.kind}</span><h5>${esc(item.name)}</h5><p>${esc(item.description)}</p><small>${esc(item.bonus)} · ${item.members} czł. · ${item.cost.toLocaleString('pl-PL')} zł</small></div><button class="gang-buy" data-buy-category="weapons" data-buy-id="${item.id}" ${owned || locked ? 'disabled' : ''}>${owned ? 'ODblokowane'.toUpperCase() : !state.crewGathered ? 'ZBIERZ EKIPĘ' : item.cost.toLocaleString('pl-PL') + ' zł'}</button></article>`; }).join('')}${vehicleUpgrades.map((item) => { const owned = state.vehicleUpgrades.includes(item.id); const locked = !state.crewGathered || state.members < item.members || state.cash < item.cost; return `<article class="gang-item vehicle-item ${owned ? 'is-owned' : ''}"><div><span class="gang-item-kind">POJAZD</span><h5>${esc(item.name)}</h5><p>${esc(item.description)}</p><small>${esc(item.bonus)} · ${item.members} czł. · ${item.cost.toLocaleString('pl-PL')} zł</small></div><button class="gang-buy" data-buy-category="vehicleUpgrades" data-buy-id="${item.id}" ${owned || locked ? 'disabled' : ''}>${owned ? 'ODblokowane'.toUpperCase() : !state.crewGathered ? 'ZBIERZ EKIPĘ' : item.cost.toLocaleString('pl-PL') + ' zł'}</button></article>`; }).join('')}</div></section></section></main></div><footer class="gang-footer"><span><kbd>G</kbd> otwórz/zamknij panel</span><span>Postęp zapisuje się na tym urządzeniu</span></footer></section>`;
    document.querySelectorAll('[data-territory]').forEach((button) => button.addEventListener('click', () => { state.active = button.dataset.territory; render(); }));
    document.querySelector('[data-gather-crew]')?.addEventListener('click', gatherCrew);
    document.querySelectorAll('[data-mode]').forEach((input) => input.addEventListener('change', () => toggleMode(input.dataset.mode)));
    document.querySelectorAll('[data-buy-category]').forEach((button) => button.addEventListener('click', () => buyGear(button.dataset.buyCategory, button.dataset.buyId)));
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
