import http from 'node:http';
import crypto from 'node:crypto';

const PORT = Number(process.env.PORT || 8787);
const HOST = process.env.HOST || '0.0.0.0';
const ALLOW_ORIGIN = process.env.ALLOW_ORIGIN || '*';
const ATTACK_COOLDOWN_MS = 12_000;
const WAR_TTL_MS = 90_000;
const territories = [
  { id: 'centrum', name: 'Centrum Chełmka', ownerCrewId: 'neutral', influence: 42 },
  { id: 'bata', name: 'Kolonia Fabryczna Baty', ownerCrewId: 'wolves', influence: 68 },
  { id: 'gor-zow', name: 'Gorzów', ownerCrewId: 'green-sector', influence: 27 },
  { id: 'bobrek', name: 'Bobrek', ownerCrewId: 'purple-line', influence: 53 }
];
const crews = new Map([
  ['neutral', { id: 'neutral', name: 'Wolny rejon', color: '#f59e0b', members: 0 }],
  ['wolves', { id: 'wolves', name: 'Czerwone Wilki', color: '#ef4444', members: 12 }],
  ['green-sector', { id: 'green-sector', name: 'Zielony Sektor', color: '#22c55e', members: 10 }],
  ['purple-line', { id: 'purple-line', name: 'Fioletowa Linia', color: '#8b5cf6', members: 11 }]
]);
const players = new Map();
const wars = new Map();
const events = [];
const subscribers = new Set();
const actionResults = new Map();
const lastAttackByCrew = new Map();
const rateBuckets = new Map();

