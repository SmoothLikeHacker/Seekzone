'use strict';
/* SeekZone Web v9.5 — UI mirrors the Android app screen-for-screen.
   Game logic = the real Kotlin engine via WebEngineBridge (compiled from Android sources). */
const B = window['SeekZone:webengine'].com.seekzone.app.web.WebEngineBridge;

/* ---------- identity ---------- */
let myId = localStorage.getItem('sz_id');
if (!myId) { myId = 'w' + Math.random().toString(36).slice(2, 10); localStorage.setItem('sz_id', myId); }
let myName = localStorage.getItem('sz_name') || ('Runner-' + (100 + Math.floor(Math.random() * 900)));

/* ---------- state ---------- */
const S = {
  screen: 'home', zoneCode: '', isHost: false, state: null,
  mqtt: null, connected: false,
  map: null, sat: false, followMe: true, pickMode: null,
  chatTab: 'GLOBAL', lastAlertIds: {}, endedShown: false, installEvt: null,
  watchId: null, lastLocSent: 0, myPos: null,
  loop: null, uiTimer: null, _lobbySig: '',
  _pl: {}, _pg: {}, _obj: [], _zc: null, _nzc: null, _mp: null,
};
const MODE_NAMES = {
  HIDE_AND_SEEK: 'HIDE & SEEK', FREEZE_TAG: 'FREEZE TAG', ZOMBIE_INFECTION: 'ZOMBIE INFECTION',
  MR_X_HUNT: 'MR. X HUNT', MURDER_MYSTERY: 'MURDER MYSTERY', CAPTURE_THE_FLAG: 'CAPTURE THE FLAG',
  SARDINES: 'SARDINES', ASSASSIN: 'ASSASSIN', BOMB_TAG: 'BOMB TAG',
};
const HUNTER_ROLES = ['SEEKER', 'ZOMBIE', 'PATIENT_ZERO', 'BOMB_CARRIER', 'MURDERER', 'ASSASSIN', 'MR_X'];
const TOPIC = z => 'seekzone/v1/' + z.toUpperCase();
const T_STATE = z => TOPIC(z) + '/state';
const T_INTENT = z => TOPIC(z) + '/intent';
const BROKERS = ['wss://broker.hivemq.com:8884/mqtt', 'wss://broker.emqx.io:8084/mqtt'];

