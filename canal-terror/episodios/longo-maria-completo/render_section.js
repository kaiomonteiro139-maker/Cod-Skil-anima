  const lt = st.light ?? 0; const cand = st.candle ?? 0;
  for (const R of [REAL, MIRR]) { R.ceilLamp.intensity = 1.6 * lt; R.L0.intensity = cand * (1.6 + 0.25 * Math.sin(t * 17) + 0.15 * Math.sin(t * 7.3)); R.flame.visible = cand > 0; R.flame.rotation.z = (st.lean ?? 0) * 0.8 + Math.sin(t * 9) * 0.05; }
  FGLOW.forEach((s) => (s.material.opacity = 0.5 * cand));
  HEMI.intensity = 0.12 + 0.6 * lt; HEMI.color.setHex(0x8aa0d0); sun.intensity = 0.12 + 0.6 * lt; sun.color.setHex(0xa8c0ff); sun.position.set(3, 4, 2);
  // reflection: pose the mirror-boy first, clone it, then pose the real boy
  if (REFL) { scene.remove(REFL); REFL = null; }
  if (st.guy || st.refl) { const G0 = st.guy ?? st.refl; const rp = st.refl ?? { ...G0 }; const P = rp.pos ?? G0.pos; poseGuy({ ...rp, pos: [P[0], P[1], P[2]] }, t - (st.reflDelay ?? 0)); GUY.g.scale.setScalar(0.72); GUY.g.updateMatrixWorld(true);
    REFL = GUY.g.clone(true); REFL.position.z = MZ(P[2]); REFL.rotation.y = Math.PI - GUY.g.rotation.y; REFL.scale.set(0.72, 0.72, -0.72); scene.add(REFL);
    if (st.guy) { poseGuy(st.guy, t); GUY.g.scale.setScalar(0.72); GUY.g.visible = !st.hideReal; } else GUY.g.visible = false; } else GUY.g.visible = false;
  if (REFL && st.noRefl) REFL.visible = false;
  PHONE.visible = !!st.phone; if (st.phone) PHONE.children.forEach((c) => { if (c.material) c.material.opacity = st.phone; });
  CRACK.material.opacity = st.crack ?? 0; COVER.visible = !!st.cover; NOTE.visible = !!st.note;
  if (st.mom) { const p = st.mom; MOM.g.visible = true; MOM.g.position.set(...p.pos); MOM.g.rotation.y = p.yaw ?? 0; MOM.body.position.y = p.walk ? Math.abs(Math.sin(t * 8)) * 0.03 : 0; MOM.arms.forEach((a, i) => (a.rotation.x = p.walk ? Math.sin(t * 8 + i * Math.PI) * 0.5 : p.reach && i === 1 ? -1.2 : 0)); } else MOM.g.visible = false;