const now = () => Date.now();
const id = (prefix) => `${prefix}_${crypto.randomUUID()}`;
const json = (res, status, body, extra = {}) => {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'access-control-allow-origin': ALLOW_ORIGIN, 'access-control-allow-headers': 'authorization,content-type,x-client-action-id', 'access-control-allow-methods': 'GET,POST,OPTIONS', ...extra });
  res.end(JSON.stringify(body));
};
const problem = (res, status, title, detail, type = 'https://chelmek.local/problems/request-error') => json(res, status, { type, title, status, detail });
const publicState = () => ({ version: 1, serverTime: new Date().toISOString(), territories, crews: [...crews.values()], wars: [...wars.values()].filter((war) => war.status === 'active') });
const publish = (type, payload) => {
  const event = { cursor: events.length + 1, id: id('evt'), type, at: new Date().toISOString(), payload };
  events.push(event);
  if (events.length > 500) events.shift();
  const frame = `id: ${event.cursor}\nevent: ${type}\ndata: ${JSON.stringify(event)}\n\n`;
  for (const client of subscribers) client.write(frame);
};
const readBody = async (req) => {
  let raw = ''; for await (const chunk of req) { raw += chunk; if (raw.length > 16_384) throw new Error('payload-too-large'); }
  if (!raw) return {}; try { return JSON.parse(raw); } catch { throw new Error('invalid-json'); }
};
const authPlayer = (req, res) => {
  const header = req.headers.authorization || '';
  const requestUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : (requestUrl.searchParams.get('token') || '');
  const player = players.get(token);
  if (!player) { problem(res, 401, 'Unauthorized', 'Use a valid player token returned by POST /api/v1/players.'); return null; }
  player.lastSeenAt = now(); return player;
};
const checkRate = (req, res) => {
  const key = req.socket.remoteAddress || 'unknown'; const current = rateBuckets.get(key) || { start: now(), count: 0 };
  if (now() - current.start > 60_000) { current.start = now(); current.count = 0; }
  current.count += 1; rateBuckets.set(key, current);
  if (current.count > 120) { problem(res, 429, 'Too Many Requests', 'Rate limit exceeded. Retry after 60 seconds.', 'https://chelmek.local/problems/rate-limit'); return false; }
  return true;
};
const parseJsonPath = (pathname) => pathname.split('/').filter(Boolean);
const territoryById = (territoryId) => territories.find((territory) => territory.id === territoryId);
const makeCrew = (player, body) => {
  const name = String(body.crewName || '').trim().slice(0, 32);
  if (!name) throw Object.assign(new Error('crewName is required'), { status: 422 });
  const crew = { id: id('crew'), name, color: /^#[0-9a-f]{6}$/i.test(body.color) ? body.color : '#f59e0b', members: 1, ownerPlayerId: player.id };
  crews.set(crew.id, crew); player.crewId = crew.id; player.role = 'leader'; return crew;
};
const resolveAttack = (player, territory, body) => {
  const attacker = crews.get(player.crewId); if (!attacker) throw Object.assign(new Error('Create or join a crew first.'), { status: 409 });
  const strength = Math.max(1, Math.min(100, Number(body.strength || 1)));
  if (!Number.isFinite(strength)) throw Object.assign(new Error('strength must be a number from 1 to 100'), { status: 422 });
  if (territory.ownerCrewId === attacker.id) throw Object.assign(new Error('Your crew already owns this territory.'), { status: 409 });
  const cooldown = lastAttackByCrew.get(attacker.id) || 0;
  if (now() - cooldown < ATTACK_COOLDOWN_MS) throw Object.assign(new Error('Attack cooldown is active.'), { status: 429 });
  lastAttackByCrew.set(attacker.id, now());
  const war = { id: id('war'), territoryId: territory.id, attackerCrewId: attacker.id, defenderCrewId: territory.ownerCrewId, attackerStrength: strength, defenderStrength: 0, status: 'active', createdAt: new Date().toISOString(), expiresAt: new Date(now() + WAR_TTL_MS).toISOString(), version: 1 };
  wars.set(war.id, war); publish('war.started', { war, territory }); return war;
};
const resolveDefense = (player, war, body) => {
  const defender = crews.get(player.crewId); if (!defender || defender.id !== war.defenderCrewId) throw Object.assign(new Error('Only the defending crew can defend this war.'), { status: 403 });
  const strength = Math.max(1, Math.min(100, Number(body.strength || 1)));
  if (!Number.isFinite(strength)) throw Object.assign(new Error('strength must be a number from 1 to 100'), { status: 422 });
  war.defenderStrength = Math.min(100, war.defenderStrength + strength); war.version += 1;
  if (war.defenderStrength >= war.attackerStrength) { war.status = 'defended'; publish('war.defended', { war }); }
  else publish('war.reinforced', { war });
  return war;
};
const resolveWar = () => {
  for (const war of wars.values()) if (war.status === 'active' && now() >= Date.parse(war.expiresAt)) {
    const territory = territoryById(war.territoryId);
    if (war.attackerStrength > war.defenderStrength) { territory.ownerCrewId = war.attackerCrewId; territory.influence = Math.min(100, 50 + war.attackerStrength - war.defenderStrength); war.status = 'attacker_won'; publish('war.territory_captured', { war, territory }); }
    else { war.status = 'defender_won'; publish('war.expired', { war, territory }); }
    war.version += 1;
  }
};
setInterval(resolveWar, 1000).unref();

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return json(res, 204, {});
  if (!checkRate(req, res)) return;
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`); const path = parseJsonPath(url.pathname);
  try {
    if (req.method === 'GET' && path.join('/') === 'health') return json(res, 200, { ok: true, service: 'chelmek-gang-wars', version: 1 });
    if (req.method === 'GET' && path.join('/') === 'api/v1/gang-wars/state') return json(res, 200, { data: publicState() });
    if (req.method === 'GET' && path.join('/') === 'api/v1/gang-wars/events') {
      const cursor = Number(url.searchParams.get('cursor') || 0); return json(res, 200, { data: events.filter((event) => event.cursor > cursor).slice(-100), nextCursor: events.at(-1)?.cursor || cursor });
    }
    if (req.method === 'GET' && path.join('/') === 'api/v1/gang-wars/events/stream') {
      const player = authPlayer(req, res); if (!player) return;
      res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache', connection: 'keep-alive', 'access-control-allow-origin': ALLOW_ORIGIN });
      res.write(`event: ready\ndata: ${JSON.stringify({ serverTime: new Date().toISOString() })}\n\n`); subscribers.add(res);
      req.on('close', () => subscribers.delete(res)); return;
    }
    if (req.method === 'POST' && path.join('/') === 'api/v1/players') {
      const body = await readBody(req); const player = { id: id('player'), displayName: String(body.displayName || 'Gracz').trim().slice(0, 24) || 'Gracz', crewId: null, role: 'recruit', joinedAt: new Date().toISOString(), lastSeenAt: now() }; players.set(player.id, player); const crew = body.crewName ? makeCrew(player, body) : null; return json(res, 201, { data: { player, token: player.id, crew } });
    }
    const player = authPlayer(req, res); if (!player) return;
    if (req.method === 'POST' && path.length === 6 && path[0] === 'api' && path[1] === 'v1' && path[2] === 'gang-wars' && path[3] === 'crews' && path[5] === 'members') { const crew = crews.get(path[4]); if (!crew) return problem(res, 404, 'Not Found', 'Crew does not exist.'); if (player.crewId && player.crewId !== crew.id) return problem(res, 409, 'Conflict', 'Player already belongs to another crew.'); player.crewId = crew.id; player.role = 'member'; crew.members += 1; publish('crew.member_joined', { crewId: crew.id, playerId: player.id }); return json(res, 200, { data: { player, crew } }); }
    if (req.method === 'POST' && path.length === 5 && path[0] === 'api' && path[1] === 'v1' && path[2] === 'gang-wars' && path[3] === 'crews') { const body = await readBody(req); const crew = makeCrew(player, body); publish('crew.created', { crew }); return json(res, 201, { data: crew }); }
    if (req.method === 'POST' && path.length === 6 && path[0] === 'api' && path[1] === 'v1' && path[2] === 'gang-wars' && path[3] === 'territories' && path[5] === 'attacks') {
      const body = await readBody(req); const key = body.clientActionId || req.headers['x-client-action-id']; if (key && actionResults.has(key)) return json(res, 200, { data: actionResults.get(key), idempotent: true });
      const territory = territoryById(path[4]); if (!territory) return problem(res, 404, 'Not Found', 'Territory does not exist.'); const war = resolveAttack(player, territory, body); if (key) actionResults.set(key, war); return json(res, 201, { data: war });
    }
    if (req.method === 'POST' && path.length === 6 && path[0] === 'api' && path[1] === 'v1' && path[2] === 'gang-wars' && path[3] === 'wars' && path[5] === 'defenses') {
      const body = await readBody(req); const war = wars.get(path[4]); if (!war) return problem(res, 404, 'Not Found', 'War does not exist.'); if (war.status !== 'active') return problem(res, 409, 'Conflict', 'War is no longer active.'); return json(res, 200, { data: resolveDefense(player, war, body) });
    }
    return problem(res, 404, 'Not Found', 'Route does not exist.');
  } catch (error) { const status = error.status || (error.message === 'payload-too-large' ? 413 : error.message === 'invalid-json' ? 400 : 500); return problem(res, status, status === 500 ? 'Internal Server Error' : 'Request Error', error.message); }
});
server.listen(PORT, HOST, () => console.log(`Chełmek gang-wars server listening on http://${HOST}:${PORT}`));
process.on('SIGTERM', () => server.close(() => process.exit(0)));
process.on('SIGINT', () => server.close(() => process.exit(0)));
