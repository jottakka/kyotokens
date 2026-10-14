/* Local native-render fixture. Does not ship in index.html. Reload to restore play. */
(() => {
  const K = window.K, T = K.T;
  K.sceneSetup('ceos');
  K.ceos.spawnElon(43.4, 4);
  K.ceos.state.duoNext = K.ceos.state.elonNext = 1e6;
  K.ceos.state.duoT = K.ceos.state.elonT = 1e6;
  K.A.player.x = 31; K.A.player.z = 7; K.A.player.y = K.W.terrainH(31, 7);
  K.A.player.heading = 1.3;
  for (const [i,a] of K.ceos.state.actors.entries()) {
    a.x = 36.6 + i * 3.4; a.z = 4; a.y = K.W.terrainH(a.x, a.z);
    a.age = 3; a.heading = 0; a.wanderT = 1e6; a.wanderX = a.x; a.wanderZ = a.z;
  }
  K.step(1, 1/60, []);
  K.ceoCapture = (pose = 'idle', phase = .25, heading = 0, closeId = null) => {
    K.ceos.state.actors.forEach(a => {
      a.root.visible = true; a.root.position.set(a.x,a.y,a.z); a.root.scale.setScalar(1);
      a.root.rotation.set(0,heading,0); a.heading = heading; a.tag.bt = 0;
      a.rig.mixer.stopAllAction();
      const action = a.rig.actions[pose];
      if (!action) throw new Error('Missing native pose: ' + pose);
      action.reset().setEffectiveWeight(1).setEffectiveTimeScale(1).play();
      a.rig.mixer.update(action.getClip().duration * phase);
      a.root.updateMatrixWorld(true);
      if (K.ceos.syncVisuals) K.ceos.syncVisuals(a);
      a.root.updateMatrixWorld(true);
    });
    const cameoTags = new Set(K.ceos.state.actors.map(a => a.tag));
    for (const tag of K.A.tags) { tag.bt = 0; tag.b.hidden = true; if (!cameoTags.has(tag)) tag.el.style.visibility = 'hidden'; }
    const x = closeId ? K.ceos.state.actors.find(a=>a.id===closeId).x : 40;
    K.sceneCam = { noClip:true, pos:new T.Vector3(x,3.7,closeId?10.2:15), look:new T.Vector3(x,1.9,4) };
    K.camera.position.copy(K.sceneCam.pos); K.camera.lookAt(K.sceneCam.look);
    K.camera.updateMatrixWorld(true);
    K.UI.updateActionCues(); K.A.updateTags(0);
    K.ceos.rocket.root.visible = false;
    if (K.agent && K.agent.drone) K.agent.drone.visible = false;
    K.freeze = true; K.render(0);
    return K.ceos.state.actors.map(a=>({id:a.id,pose,phase,heading,head:a.plaque.position.toArray(),headScale:a.plaque.scale.toArray(),bodyScale:a.body.scale.toArray()}));
  };
  return K.ceoCapture();
})();
