/* Treat Sense: street-routed scent for Flypod Fetch. Presentation only; no steering/rewards.
 * Look: a sparse warm scent thread of soft drifting motes that rises, curls and fades just ahead
 * of Kyoto, anchored to the validated street route; small curls mark upcoming turns. */
(function (K) {
  'use strict';
  const T = K.T, W = K.W, A = K.A, C = K.campaign;
  // Forward lead (m), mote seed spacing along the route (m), and fixed GPU buffer size.
  const RANGE = 26, SEED = .9, MOTES = 80, CURLS = 3, CURL_MOTES = 4, GOAL_MOTES = 9;
  let enabled = false, route = null, lengths = [], clock = 0, plannedAt = -10, goalKey = '', lastCarried = null;
  let group, scent, arrival, button, headline, caption, lastCopy = '', lastCheckX = Infinity, lastCheckZ = Infinity, replanCount = 0;
  let stats = { motes: 0, curls: 0, goal: 0 };
  const positions = new Float32Array(MOTES * 3), sizes = new Float32Array(MOTES), alphas = new Float32Array(MOTES);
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
  // Nav-grid corners make the raw polyline step. For display only, average a short window so the
  // scent rounds street corners instead of zigzagging; the window never exceeds 1.1 m either side.
  const smoothP = { x: 0, y: 0, z: 0, heading: 0 };
  function smoothAt(distance) {
    const a = pointAt(distance - 1.1), b = pointAt(distance), c = pointAt(distance + 1.1);
    smoothP.x = (a.x + 2 * b.x + c.x) / 4; smoothP.z = (a.z + 2 * b.z + c.z) / 4; smoothP.y = b.y;
    smoothP.heading = Math.atan2(c.x - a.x, c.z - a.z) || b.heading; return smoothP;
  }
  const hash = (k, s) => { const v = Math.sin(k * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
  const smooth01 = (a, b, x) => { const t = K.U.clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  function moteTexture() {
    // Soft cream-to-amber puff with a faint warm-brown rim so it reads on pale and pink streets.
    const S = 64, canvas = document.createElement('canvas'); canvas.width = canvas.height = S;
    const g = canvas.getContext('2d'), grad = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    grad.addColorStop(0, 'rgba(255,253,236,1)'); grad.addColorStop(.30, 'rgba(255,224,140,.96)'); grad.addColorStop(.58, 'rgba(255,176,70,.66)');
    grad.addColorStop(.80, 'rgba(196,108,40,.26)'); grad.addColorStop(1, 'rgba(196,108,40,0)');
    g.fillStyle = grad; g.fillRect(0, 0, S, S);
    const texture = new T.CanvasTexture(canvas); texture.encoding = T.sRGBEncoding; return texture;
  }
  function moteMaterial() {
    // PointsMaterial keeps fog, encoding and depth testing; we add per-mote size/alpha, a near-camera
    // fade and a hard pixel cap so motes never become large transparent quads in front of the lens.
    const m = new T.PointsMaterial({ map: moteTexture(), color: '#ffffff', size: .95, transparent: true, depthWrite: false, sizeAttenuation: true });
    m.onBeforeCompile = sh => {
      sh.vertexShader = 'attribute float aSize;\nattribute float aAlpha;\nvarying float vAlpha;\n' + sh.vertexShader
        .replace('gl_PointSize = size;', 'gl_PointSize = size * aSize;')
        .replace('#include <logdepthbuf_vertex>', 'vAlpha = aAlpha * smoothstep( 1.4, 3.2, - mvPosition.z );\n\tgl_PointSize = min( gl_PointSize, 56.0 );\n\t#include <logdepthbuf_vertex>');
      sh.fragmentShader = 'varying float vAlpha;\n' + sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n\tdiffuseColor.a *= vAlpha;');
    };
    m.customProgramCacheKey = () => 'treatScentMote1'; return m;
  }
  function build() {
    group = new T.Group(); group.name = 'kyoto_treat_scent'; group.visible = false; K.scene.add(group);
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(positions, 3)); geo.setAttribute('aSize', new T.BufferAttribute(sizes, 1)); geo.setAttribute('aAlpha', new T.BufferAttribute(alphas, 1));
    geo.setDrawRange(0, 0);
    scent = new T.Points(geo, moteMaterial()); scent.name = 'treat_scent_motes'; scent.frustumCulled = false; scent.renderOrder = 2; group.add(scent);
    // A faint warm sniff spot under the goal (one small ring, no full-screen transparency).
    arrival = new T.Mesh(new T.RingGeometry(.55, .78, 32), new T.MeshBasicMaterial({ color: '#f2b45a', side: T.DoubleSide, transparent: true, opacity: .38, depthWrite: false }));
    arrival.name = 'treat_scent_goal'; arrival.rotation.x = -Math.PI / 2; group.add(arrival);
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
  function put(n, x, y, z, size, alpha) { positions[n * 3] = x; positions[n * 3 + 1] = y; positions[n * 3 + 2] = z; sizes[n] = size; alphas[n] = alpha; return n + 1; }
  function corners(along, visible) {
    // Turns ahead: local maxima of heading change over a 3 m baseline, at least 5 m apart.
    const found = []; let prev = 0, rising = false, last = -1e9;
    for (let d = along + 3; d < along + visible - 1; d += 1) {
      const a = pointAt(d - 1.5), b = pointAt(d), c = pointAt(d + 1.5);
      let turn = Math.abs(Math.atan2(c.x - b.x, c.z - b.z) - Math.atan2(b.x - a.x, b.z - a.z)); if (turn > Math.PI) turn = 2 * Math.PI - turn;
      if (turn < prev && rising && prev > .55 && d - 1 - last > 5) { found.push(d - 1); last = d - 1; if (found.length >= CURLS) break; }
      rising = turn > prev; prev = turn;
    }
    return found;
  }
  function paint(along, time) {
    if (K.reduceMotion) time = 0;
    const remaining = Math.max(0, route.distance - along), visible = Math.min(RANGE, remaining), end = along + visible;
    let n = 0; const curlAt = corners(along, visible);
    const budget = MOTES - curlAt.length * CURL_MOTES - GOAL_MOTES;
    // Each seed is anchored to route distance (world-stable). A mote is born, drifts ~1.4 m toward the
    // goal while rising and curling, then fades; seeds differ in spacing, size, lifetime and phase.
    const k0 = Math.floor((along - 1.5) / SEED), k1 = Math.ceil(end / SEED);
    for (let k = k0; k <= k1 && n < budget; k++) {
      if (hash(k, 1) < .2) continue;   // sparse, irregular gaps
      const life = 2.4 + 1.6 * hash(k, 2), age = ((time / life + hash(k, 3)) % 1 + 1) % 1;
      const d = k * SEED + (hash(k, 4) - .5) * .7 + age * 1.4;
      if (d < along + .4 || d > end) continue;
      const near = smooth01(along + .4, along + 3.2, d), far = 1 - smooth01(end - 7, end, d);
      let bend = 0; for (const c of curlAt) bend = Math.max(bend, 1 - Math.abs(d - c) / 3.5);
      const alpha = Math.sin(Math.PI * age) * near * far * (.72 + .22 * Math.max(0, bend));
      if (alpha < .03) continue;
      const p = smoothAt(d), swirl = age * 5.2 + hash(k, 5) * 6.283, side = Math.sin(swirl) * (.12 + .30 * age);
      const x = p.x + Math.cos(p.heading) * side, z = p.z - Math.sin(p.heading) * side;
      n = put(n, x, p.y + .22 + age * .95 + Math.cos(swirl) * .06, z, (.55 + .55 * hash(k, 6)) * (.75 + .45 * Math.sin(Math.PI * Math.min(1, age * 1.4))), alpha);
    }
    stats.motes = n;
    // Turn curls: a few slow motes circling just above each upcoming corner make the turn readable.
    for (let c = 0; c < curlAt.length; c++) {
      const p = smoothAt(curlAt[c]), fade = (1 - smooth01(end - 7, end, curlAt[c])) * smooth01(along + 2, along + 5, curlAt[c]);
      for (let j = 0; j < CURL_MOTES; j++) {
        const a = time * 1.1 + j * 1.571 + c * .9, r = .30 + .08 * Math.sin(time * .7 + j);
        n = put(n, p.x + Math.sin(a) * r, p.y + .45 + j * .16 + Math.sin(a * .5) * .05, p.z + Math.cos(a) * r, .72 + .14 * (j % 2), .7 * fade);
      }
    }
    stats.curls = curlAt.length;
    // Goal: a soft rising spiral over a small warm sniff spot once it is within the lead.
    const goal = route.points[route.points.length - 1], showGoal = remaining < RANGE; stats.goal = 0;
    if (showGoal) for (let j = 0; j < GOAL_MOTES; j++) {
      const u = ((time * .35 + j / GOAL_MOTES) % 1 + 1) % 1, a = u * 9 + j * .7, r = .55 - .3 * u;
      n = put(n, goal.x + Math.sin(a) * r, goal.y + .25 + u * 1.7, goal.z + Math.cos(a) * r, .6 + .25 * (1 - u), .7 * Math.sin(Math.PI * u)); stats.goal++;
    }
    const g = scent.geometry; g.attributes.position.needsUpdate = g.attributes.aSize.needsUpdate = g.attributes.aAlpha.needsUpdate = true; g.setDrawRange(0, n);
    arrival.position.set(goal.x, goal.y + .1, goal.z); arrival.visible = showGoal; arrival.scale.setScalar(1 + Math.sin(time * 2) * .05);
  }
  function sync(remaining) {
    if (!button) return;
    button.hidden = !K.game || K.game.state !== 'play' || !!K.agent?.open;
    button.setAttribute('aria-pressed', String(enabled));
    const target = destinations();
    const title = enabled ? 'TREAT SENSE · ON' : 'TREAT SENSE · R';
    // Walking can enter the planner's extra 0.2m margin. Actual interaction readiness wins.
    const deliveryCaption = K.coarse ? 'Tap the delivery button' : 'Follow the E prompt to deliver';
    const readyToDeliver = C.carried?.phase === 'carried' && C.pads.some(p => C.padInReach(p));
    const detail = !enabled ? 'Sniff a street route' : target.mode === 'delivering' ? 'Wait for your treats…' : target.mode === 'complete' ? 'All five projects delivered' : readyToDeliver ? deliveryCaption : route?.status !== 'ready' ? 'No safe scent trail here' : remaining < 2 ? target.mode === 'tray' ? deliveryCaption : 'Fetch the folder when E appears' : route.target.name + ' · ' + Math.ceil(remaining) + 'm by street';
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
  // `bones` is kept for compatibility with earlier probes; the literal bone row was removed (always 0).
  function inspect() { const near = closest(); return { enabled, goalKey, replanCount, status: route?.status || destinations().mode, target: route?.target || null, distance: route?.distance || 0, remaining: near ? route.distance - near.along : null, points: route?.points || [], expanded: route?.expanded || 0, visible: !!group?.visible, bones: 0, wisps: scent?.geometry.drawRange.count || 0, motes: stats.motes, curls: stats.curls, goalMotes: stats.goal, lead: RANGE, drawCalls: 2 }; }
  K.on('build', build);
  K.on('frame', frame);
  K.on('ui', game => { if (game.state !== 'play' && group) group.visible = false; sync(closest() ? route.distance - closest().along : 0); });
  K.on('language', () => { lastCopy = ''; sync(closest() ? route.distance - closest().along : 0); });
  K.on('start', () => { enabled = false; route = null; goalKey = ''; lastCarried = null; replanCount = 0; if (group) group.visible = false; lastCopy = ''; });
  K.on('end', () => { enabled = false; route = null; if (group) group.visible = false; });
})(window.K);
