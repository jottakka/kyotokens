/* Treat Sense: street-routed scent for Flypod Fetch. Presentation only; no steering/rewards. */
(function (K) {
  'use strict';
  const T = K.T, W = K.W, A = K.A, C = K.campaign;
  const RANGE = 64, BONES = 30, PUFFS = 96;
  let enabled = false, route = null, lengths = [], clock = 0, plannedAt = -10, goalKey = '', lastCarried = null;
  let group, ribbon, crumbs, wisps, arrival, button, headline, caption, lastCopy = '', lastCheckX = Infinity, lastCheckZ = Infinity, replanCount = 0;
  const dummy = new T.Object3D(), positions = new Float32Array(PUFFS * 3);
  const sense = K.treatSense = { toggle, replan, inspect };
  function destinations() {
    const active = C.pads.find(p => p.job);
    if (active && (!C.carried || C.carried.phase !== 'carried' && C.carried.phase !== 'pickup')) return { mode: 'delivering', targets: [], key: 'delivery:' + active.id };
    if (C.carried) {
      const targets = C.pads.filter(p => p.phase === 'idle').map(p => ({ id: p.id, name: 'Flypod · ' + p.label, x: p.approachWorld[0], y: p.y, z: p.approachWorld[2] }));
      return { mode: 'tray', targets, key: 'tray:' + targets.map(p => p.id).join(',') };
    }
    // The folder's stand is solid. Route to a reachable pickup position, not its centre.
    const targets = C.jobs.filter(j => j.phase === 'available').flatMap(j => [[1.6, 0], [-1.6, 0], [0, 1.6], [0, -1.6]].map(([dx, dz]) => ({ id: j.id, name: j.name, x: j.x + dx, y: W.terrainH(j.x + dx, j.z + dz), z: j.z + dz })).filter(p => Math.abs(p.y - j.y) < .7 && !W.blockedAt(p.x, p.z, .9, p.y)));
    return { mode: targets.length ? 'folder' : 'complete', targets, key: targets.map(p => p.id).join(',') };
  }
  function replan() {
    const target = destinations(), P = A.player;
    goalKey = target.key; plannedAt = clock; replanCount++;
    route = target.targets.length ? W.findStreetRoute({ x: P.x, y: P.y, z: P.z }, target.targets) : null;
    lengths = [0];
    if (route?.status === 'ready') for (let i = 1; i < route.points.length; i++) lengths.push(lengths[i - 1] + Math.hypot(route.points[i].x - route.points[i - 1].x, route.points[i].z - route.points[i - 1].z));
    lastCheckX = P.x; lastCheckZ = P.z; lastCopy = ''; return route;
  }
  function toggle(on) {
    if (!K.game || K.game.state !== 'play' || K.agent?.open) return;
    enabled = typeof on === 'boolean' ? on : !enabled;
    if (enabled) replan(); else { route = null; if (group) group.visible = false; }
    lastCopy = ''; const near = closest(); sync(near ? route.distance - near.along : 0); return enabled;
  }
  function closest() {
    if (route?.status !== 'ready') return null;
    const P = A.player; let best = null;
    for (let i = 1; i < route.points.length; i++) {
      const a = route.points[i - 1], b = route.points[i], dx = b.x - a.x, dz = b.z - a.z, l2 = dx * dx + dz * dz;
      const t = l2 ? K.U.clamp(((P.x - a.x) * dx + (P.z - a.z) * dz) / l2, 0, 1) : 0;
      const x = a.x + dx * t, z = a.z + dz * t, distance = Math.hypot(P.x - x, P.z - z);
      if (!best || distance < best.distance) best = { x, z, y: a.y + (b.y - a.y) * t, distance, along: lengths[i - 1] + Math.sqrt(l2) * t };
    }
    return best;
  }
  function pointAt(distance) {
    distance = K.U.clamp(distance, 0, route.distance);
    let i = 1; while (i < lengths.length - 1 && lengths[i] < distance) i++;
    const a = route.points[i - 1], b = route.points[i], span = lengths[i] - lengths[i - 1], t = span ? (distance - lengths[i - 1]) / span : 0;
    const x = a.x + (b.x - a.x) * t, z = a.z + (b.z - a.z) * t;
    return { x, z, y: Math.max(W.terrainH(x, z), a.y + (b.y - a.y) * t) + .14, heading: Math.atan2(b.x - a.x, b.z - a.z) };
  }
  function scentTexture() {
    const canvas = document.createElement('canvas'); canvas.width = canvas.height = 96;
    const g = canvas.getContext('2d'); g.lineCap = 'round';
    for (const [x, y, scale] of [[27, 69, 1], [49, 65, .85], [68, 73, .65]]) {
      g.save(); g.translate(x, y); g.scale(scale, scale);
      g.shadowColor = '#ffd45c'; g.shadowBlur = 9; g.strokeStyle = 'rgba(255,235,155,.85)'; g.lineWidth = 5;
      g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-15, -17, 17, -22, 1, -43); g.stroke();
      g.shadowBlur = 0; g.strokeStyle = 'rgba(255,255,224,.9)'; g.lineWidth = 2; g.stroke(); g.restore();
    }
    const texture = new T.CanvasTexture(canvas); texture.encoding = T.sRGBEncoding; return texture;
  }
  function build() {
    group = new T.Group(); group.name = 'kyoto_treat_scent'; group.visible = false; K.scene.add(group);
    const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(new Float32Array(128 * 6 * 3), 3)); geo.setDrawRange(0, 0);
    ribbon = new T.Mesh(geo, new T.MeshBasicMaterial({ color: '#b7f84a', transparent: true, opacity: .27, side: T.DoubleSide, depthWrite: false }));
    ribbon.frustumCulled = false; group.add(ribbon);
    const pieces = [], rod = new T.CylinderGeometry(.065, .065, .31, 7); rod.rotateZ(Math.PI / 2); pieces.push(rod);
    for (const x of [-.19, .19]) for (const z of [-.075, .075]) { const ball = new T.SphereGeometry(.10, 7, 5); ball.translate(x, 0, z); pieces.push(ball); }
    const bone = T.BufferGeometryUtils.mergeBufferGeometries(pieces); pieces.forEach(p => p.dispose());
    crumbs = new T.InstancedMesh(bone, new T.MeshBasicMaterial({ color: '#ffe4a0' }), BONES); crumbs.count = 0; crumbs.frustumCulled = false; group.add(crumbs);
    const puffGeo = new T.BufferGeometry(); puffGeo.setAttribute('position', new T.BufferAttribute(positions, 3)); puffGeo.setDrawRange(0, 0);
    wisps = new T.Points(puffGeo, new T.PointsMaterial({ map: scentTexture(), color: '#fff0ad', size: 1.4, transparent: true, opacity: .70, depthWrite: false, sizeAttenuation: true }));
    wisps.frustumCulled = false; group.add(wisps);
    arrival = new T.Mesh(new T.RingGeometry(.85, 1.08, 40), new T.MeshBasicMaterial({ color: '#b7f84a', side: T.DoubleSide, transparent: true, opacity: .8, depthWrite: false }));
    arrival.rotation.x = -Math.PI / 2; group.add(arrival);
    const style = document.createElement('style'); style.textContent = `
      #treatSense{position:fixed;left:16px;bottom:292px;z-index:9;display:flex;align-items:center;gap:10px;width:260px;min-height:48px;padding:8px 12px;border:2px solid #60452c;border-radius:14px;background:#fff2c9;color:#312938;box-shadow:0 3px 0 #312938;font:700 12px/1.25 Nunito,system-ui;cursor:pointer;text-align:left}
      #treatSense[hidden]{display:none}#treatSense[aria-pressed=true]{background:#e9ffc7;border-color:#54802c}#treatSense svg{width:30px;height:30px;flex:none}#treatSense small{display:block;margin-top:3px;font-size:11px;font-weight:600}#treatSense:focus-visible{outline:3px solid #ff65b5;outline-offset:3px}
      @media(max-width:600px){#treatSense{left:12px;bottom:328px;width:196px;min-height:48px;padding:7px 9px;font-size:11px;gap:7px}#treatSense small{font-size:10px}#treatSense svg{width:25px;height:25px}}
      @media(max-height:500px){#treatSense{left:176px;bottom:93px;width:250px;min-height:44px;padding:5px 9px}}
    `; document.head.append(style);
    button = document.createElement('button'); button.id = 'treatSense'; button.type = 'button'; button.hidden = true;
    button.setAttribute('aria-keyshortcuts', 'R'); button.setAttribute('aria-pressed', 'false');
    button.innerHTML = '<svg viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M14 28c-4-4-8 1-10-3s3-6 7-4l13-7c1-5 7-7 8-3s-2 5-4 6l-12 8c2 5-2 9-5 7" fill="#ffd88c"/><path d="M18 13c-5-4 5-5 0-10m9 6c-4-3 4-4 1-7m5 22c7-4 0-5 5-9"/></svg><span><b></b><small></small></span>';
    headline = button.querySelector('b'); caption = button.querySelector('small'); button.onclick = () => toggle(); document.body.append(button);
  }
  function paint(along, time) {
    if (K.reduceMotion) time = 0;
    const remaining = Math.max(0, route.distance - along), visible = Math.min(RANGE, remaining), samples = [];
    // Include every nav-grid corner; interpolate only within an already validated edge.
    samples.push(pointAt(along));
    for (let i = 1; i < lengths.length; i++) if (lengths[i] > along + .01 && lengths[i] < along + visible) samples.push(pointAt(lengths[i]));
    samples.push(pointAt(along + visible));
    const out = ribbon.geometry.attributes.position.array; let cursor = 0;
    for (let i = 1; i < samples.length && cursor + 18 <= out.length; i++) {
      const a = samples[i - 1], b = samples[i], len = Math.hypot(b.x - a.x, b.z - a.z); if (len < .001) continue;
      const nx = -(b.z - a.z) / len * .20, nz = (b.x - a.x) / len * .20;
      for (const p of [[a.x + nx, a.y, a.z + nz], [a.x - nx, a.y, a.z - nz], [b.x + nx, b.y, b.z + nz], [b.x + nx, b.y, b.z + nz], [a.x - nx, a.y, a.z - nz], [b.x - nx, b.y, b.z - nz]]) { out[cursor++] = p[0]; out[cursor++] = p[1]; out[cursor++] = p[2]; }
    }
    ribbon.geometry.attributes.position.needsUpdate = true; ribbon.geometry.setDrawRange(0, cursor / 3);
    const first = Math.ceil((along + 1.3) / 2.4) * 2.4; let count = 0;
    for (let distance = first; distance < along + visible && count < BONES; distance += 2.4) {
      const p = pointAt(distance); dummy.position.set(p.x, p.y + .08, p.z); dummy.rotation.set(0, p.heading + Math.PI / 2, 0);
      dummy.scale.setScalar(.85 + .12 * Math.sin(time * 2 - distance * .55)); dummy.updateMatrix(); crumbs.setMatrixAt(count++, dummy.matrix);
    }
    crumbs.count = count; crumbs.instanceMatrix.needsUpdate = true;
    let puffs = 0;
    for (let i = 0; i < Math.min(PUFFS, count * 3); i++) {
      const phase = (time * .33 + i * .381966) % 1, distance = first + Math.floor(i / 3) * 2.4 + phase * .65;
      if (distance >= along + visible) continue;
      const p = pointAt(distance), side = Math.sin(i * 2.4 + time * .9) * .22;
      positions[puffs * 3] = p.x + Math.cos(p.heading) * side; positions[puffs * 3 + 1] = p.y + .25 + phase * 1.25; positions[puffs * 3 + 2] = p.z - Math.sin(p.heading) * side; puffs++;
    }
    wisps.geometry.attributes.position.needsUpdate = true; wisps.geometry.setDrawRange(0, puffs);
    const end = route.points[route.points.length - 1]; arrival.position.set(end.x, end.y + .12, end.z);
    arrival.visible = remaining < RANGE; arrival.scale.setScalar(1 + Math.sin(time * 3) * .08);
  }
  function sync(remaining) {
    if (!button) return;
    button.hidden = !K.game || K.game.state !== 'play' || !!K.agent?.open;
    button.setAttribute('aria-pressed', String(enabled));
    const target = destinations();
    const title = enabled ? 'TREAT SENSE · ON' : 'TREAT SENSE · R';
    const detail = !enabled ? 'Sniff a street route' : target.mode === 'delivering' ? 'Wait for your treats…' : target.mode === 'complete' ? 'All five projects delivered' : route?.status !== 'ready' ? 'No safe scent trail here' : remaining < 2 ? target.mode === 'tray' ? 'Follow the E prompt to deliver' : 'Fetch the folder when E appears' : route.target.name + ' · ' + Math.ceil(remaining) + 'm by street';
    const copy = K.i18n.language + title + detail; if (copy === lastCopy) return; lastCopy = copy;
    K.i18n.set(headline, 'textContent', title); K.i18n.set(caption, 'textContent', detail); K.i18n.attribute(button, 'aria-label', title + '. ' + detail);
  }
  function frame(dt, time, game) {
    clock += dt;
    if (K.pressed('KeyR')) toggle();
    if (C.carried && C.carried !== lastCarried) { enabled = true; goalKey = ''; }
    lastCarried = C.carried;
    if (!enabled || K.agent?.open || game.state !== 'play') { if (group) group.visible = false; return; }
    const target = destinations(), P = A.player;
    if (target.key !== goalKey) replan();
    let near = closest();
    if (P.onGround && target.targets.length && clock - plannedAt > 1 && (near && near.distance > 3 || Math.hypot(P.x - lastCheckX, P.z - lastCheckZ) > 1.5)) {
      const joined = near && W.los(P.x, P.z, near.x, near.z, P.y, near.y);
      if (!joined || near.distance > 3) { replan(); near = closest(); }
      lastCheckX = P.x; lastCheckZ = P.z;
    }
    group.visible = !!near && target.targets.length > 0;
    if (group.visible) paint(near.along, time);
    sync(near ? route.distance - near.along : 0);
  }
  function inspect() { const near = closest(); return { enabled, goalKey, replanCount, status: route?.status || destinations().mode, target: route?.target || null, distance: route?.distance || 0, remaining: near ? route.distance - near.along : null, points: route?.points || [], expanded: route?.expanded || 0, visible: !!group?.visible, bones: crumbs?.count || 0, wisps: wisps?.geometry.drawRange.count || 0 }; }
  K.on('build', build);
  K.on('frame', frame);
  K.on('ui', game => { if (game.state !== 'play' && group) group.visible = false; sync(closest() ? route.distance - closest().along : 0); });
  K.on('language', () => { lastCopy = ''; sync(closest() ? route.distance - closest().along : 0); });
  K.on('start', () => { enabled = false; route = null; goalKey = ''; lastCarried = null; replanCount = 0; if (group) group.visible = false; lastCopy = ''; });
  K.on('end', () => { enabled = false; route = null; if (group) group.visible = false; });
})(window.K);
