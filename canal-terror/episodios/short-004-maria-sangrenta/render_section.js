  const lt = st.light ?? 0; const cand = st.candle ?? 0;
  for (const R of [REAL, MIRR]) { R.ceilLamp.intensity = 1.6 * lt; R.L0.intensity = cand * (1.6 + 0.25 * Math.sin(t * 17) + 0.15 * Math.sin(t * 7.3)); R.flame.visible = cand > 0; R.flame.rotation.z = (st.lean ?? 0) * 0.8 + Math.sin(t * 9) * 0.05; }
  FGLOW.forEach((s) => (s.material.opacity = 0.5 * cand));
  HEMI.intensity = 0.12 + 0.6 * lt; HEMI.color.setHex(0x8aa0d0); sun.intensity = 0.12 + 0.6 * lt; sun.color.setHex(0xa8c0ff); sun.position.set(3, 4, 2);
  // reflection: pose the mirror-boy first, clone it, then pose the real boy
  if (REFL) { scene.remove(REFL); REFL = null; }
  if (st.guy) { const rp = st.refl ?? { ...st.guy }; const P = rp.pos ?? st.guy.pos; poseGuy({ ...rp, pos: [P[0], P[1], P[2]] }, t); GUY.g.scale.setScalar(0.72); GUY.g.updateMatrixWorld(true);
    REFL = GUY.g.clone(true); REFL.position.z = MZ(P[2]); REFL.rotation.y = Math.PI - GUY.g.rotation.y; REFL.scale.set(0.72, 0.72, -0.72); scene.add(REFL);
    poseGuy(st.guy, t); GUY.g.scale.setScalar(0.72); GUY.g.visible = !st.hideReal; } else GUY.g.visible = false;
  PHONE.visible = !!st.phone; if (st.phone) PHONE.children.forEach((c) => { if (c.material) c.material.opacity = st.phone; });