/* ---------- helpers ---------- */
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const me = () => ((S.state && S.state.players) || []).find(p => p.id === myId);
const isHunter = p => !!(p && HUNTER_ROLES.includes(p.role));
const fmtDist = m => { if (m == null || !isFinite(m)) return '—'; const ft = m * 3.28084; return ft >= 5280 ? (ft / 5280).toFixed(2) + ' mi' : Math.round(ft) + ' ft'; };
const fmtClock = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
function distM(lat1, lon1, lat2, lon2) {
  const R = 6371000, toR = d => d * Math.PI / 180;
  const dLat = toR(lat2 - lat1), dLon = toR(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toR(lat1)) * Math.cos(toR(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}
function sendIntent(obj) {
  const intent = Object.assign({
    intentId: Math.random().toString(36).slice(2, 12),
    playerId: myId, playerName: myName, avatarColor: 4278248821, tagPin: '1234',
    bearing: 0, targetId: null, pinEntered: null, itemType: null, roleChoice: null,
    boolFlag: false, text: '', timestamp: Date.now(),
  }, obj);
  if (S.isHost) hostApply(intent);
  else if (S.mqtt) S.mqtt.publish(T_INTENT(S.zoneCode), JSON.stringify(intent));
}
function hostApply(intent) {
  try { S.state = JSON.parse(B.applyIntentJson(S.zoneCode, JSON.stringify(intent))); publish(); render(); }
  catch (e) { banner('Engine error: ' + e.message); }
}
function publish() { if (S.isHost && S.mqtt) S.mqtt.publish(TOPIC(S.zoneCode) + '/state', JSON.stringify(S.state)); }
function banner(msg) {
  let el = $('banner');
  if (!el) { el = document.createElement('div'); el.id = 'banner'; document.body.appendChild(el); }
  el.textContent = msg; el.classList.remove('hidden');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.add('hidden'), 5000);
}

/* ---------- network ---------- */
function connectMqtt(done) {
  if (typeof mqtt === 'undefined') { banner('MQTT library failed to load.'); return; }
  const tryOne = i => {
    if (i >= BROKERS.length) { banner('All online relays unreachable — check connection.'); return; }
    let cli;
    try { cli = mqtt.connect(BROKERS[i], { clientId: 'szw-' + myId + '-' + Math.random().toString(16).slice(2, 6), clean: true, reconnectPeriod: 2500, connectTimeout: 6000 }); }
    catch (e) { banner('Relay error: ' + e.message); return; }
    const t = setTimeout(() => { try { cli.end(true); } catch (e) { } tryOne(i + 1); }, 7000);
    cli.on('connect', () => { clearTimeout(t); S.mqtt = cli; S.connected = true; setupSubs(); if (done) done(); render(); });
    cli.on('error', () => { });
  };
  tryOne(0);
}
function setupSubs() {
  S.mqtt.subscribe(T_STATE(S.zoneCode));
  if (S.isHost) S.mqtt.subscribe(T_INTENT(S.zoneCode));
  S.mqtt.on('message', (topic, payload) => {
    let data; try { data = JSON.parse(payload.toString()); } catch (e) { return; }
    if (topic.endsWith('/state')) { if (!S.isHost) { S.state = data; render(); } }
    else if (topic.endsWith('/intent') && S.isHost) hostApply(data);
  });
}

/* ---------- loops & gps ---------- */
function startLoops() {
  clearInterval(S.loop); clearInterval(S.uiTimer);
  S.loop = setInterval(() => {
    if (!S.isHost || !S.state) return;
    try { S.state = JSON.parse(B.botTickJson(S.zoneCode)); } catch (e) { return; }
    publish(); render();
  }, 500);
  S.uiTimer = setInterval(() => { if (S.screen === 'game') updateTimers(); }, 250);
}
function startGps() {
  if (!navigator.geolocation || S.watchId != null) return;
  S.watchId = navigator.geolocation.watchPosition(pos => {
    S.myPos = { lat: pos.coords.latitude, lon: pos.coords.longitude };
    const now = Date.now();
    if (now - S.lastLocSent > 1000) { S.lastLocSent = now; sendIntent({ type: 'LOCATION', lat: S.myPos.lat, lon: S.myPos.lon }); }
    if (S.followMe && S.map && (S.screen === 'game')) S.map.setView([S.myPos.lat, S.myPos.lon], S.map.getZoom(), { animate: true });
  }, () => { }, { enableHighAccuracy: true, maximumAge: 1000, timeout: 8000 });
}

/* ---------- map ---------- */
function ensureMap() {
  if (S.map || typeof L === 'undefined') return;
  const c = (S.myPos) ? [S.myPos.lat, S.myPos.lon] : [35.1211, -80.6057];
  S.map = L.map('map', { zoomControl: false }).setView(c, 16);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(S.map);
  S.map.on('click', e => {
    if (!S.pickMode) return;
    const p = S.pickMode; S.pickMode = null;
    if (p === 'AIRDROP') sendIntent({ type: 'ADMIN_SPAWN_AIRDROP', lat: e.latlng.lat, lon: e.latlng.lng, text: '100', pinEntered: '0907' });
    else if (p === 'NUKE') sendIntent({ type: 'ADMIN_SPAWN_NUKE', lat: e.latlng.lat, lon: e.latlng.lng, pinEntered: '0907' });
  });
}
function renderMap() {
  if (!S.state) return;
  ensureMap(); if (!S.map) return;
  $('map').classList.add('on');
  $('map').classList.toggle('night', !S.sat);
  const z = { lat: S.state.currentZoneLat, lon: S.state.currentZoneLon, radius: S.state.currentZoneRadiusMeters, nextLat: S.state.nextZoneLat, nextLon: S.state.nextZoneLon, nextRadius: S.state.nextZoneRadiusMeters };
  if (!S._zc) S._zc = L.circle([z.lat, z.lon], { radius: z.radius, color: '#ffa000', weight: 2, fill: false, dashArray: '6 6' }).addTo(S.map);
  else { S._zc.setLatLng([z.lat, z.lon]); S._zc.setRadius(z.radius); }
  if (!S._nzc) S._nzc = L.circle([z.nextLat, z.nextLon], { radius: z.nextRadius, color: '#ff3b30', weight: 2, fill: false }).addTo(S.map);
  else { S._nzc.setLatLng([z.nextLat, z.nextLon]); S._nzc.setRadius(z.nextRadius); S._nzc.setStyle({ opacity: z.nextRadius < z.radius ? 1 : 0 }); }
  const seen = {};
  (S.state.players || []).forEach(p => {
    seen[p.id] = true;
    const col = !p.isAlive ? '#64748b' : isHunter(p) ? '#ff3b30' : '#00e66b';
    if (!S._pl[p.id]) S._pl[p.id] = L.circleMarker([p.lat, p.lon], { radius: p.id === myId ? 9 : 7, color: p.id === myId ? '#ffffff' : col, weight: 2, fillColor: col, fillOpacity: 0.95 }).addTo(S.map);
    else { S._pl[p.id].setLatLng([p.lat, p.lon]); S._pl[p.id].setStyle({ fillColor: col, color: p.id === myId ? '#ffffff' : col, opacity: p.isAlive ? 1 : 0.5 }); }
    if (p.lastPingUpdatedAt > 0 && p.isAlive) {
      if (!S._pg[p.id]) S._pg[p.id] = L.circle([p.lastPingLat, p.lastPingLon], { radius: p.pingCircleRadiusMeters, color: isHunter(p) ? '#ff3b30' : '#00e66b', weight: 1.5, fill: true, fillOpacity: 0.08, dashArray: '4 6' }).addTo(S.map);
      else { S._pg[p.id].setLatLng([p.lastPingLat, p.lastPingLon]); S._pg[p.id].setRadius(p.pingCircleRadiusMeters); }
    } else if (S._pg[p.id]) { S.map.removeLayer(S._pg[p.id]); delete S._pg[p.id]; }
  });
  Object.keys(S._pl).forEach(id => { if (!seen[id]) { S.map.removeLayer(S._pl[id]); delete S._pl[id]; } });
  S._obj.forEach(l => S.map.removeLayer(l)); S._obj = [];
  (S.state.deployedObjects || []).forEach(o => {
    if (o.type === 'NUKE') S._obj.push(L.circle([o.lat, o.lon], { radius: o.radiusMeters, color: '#ff3b30', weight: 2, fill: true, fillOpacity: 0.25 }).addTo(S.map));
    else if (o.type === 'PROXIMITY_ALARM') S._obj.push(L.circle([o.lat, o.lon], { radius: o.radiusMeters, color: '#ffa000', weight: 1.5, fill: true, fillOpacity: 0.12 }).addTo(S.map));
    else if (o.type === 'SMOKE_BOMB') S._obj.push(L.circle([o.lat, o.lon], { radius: o.radiusMeters, color: '#94a3b8', weight: 1, fill: true, fillOpacity: 0.3 }).addTo(S.map));
    else S._obj.push(L.marker([o.lat, o.lon], { icon: L.divIcon({ className: '', html: '<div style="width:14px;height:14px;border-radius:50%;background:#00e66b;border:2px solid #fff"></div>', iconSize: [14, 14] }) }).addTo(S.map));
  });
  (S.state.airdrops || []).forEach(a => {
    S._obj.push(L.marker([a.lat, a.lon], { icon: L.divIcon({ className: '', html: '<div style="font-size:22px;text-shadow:0 0 8px #00e66b">📦</div>', iconSize: [22, 22] }) }).addTo(S.map));
  });
  const mp = S.state.meetingPoint;
  if (mp && !S._mp) S._mp = L.marker([mp.lat, mp.lon], { icon: L.divIcon({ className: '', html: '<div style="font-size:22px">🚩</div>', iconSize: [22, 22] }) }).addTo(S.map);
  else if (mp && S._mp) S._mp.setLatLng([mp.lat, mp.lon]);
}

/* ---------- screens ---------- */
const LOGO_SVG = '<svg viewBox="0 0 108 108"><circle cx="54" cy="54" r="27" fill="none" stroke="#FFA000" stroke-width="3"/><path d="M54 37 A17 17 0 0 1 71 54" fill="none" stroke="#00E66B" stroke-width="4" stroke-linecap="round"/><path d="M54 25 L54 31 M54 77 L54 83 M25 54 L31 54 M77 54 L83 54" stroke="#00E66B" stroke-width="2.5" stroke-linecap="round"/><circle cx="75" cy="75" r="4" fill="#00E66B"/><circle cx="54" cy="54" r="10" fill="none" stroke="#fff" stroke-width="2"/><circle cx="54" cy="54" r="6" fill="#FF3B30"/></svg>';
const ICO = {
  back: '<svg viewBox="0 0 24 24" fill="#f2f2f2"><path d="M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20z"/></svg>',
  person: '<svg viewBox="0 0 24 24"><path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-4 0-8 2-8 5v3h16v-3c0-3-4-5-8-5z"/></svg>',
  hash: '<svg viewBox="0 0 24 24"><path d="M4 4h7v7H4zm9 0h7v7h-7zM4 13h7v7H4zm9 0h7v7h-7z"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="#8a8a8a"><path d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11z"/></svg>',
  qr: '<svg viewBox="0 0 24 24" fill="#8a8a8a"><path d="M3 11h8V3H3zm2-6h4v4H5zM3 21h8v-8H3zm2-6h4v4H5zm12-10v8h-4V5zm2 0h4V3h-4zm-2 10h2v2h-2zm4 0h2v-2h-2zm-4 4h2v2h-2zm4 0h2v-2h-2z"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="#ff3b30"><path d="M18 16a3 3 0 0 0-2.2 1L8.9 13.7a3 3 0 0 0 0-3.4L15.8 7A3 3 0 1 0 15 5.5L8.1 8.8a3 3 0 1 0 0 6.4L15 18.5A3 3 0 1 0 18 16z"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="#f2f2f2"><path d="M19.4 13a7.6 7.6 0 0 0 0-2l2-1.6-2-3.4-2.4 1a7.5 7.5 0 0 0-1.7-1L15 3h-4l-.3 2.6a7.5 7.5 0 0 0-1.7 1l-2.4-1-2 3.4 2 1.6a7.6 7.6 0 0 0 0 2l-2 1.6 2 3.4 2.4-1c.5.4 1.1.8 1.7 1L11 21h4l.3-2.6c.6-.2 1.2-.6 1.7-1l2.4 1 2-3.4z"/></svg>',
  recenter: '<svg viewBox="0 0 24 24" fill="#f2f2f2"><path d="M12 8a4 4 0 1 0 4 4 4 4 0 0 0-4-4zm8.9 4a7 7 0 0 1-1.2 3.9l1.8 1.8-1.4 1.4-1.8-1.8A7 7 0 1 1 12 19a7 7 0 1 1 8.9-7z"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="#f2f2f2"><path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 18a2 2 0 1 0 2 2 2 2 0 0 0-2-2zm10 0a2 2 0 1 0 2 2 2 2 0 0 0-2-2zM7.2 14h9.4l2.7-6H6.4l-.6-2H3v2h2z"/></svg>',
  exit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="#ffa000"><path d="M12 2l8 4v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10V6z"/></svg>',
  eyeoff: '<svg viewBox="0 0 24 24" width="46" height="46" fill="#ff3b30"><path d="M12 6a9 9 0 0 0-7.7 4.4L2.6 8.7A11 11 0 0 1 12 4a11 11 0 0 1 9.4 4.7l-1.7 1.7A9 9 0 0 0 12 6zm0 12a9 9 0 0 0 7.7-4.4l1.7 1.7A11 11 0 0 1 12 20 11 11 0 0 1 2.6 15.3l1.7-1.7A9 9 0 0 0 12 18z"/><path d="M2 4l18 16" stroke="#ff3b30" stroke-width="2"/></svg>',
  wifi: '<svg viewBox="0 0 24 24" width="18" height="18" fill="#00e66b"><path d="M12 18a1.5 1.5 0 1 0 1.5 1.5A1.5 1.5 0 0 0 12 18zm-3.5-3a5 5 0 0 1 7 0l1.4-1.4a7 7 0 0 0-9.8 0zM12 10a9 9 0 0 0-6.3 2.6L7.1 14a7 7 0 0 1 9.8 0l1.4-1.4A9 9 0 0 0 12 10z"/></svg>',
  star: '<svg viewBox="0 0 24 24" width="14" height="14" fill="#ff3b30"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8-6.1-3.5-6.1 3.5 1.4-6.8L2.2 9.1l6.9-.8z"/></svg>',
  bot: '<svg viewBox="0 0 24 24" width="14" height="14" fill="#00e66b"><path d="M12 2a2 2 0 0 1 2 2v1h3a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3h3V4a2 2 0 0 1 2-2zM9 11a1.5 1.5 0 1 0 1.5 1.5A1.5 1.5 0 0 0 9 11zm6 0a1.5 1.5 0 1 0 1.5 1.5A1.5 1.5 0 0 0 15 11z"/></svg>',
  people: '<svg viewBox="0 0 24 24" width="15" height="15" fill="#00e66b"><path d="M16 11a3 3 0 1 0-3-3 3 3 0 0 0 3 3zm-8 0a3 3 0 1 0-3-3 3 3 0 0 0 3 3zm0 2c-2.3 0-7 1.2-7 3.5V19h14v-2.5C15 14.2 10.3 13 8 13zm8 0c-.3 0-.6 0-1 .1a4.2 4.2 0 0 1 3 3.4V19h6v-2.5c0-2.3-4.7-3.5-8-3.5z"/></svg>',
  tag: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/></svg>',
  eye: '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M12 5a9 9 0 1 0 9 9 9 9 0 0 0-9-9zm0 14a5 5 0 1 1 5-5 5 5 0 0 1-5 5zm0-8a3 3 0 1 0 3 3 3 3 0 0 0-3-3z"/></svg>',
  shrink: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6"/></svg>',
  send: '<svg viewBox="0 0 24 24" width="18" height="18" fill="#fff"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg>',
};

function show(screen) {
  S.screen = screen;
  $('app').innerHTML = screen === 'home' ? homeHTML() : screen === 'lobby' ? lobbyHTML() : screen === 'game' ? gameHTML() : '';
  $('map').classList.toggle('on', screen === 'game');
  bindScreen();
  render();
}
function homeHTML() {
  return `<div class="screen">
    <div class="home-emblem">${LOGO_SVG}</div>
    <div class="brand">
      <div class="logo">${LOGO_SVG}</div>
      <h1>SEEKZONE</h1>
      <div class="sub">GPS ZONE HIDE AND SEEK</div>
      <div class="ver">v9.5 WEB EDITION</div>
    </div>
    <div class="field"><label>YOUR NAME</label><div class="box">${ICO.person}<input id="nameIn" value="${esc(myName)}" maxlength="16"></div></div>
    <div class="field"><label>ZONE ID</label><div class="box">${ICO.hash}<input id="zoneIn" placeholder="Custom or random" maxlength="8">${ICO.share.replace('fill="#ff3b30"', 'fill="#8a8a8a"')}</div></div>
    <button class="btn green-solid" id="btnJoin">JOIN ZONE<span class="sub2">PLAYER</span></button>
    <button class="btn red-out" id="btnCreate">CREATE ZONE<span class="sub2">HOST</span></button>
    <div class="pro-chip">🔒 ALL PRO UNLOCKED • <span id="homeNet">OFFLINE</span></div>
  </div>`;
}
function lobbyHTML() {
  const st = S.state || { players: [], config: {} };
  const seekers = st.players.filter(p => isHunter(p)), hiders = st.players.filter(p => !isHunter(p));
  const m = me();
  const mySide = m ? (isHunter(m) ? 'S' : 'H') : null;
  const col = (list, side) => `
    <div class="col">
      ${list.map(p => `<div class="prow ${side === 'H' ? 'green' : ''}">
        <div class="ic">${p.isBot ? ICO.bot : p.isHost ? ICO.star : ''}</div>
        <div class="nm">${esc(p.name)}</div>
        <div class="pin">${p.role === 'SEEKER' ? '1' : p.role === 'HIDER' ? '2' : '·'}</div>
        ${S.isHost && !p.isBot && p.id !== myId ? `<div class="x" data-kick="${esc(p.id)}">✕</div>` : ''}
      </div>`).join('')}
      ${S.isHost ? `<div class="addbot ${side === 'H' ? 'green' : 'red'}" data-addbot="${side === 'H' ? 'HIDER' : 'SEEKER'}">+ ADD BOT</div>` : '<div style="height:32px"></div>'}
      ${S.isHost ? '' : (mySide === (side === 'H' ? 'H' : 'S')
        ? `<button class="btn ${side === 'H' ? 'green-out' : 'red-solid'} small" style="width:100%">${mySide === 'S' ? 'JOINED' : 'JOINED'}</button>`
        : `<button class="btn ${side === 'H' ? 'green-out' : 'gray-out'} small" style="width:100%" data-join="${side === 'H' ? 'HIDER' : 'SEEKER'}">JOIN</button>`)}
    </div>`;
  return `<div class="screen">
    <div class="top-row">
      <button class="icon-sq" id="btnBack">${ICO.back}</button>
      <div style="flex:1;min-width:0">
        <div class="zone-line"><span class="lbl">ZONE</span><span class="code">${esc(S.zoneCode)}</span>
          <span class="icon-sq" style="width:34px;height:34px" id="btnCopyCode">${ICO.copy}</span>
          <span class="chip-online ${S.connected ? 'on' : ''}" id="netChip">${S.connected ? 'ONLINE' : 'CONNECTING'}</span></div>
        <div class="mode-line">GAME MODE: ${esc(MODE_NAMES[st.config.mode] || (st.config.mode || 'HIDE AND SEEK').replace(/_/g, ' '))}</div>
      </div>
      <button class="icon-sq" id="btnQR">${ICO.qr}</button>
      <button class="icon-sq" id="btnSetupTop">${ICO.gear}</button>
    </div>
    <div class="scorecard">
      <div class="side"><div class="bar" style="background:#ff3b30"></div><div><div class="n" style="color:#ff3b30">${seekers.length}</div><div class="lbl">SEEKERS</div></div></div>
      <div class="muted" style="letter-spacing:2px;font-size:11px">VS</div>
      <div class="side"><div style="text-align:right"><div class="n" style="color:#00e66b">${hiders.length}</div><div class="lbl">HIDERS</div></div><div class="bar" style="background:#00e66b"></div></div>
    </div>
    <div class="row">
      <button class="btn gray-out small" id="btnRandomTeams">⚔ RANDOM TEAMS</button>
      ${S.isHost ? `<button class="btn ${st.config.teamsLocked ? 'green-out' : 'gray-out'} small" id="btnTeamsLock">🔒 ${st.config.teamsLocked ? 'OPEN TEAMS' : 'LOCK TEAMS'}</button>` : ''}
    </div>
    <div class="cols">${col(seekers, 'S')}${col(hiders, 'H')}</div>
    <button class="btn red-out howto" id="btnHowTo">? HOW TO PLAY</button>
    <div class="spec-row"><div class="ic" style="width:34px;height:34px">${ICO.people}</div>
      <div class="t"><b>Spectator Mode</b><span>Watch live without joining a team</span></div>
      <div class="switch ${m && m.isSpectator ? 'on' : ''}" id="swSpec"><div class="knob"></div></div></div>
    <div class="protip"><div class="wi">${ICO.wifi}</div><div><div class="t">PRO TIP</div>
      <div class="m">${S.connected ? 'Online relay connected (' + esc(S.zoneCode) + ') • Tap the gear above to customize Auto-Tag, Coins/min & Map!' : 'Connecting to online relay…'}</div></div></div>
    ${S.isHost ? '<button class="btn green-solid" id="btnStart">START GAME</button>' : (S.state ? '' : '<div class="card" style="text-align:center;color:var(--muted)">WAITING FOR HOST…</div>')}
  </div>`;
}
function gameHTML() {
  return `<div id="hud">
    <div class="hud-top">
      <div class="hud-card">
        <div><div class="k">TIME</div><div class="v" id="hudTime">--:--</div></div>
        <div class="div"></div>
        <div style="text-align:right"><div class="k">ZONE</div><div class="v red" id="hudZone">—</div></div>
      </div>
      <div class="hud-pills">
        <div class="pill" id="hudShrink" style="display:none">${ICO.shrink}<span id="hudShrinkT"></span></div>
        <div class="pill gray" id="hudPing" style="display:none">${ICO.eye}<span id="hudPingT"></span></div>
      </div>
    </div>
    <div class="hud-side">
      <button class="icon-sq" id="btnSettings">${ICO.gear}</button>
      <button class="icon-sq" id="btnRecenter">${ICO.recenter}</button>
    </div>
    <div class="hud-bottom">
      <div class="hud-mid">
        <button class="icon-sq" id="btnChat">${ICO.chat}</button>
        <div class="count-chip" id="countChip">${ICO.people}<span id="countN">0</span></div>
      </div>
      <div style="display:flex;gap:8px;margin-bottom:8px" id="actionRow"></div>
      <div class="hud-bar">
        <div class="rbar" id="roleBar" style="background:#ff3b30"></div>
        <div><div class="role" id="hudRole">—</div><div class="st" id="hudStatus" style="color:#ff3b30"></div></div>
        <div class="sp"></div>
        <button class="act-btn" id="btnShop" style="display:none">${ICO.cart}<span id="shopCount" class="mono">0</span></button>
        <button class="act-btn" id="btnAdmin" style="display:none;border-color:#ffa000;color:#ffa000">${ICO.shield}</button>
        <button class="act-btn" id="btnLeave">${ICO.exit}</button>
      </div>
    </div>
  </div>
  <div id="toastWrap" class="toast-wrap"></div>
  <div id="hideOverlay" class="overlay hidden"></div>
  <div id="summary" class="overlay hidden"></div>
  <div id="sheetHost"></div>`;
}

/* ---------- bind ---------- */
function bindScreen() {
  if (S.screen === 'home') {
    $('homeNet').textContent = S.connected ? 'ONLINE' : 'OFFLINE';
    $('btnCreate').onclick = () => {
      myName = ($('nameIn').value.trim() || myName).slice(0, 16); localStorage.setItem('sz_name', myName);
      S.zoneCode = ($('zoneIn').value.trim() || String(1000 + Math.floor(Math.random() * 9000))).toUpperCase().slice(0, 8);
      S.isHost = true; S.endedShown = false; S._lobbySig = '';
      try { S.state = JSON.parse(B.createRoom(S.zoneCode, myId, myName, null)); } catch (e) { banner('Engine error: ' + e.message); return; }
      connectMqtt(() => { startLoops(); show('lobby'); });
      startGps();
    };
    $('btnJoin').onclick = () => {
      myName = ($('nameIn').value.trim() || myName).slice(0, 16); localStorage.setItem('sz_name', myName);
      const z = $('zoneIn').value.trim();
      if (!z) { banner('Enter a zone code to join.'); return; }
      S.zoneCode = z.toUpperCase(); S.isHost = false; S.endedShown = false; S._lobbySig = '';
      connectMqtt(() => {
        sendIntent({ type: 'JOIN', lat: S.myPos ? S.myPos.lat : 0, lon: S.myPos ? S.myPos.lon : 0 });
        show('lobby');
        setTimeout(() => { if (!S.state) banner('No answer from host — is the zone code right and the host online?'); }, 4000);
      });
      startGps();
    };
    return;
  }
  if (S.screen === 'lobby') {
    $('btnBack').onclick = exitToHome;
    $('btnCopyCode').onclick = () => { try { navigator.clipboard.writeText(S.zoneCode); banner('Zone code copied!'); } catch (e) { } };
    $('btnQR').onclick = () => banner('QR join: share the zone code — QR scanning arrives in a later web update.');
    $('btnSetupTop').onclick = openSetup;
    $('btnRandomTeams').onclick = () => sendIntent({ type: 'SET_ROLE', roleChoice: 'RANDOM' });
    const btl = $('btnTeamsLock'); if (btl) btl.onclick = () => hostCfg(Object.assign({}, S.state.config, { teamsLocked: !S.state.config.teamsLocked }));
    document.querySelectorAll('[data-addbot]').forEach(el => el.onclick = () => { if (!S.isHost) return; S.state = JSON.parse(B.addBotJson(S.zoneCode, el.dataset.addbot)); publish(); render(); });
    document.querySelectorAll('[data-join]').forEach(el => el.onclick = () => sendIntent({ type: 'SET_ROLE', roleChoice: el.dataset.join }));
    document.querySelectorAll('[data-kick]').forEach(el => el.onclick = () => sendIntent({ type: 'LEAVE', targetId: el.dataset.kick }));
    $('swSpec').onclick = () => sendIntent({ type: 'SET_SPECTATOR', boolFlag: !(me() && me().isSpectator) });
    $('btnHowTo').onclick = () => openSheet(`<div class="grip"></div><h3 class="h-title">HOW TO PLAY</h3>
      <div class="card"><div class="muted" style="font-size:12px;line-height:1.7">
      1. Hiders get a prepare timer to run & hide.<br>2. Seekers start hunting when the hunt begins.<br>
      3. Get within tag range and hit TAG (pin modes ask for the player's pin).<br>
      4. The red zone shrinks over time — stay inside it.<br>5. Spend coins in the shop on items.<br>6. Last team standing wins.</div></div>
      <button class="btn gray-out" onclick="closeSheet()">CLOSE</button>`);
    const bst = $('btnStart'); if (bst) bst.onclick = () => { S.state = JSON.parse(B.startMatchJson(S.zoneCode)); publish(); show('game'); };
    return;
  }
  if (S.screen === 'game') {
    $('btnSettings').onclick = openQuickSettings;
    $('btnRecenter').onclick = () => { S.followMe = true; if (S.myPos && S.map) S.map.setView([S.myPos.lat, S.myPos.lon], Math.max(16, S.map.getZoom())); };
    $('btnChat').onclick = openChat;
    $('btnShop').onclick = openShop;
    $('btnAdmin').onclick = openAdmin;
    $('btnLeave').onclick = exitToHome;
    return;
  }
}
function hostCfg(cfg) { S.state = JSON.parse(B.setConfigJson(S.zoneCode, JSON.stringify(cfg))); publish(); render(); }
function exitToHome() {
  clearInterval(S.loop); clearInterval(S.uiTimer);
  try { S.mqtt && S.mqtt.end(true); } catch (e) { }
  try { if (S.isHost) B.removeRoom(S.zoneCode); } catch (e) { }
  S.state = null; S.mqtt = null; S.connected = false;
  if (S.map) { S.map.remove(); S.map = null; }
  S._pl = {}; S._pg = {}; S._obj = []; S._zc = S._nzc = S._mp = null;
  show('home');
}

/* ---------- render ---------- */
function render() {
  if (S.screen === 'home') { const n = $('homeNet'); if (n) n.textContent = S.connected ? 'ONLINE' : 'OFFLINE'; return; }
  if (!S.state) return;
  if (S.screen === 'lobby') {
    const sig = JSON.stringify((S.state.players || []).map(p => [p.id, p.name, p.role, p.isAlive, p.isBot]))
      + '|' + (S.state.config ? S.state.config.teamsLocked + '/' + S.state.config.mode : '')
      + '|' + S.connected + '|' + S.isHost;
    if (sig !== S._lobbySig) {
      S._lobbySig = sig;
      $('app').innerHTML = lobbyHTML();
      bindScreen();
    }
    return;
  }
  if (S.screen === 'game') updateGame();
}
function updateGame() {
  const st = S.state; if (!st) return;
  renderMap();
  const m = me();
  $('countN').textContent = (st.players || []).filter(p => !p.isSpectator).length;
  $('btnShop').style.display = (st.config.itemsEconomyEnabled && m && (isHunter(m) || st.config.hiderShopEnabled)) ? 'flex' : 'none';
  $('btnAdmin').style.display = S.isHost ? 'flex' : 'none';
  if (m) {
    $('hudRole').textContent = m.role.replace(/_/g, ' ');
    $('hudRole').style.color = isHunter(m) ? '#ff3b30' : '#00e66b';
    $('roleBar').style.background = isHunter(m) ? '#ff3b30' : '#00e66b';
    $('hudStatus').textContent = !m.isAlive ? 'CAUGHT' : m.isFrozen ? 'FROZEN' : m.isSpectator ? 'SPECTATOR' : 'ACTIVE';
    $('hudStatus').style.color = m.isAlive ? '#00e66b' : '#ff3b30';
    $('shopCount').textContent = m.credits;
  }
  const row = $('actionRow');
  const hunter = m && isHunter(m);
  if (hunter && m.isAlive && !m.isSpectator) {
    const prey = (st.players || []).filter(p => p.isAlive && !p.isSpectator && !isHunter(p));
    let nearest = null, nd = 1e9;
    prey.forEach(p => { const d = distM(m.lat, m.lon, p.lat, p.lon); if (d < nd) { nd = d; nearest = p; } });
    const inRange = nearest && nd <= (st.config.tagRadiusMeters || 20.1);
    if (!row.childElementCount) row.innerHTML = `<button class="act-btn" id="btnTag" style="flex:1;justify-content:center">${ICO.tag} TAG</button>`;
    $('btnTag').className = 'act-btn' + (inRange ? ' in' : '');
    $('btnTag').style.flex = '1'; $('btnTag').style.justifyContent = 'center';
    $('btnTag').onclick = () => {
      if (!nearest) return;
      let pin = null;
      if ((st.config.taggingMethod || 'DISTANCE') === 'PIN') { pin = prompt('Enter ' + nearest.name + "'s tag pin:"); if (pin == null) return; }
      sendIntent({ type: 'TAG', targetId: nearest.id, pinEntered: pin });
    };
  } else if (row.childElementCount) row.innerHTML = '';
  const wrap = $('toastWrap');
  (st.alerts || []).slice(-3).forEach(a => {
    if (!S.lastAlertIds[a.id]) {
      S.lastAlertIds[a.id] = 1;
      const el = document.createElement('div');
      el.className = 'toast' + (a.isUrgent ? ' urgent' : '');
      el.innerHTML = `<div class="t">${esc(a.title)}</div><div class="m">${esc(a.message)}</div>`;
      wrap.appendChild(el);
      setTimeout(() => el.remove(), 6000);
    }
  });
  const ov = $('hideOverlay');
  if (st.phase === 'HIDING' && m && !isHunter(m)) {
    ov.classList.remove('hidden');
    ov.innerHTML = `<div class="eye">${ICO.eyeoff}</div>
      <div class="ph">HIDING PHASE</div><div class="big" id="hideCount">--</div>
      <div class="note">The map unlocks and the hunt begins when the timer ends.</div>
      <div class="chips"><div class="c">${ICO.people} ${(st.players || []).length} PLAYERS</div>
      <div class="c">${ICO.tag} TAG DISTANCE: ${fmtDist(st.config.tagRadiusMeters || 20.1)}</div></div>`;
  } else ov.classList.add('hidden');
  if (st.phase === 'ENDED' && !S.endedShown) { S.endedShown = true; renderSummary(); }
  updateTimers();
}
function updateTimers() {
  const st = S.state; if (!st || S.screen !== 'game') return;
  const now = Date.now();
  $('hudTime').textContent = st.config.noTimeLimit ? '∞' : fmtClock((st.matchEndsAt || 0) - now);
  $('hudZone').textContent = fmtDist(st.currentZoneRadiusMeters);
  const sh = $('hudShrink');
  if (st.nextShrinkAt > now && st.nextZoneRadiusMeters < st.currentZoneRadiusMeters) {
    sh.style.display = ''; $('hudShrinkT').textContent = ' SHRINK IN ' + fmtClock(st.nextShrinkAt - now) + ' → ' + fmtDist(st.nextZoneRadiusMeters);
  } else sh.style.display = 'none';
  const pg = $('hudPing');
  if (st.config.pingsEnabled && st.nextPingAt > now) { pg.style.display = ''; $('hudPingT').textContent = ' PING IN ' + fmtClock(st.nextPingAt - now); }
  else pg.style.display = 'none';
  const hc = $('hideCount');
  if (hc && st.phase === 'HIDING') hc.textContent = String(Math.max(0, Math.ceil(((st.hidingEndsAt || 0) - now) / 1000)));
}
function renderSummary() {
  const ov = $('summary'); if (!ov) return;
  ov.classList.remove('hidden');
  let rec = null; try { rec = JSON.parse(B.recordJson(S.zoneCode)); } catch (e) { }
  const players = ((rec && rec.players) || S.state.players || []).slice().sort((a, b) => (b.score || 0) - (a.score || 0));
  const catches = ((rec && rec.events) || []).filter(e => ['TAG', 'OUT_OF_ZONE', 'NUKE'].includes(e.kind));
  ov.innerHTML = `<div style="width:100%;max-width:430px;max-height:88vh;overflow-y:auto;text-align:left">
    <div style="text-align:center">
      <div class="muted" style="letter-spacing:2px;font-size:10px">ZONE ${esc(S.zoneCode)} • MATCH COMPLETE</div>
      <div style="font-size:26px;font-weight:800;color:#ffa000;margin:10px 0">${esc(S.state.winnerTitle || 'MATCH OVER')}</div>
      <div class="muted" style="font-size:12px">${esc(S.state.winnerSubtitle || '')}</div>
    </div>
    <div class="card"><div class="h-title green" style="font-size:11px">FINAL STANDINGS</div>
      ${players.map((p, i) => `<div class="stat-row"><span>${i + 1}. ${esc(p.name)}${p.isBot ? ' 🤖' : ''}</span><span class="mono">${p.score} pts • ${p.isAlive ? 'ACTIVE' : 'CAUGHT'}</span></div>`).join('')}
    </div>
    ${catches.length ? `<div class="card"><div class="h-title amber" style="font-size:11px">CATCH ORDER</div>${catches.map(e => `<div class="stat-row"><span>${esc(e.actorName)} → ${esc(e.targetName || '')}</span><span class="muted" style="font-size:10px">${esc(e.description)}</span></div>`).join('')}</div>` : ''}
    ${S.isHost ? '<button class="btn green-solid" id="btnAgain">PLAY AGAIN</button>' : ''}
    <button class="btn gray-out" id="btnExit2">EXIT TO HOME</button></div>`;
  const ba = $('btnAgain'); if (ba) ba.onclick = () => { S.state = JSON.parse(B.toLobby(S.zoneCode)); S.endedShown = false; S._lobbySig = ''; publish(); ov.classList.add('hidden'); show('lobby'); };
  $('btnExit2').onclick = exitToHome;
}

/* ---------- sheets ---------- */
function openSheet(html, cls) {
  const host = $('sheetHost'); if (!host) return;
  host.innerHTML = `<div class="sheet ${cls || ''}" id="sheetBg"><div class="panel">${html}</div></div>`;
  $('sheetBg').onclick = e => { if (e.target.id === 'sheetBg') closeSheet(); };
}
function closeSheet() { const h = $('sheetHost'); if (h) h.innerHTML = ''; }
function openQuickSettings() {
  openSheet(`<div class="grip"></div><h3 class="h-title">MAP & LOOK</h3>
    <div class="set-row"><div class="t">Satellite map</div><div class="switch ${S.sat ? 'on' : ''}" id="swSat"><div class="knob"></div></div></div>
    <div class="set-row"><div class="t">Follow my GPS</div><div class="switch ${S.followMe ? 'on' : ''}" id="swFollow"><div class="knob"></div></div></div>
    <button class="btn gray-out" onclick="closeSheet()">CLOSE</button>`);
  $('swSat').onclick = () => { S.sat = !S.sat; closeSheet(); renderMap(); };
  $('swFollow').onclick = () => { S.followMe = !S.followMe; closeSheet(); };
}
function openSetup() {
  const c = (S.state && S.state.config) || {};
  openSheet(`<div class="grip"></div><h3 class="h-title">GAME SETUP</h3>
    <div class="set-row"><div class="t">Game mode</div>
      <select id="setMode" style="background:#131313;color:#f2f2f2;border:1.2px solid #232323;border-radius:9px;padding:7px;font-size:12px">
        ${['HIDE_AND_SEEK', 'FREEZE_TAG', 'ZOMBIE_INFECTION', 'MR_X_HUNT', 'MURDER_MYSTERY', 'CAPTURE_THE_FLAG', 'SARDINES', 'ASSASSIN', 'BOMB_TAG'].map(m => `<option ${c.mode === m ? 'selected' : ''} value="${m}">${m.replace(/_/g, ' ')}</option>`).join('')}
      </select></div>
    <div class="range-row"><div class="lab"><span>Seeker wait t.</span><span class="v" id="vHide">${c.hidingDurationSeconds}s</span></div><input type="range" id="setHide" min="0" max="120" value="${c.hidingDurationSeconds}"></div>
    <div class="range-row"><div class="lab"><span>Shrink stages</span><span class="v" id="vStages">${c.shrinkStages}</span></div><input type="range" id="setStages" min="1" max="8" value="${c.shrinkStages}"></div>
    <div class="range-row"><div class="lab"><span>Match length</span><span class="v" id="vMin">${c.matchDurationMinutes} min</span></div><input type="range" id="setMin" min="5" max="60" value="${c.matchDurationMinutes}"></div>
    <div class="range-row"><div class="lab"><span>Tag distance</span><span class="v" id="vTag">${fmtDist(c.tagRadiusMeters)}</span></div><input type="range" id="setTag" min="5" max="60" value="${Math.round(c.tagRadiusMeters || 20)}"></div>
    <div class="set-row"><div class="t">Auto-tag</div><div class="switch ${c.autoTagEnabled ? 'on' : ''}" id="swAuto"><div class="knob"></div></div></div>
    <div class="set-row"><div class="t">Pings enabled</div><div class="switch ${c.pingsEnabled ? 'on' : ''}" id="swPing"><div class="knob"></div></div></div>
    <div class="set-row"><div class="t">Items economy</div><div class="switch ${c.itemsEconomyEnabled ? 'on' : ''}" id="swItems"><div class="knob"></div></div></div>
    <div class="set-row"><div class="t">Secret roles</div><div class="switch ${c.secretRoles ? 'on' : ''}" id="swSecret"><div class="knob"></div></div></div>
    <button class="btn green-solid" id="setSave">SAVE</button>
    <button class="btn gray-out" onclick="closeSheet()">CANCEL</button>`);
  const bind = (id, vid, fmtv) => { const el = $(id); el.oninput = () => { $(vid).textContent = fmtv(el.value); }; };
  bind('setHide', 'vHide', v => v + 's'); bind('setStages', 'vStages', v => v);
  bind('setMin', 'vMin', v => v + ' min'); bind('setTag', 'vTag', v => fmtDist(+v));
  ['swAuto', 'swPing', 'swItems', 'swSecret'].forEach(id => $(id).onclick = () => $(id).classList.toggle('on'));
  $('setSave').onclick = () => {
    hostCfg(Object.assign({}, S.state.config, {
      mode: $('setMode').value, hidingDurationSeconds: +$('setHide').value, shrinkStages: +$('setStages').value,
      matchDurationMinutes: +$('setMin').value, tagRadiusMeters: +$('setTag').value,
      autoTagEnabled: $('swAuto').classList.contains('on'), pingsEnabled: $('swPing').classList.contains('on'),
      itemsEconomyEnabled: $('swItems').classList.contains('on'), secretRoles: $('swSecret').classList.contains('on'),
    }));
    closeSheet();
  };
}
function openShop() {
  const m = me(); if (!m) return;
  const side = isHunter(m) ? 'SEEKER' : 'HIDER';
  const items = JSON.parse(B.itemCatalogJson()).filter(i => i.side === side);
  openSheet(`<div class="grip"></div><h3 class="h-title">ITEM SHOP</h3>
    <div class="muted" style="font-size:11px;margin-bottom:8px">Coins: <span class="mono" style="color:#ffa000;font-weight:800">${m.credits}</span></div>
    <div class="item-grid">${items.map(i => `<div class="item" data-item="${esc(i.name)}">
      <div class="ic">${ICO.tag}</div><div class="n">${esc(i.name.replace(/_/g, ' '))}</div>
      <div class="d">${i.dur}s duration • ${i.cd}s cooldown</div>
      <div class="f"><span class="p">${i.cost} CR</span><span class="use">USE</span></div></div>`).join('')}</div>
    <button class="btn gray-out" style="margin-top:10px" onclick="closeSheet()">CLOSE</button>`);
  document.querySelectorAll('[data-item]').forEach(el => el.onclick = () => { sendIntent({ type: 'USE_ITEM', itemType: el.dataset.item }); closeSheet(); });
}
function openChat() {
  const msgs = S.state.chatMessages || [];
  openSheet(`<div class="grip"></div><h3 class="h-title">CHAT</h3>
    <div class="chat-tabs">
      <div class="ct ${S.chatTab === 'GLOBAL' ? 'on' : ''}" data-tab="GLOBAL">GLOBAL</div>
      <div class="ct ${S.chatTab === 'TEAM' ? 'on' : ''}" data-tab="TEAM">TEAM</div>
      <div class="ct ${S.chatTab === 'DM' ? 'on' : ''}" data-tab="DM">DM</div>
    </div>
    <div style="max-height:38vh;overflow-y:auto">${msgs.map(c => `<div class="msg"><span class="who" style="color:${isHunter({ role: c.senderRole }) ? '#ff3b30' : '#00e66b'}">${esc(c.senderName)}:</span> ${esc(c.text)}</div>`).join('') || '<div class="muted" style="text-align:center;padding:20px;font-size:12px">No messages yet</div>'}</div>
    <div class="chat-row"><input id="chatIn" placeholder="Message…" maxlength="140"><button class="chat-send" id="chatSend">${ICO.send}</button></div>
    <button class="btn gray-out" onclick="closeSheet()">CLOSE</button>`);
  document.querySelectorAll('[data-tab]').forEach(el => el.onclick = () => { S.chatTab = el.dataset.tab; openChat(); });
  $('chatSend').onclick = () => { const t = $('chatIn').value.trim(); if (t) { sendIntent({ type: 'CHAT', text: t, boolFlag: S.chatTab === 'TEAM' }); $('chatIn').value = ''; openChat(); } };
}
function openAdmin() {
  openSheet(`<div class="grip"></div><h3 class="h-title amber">ADMIN POWERS</h3>
    <div class="h-sub">AIRDROPS & OBJECTS</div>
    <div class="row"><button class="btn green-solid small" id="adAirR">AIRDROP: RANDOM</button><button class="btn green-solid small" id="adAirP">AIRDROP: PICK SPOT</button></div>
    <div class="row"><button class="btn red-out small" id="adNuke">NUKE: PICK SPOT</button><button class="btn gray-out small" id="adClear">CLEAR ALERTS</button></div>
    <div class="h-sub">COINS — CUSTOM AMOUNT</div>
    <div class="row"><input id="adAmt" type="number" value="500" style="flex:1;background:#131313;border:1.2px solid #232323;border-radius:10px;color:#f2f2f2;padding:10px">
      <button class="btn amber-solid small" id="adGiveAll">GIVE ALL</button><button class="btn amber-solid small" id="adGiveMe">GIVE ME</button></div>
    <div class="h-sub">MOBILITY & STATUS</div>
    <div class="row"><button class="btn gray-out small" id="adTelZone">ALL TO ZONE</button><button class="btn gray-out small" id="adTelMe">ALL TO ME</button></div>
    <div class="row"><button class="btn green-out small" id="adRevive">REVIVE ALL</button><button class="btn gray-out small" id="adFreeze">FREEZE ALL</button></div>
    <div class="row"><button class="btn amber-solid small" id="adSkip">SKIP HIDING</button><button class="btn red-out small" id="adEnd">END MATCH</button></div>
    <button class="btn gray-out" onclick="closeSheet()">CLOSE</button>`);
  const A = (id, obj) => { const el = $(id); if (el) el.onclick = () => { sendIntent(Object.assign({ pinEntered: '0907' }, obj)); closeSheet(); }; };
  A('adAirR', { type: 'ADMIN_SPAWN_AIRDROP', text: '100' });
  A('adClear', { type: 'ADMIN_CLEAR_ALERTS' });
  A('adTelZone', { type: 'ADMIN_TELEPORT_ALL' });
  A('adTelMe', { type: 'ADMIN_TELEPORT_ALL', lat: S.myPos ? S.myPos.lat : 0, lon: S.myPos ? S.myPos.lon : 0 });
  A('adRevive', { type: 'ADMIN_REVIVE_ALL' });
  A('adFreeze', { type: 'ADMIN_FREEZE_ALL' });
  A('adSkip', { type: 'ADMIN_SKIP_HIDING' });
  A('adEnd', { type: 'ADMIN_END_MATCH' });
  $('adAirP').onclick = () => { S.pickMode = 'AIRDROP'; closeSheet(); banner('Tap the map to drop the airdrop.'); };
  $('adNuke').onclick = () => { S.pickMode = 'NUKE'; closeSheet(); banner('Tap the map to arm the nuke.'); };
  $('adGiveAll').onclick = () => { sendIntent({ type: 'ADMIN_GIVE_COINS', text: String(+$('adAmt').value || 500), pinEntered: '0907' }); closeSheet(); };
  $('adGiveMe').onclick = () => { sendIntent({ type: 'ADMIN_GIVE_COINS', targetId: myId, text: String(+$('adAmt').value || 500), pinEntered: '0907' }); closeSheet(); };
}

/* ---------- PWA ---------- */
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); S.installEvt = e; });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { });
window.addEventListener('load', () => { show('home'); });