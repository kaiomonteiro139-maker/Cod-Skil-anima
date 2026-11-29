  scene.background.setHex(0x0a1014);
  const lt = st.light ?? 1; TUBES.forEach((tb, i) => { const f = lt * (st.flicker ? (Math.sin(t * 37 + i * 3) > -0.2 && Math.sin(t * 11.3 + i) > -0.7 ? 1 : 0.1) : 1); tb.L0.intensity = 1.6 * f; tb.m.material.color.setHex(f > 0.5 ? 0xe8fff0 : 0x2a3430); });
  HEMI.intensity = 0.2 + 0.6 * lt; sun.intensity = 0.1 + 0.8 * lt;
  { const a = DUST.geometry.attributes.position.array, b = DUST.userData.base; for (let i = 0; i < a.length / 3; i++) a[i * 3 + 1] = ((b[i * 3 + 1] + t * 0.04 + Math.sin(t + i) * 0.05) % 3.0); DUST.geometry.attributes.position.needsUpdate = true; }
  const gp = st.glass ?? [0, 0]; GLASS.g.position.set(gp[0], TOP + (st.glassY ?? 0), gp[1]); GLASS.glow.material.opacity = st.glow ?? 0; GLASS.g.rotation.y = gp[0] * 3;
  const KP = [[0, 0.62], [-0.75, 0], [0.75, 0], [0, -0.62]];
  HANDS.forEach((h, i) => { const on = st.hands?.[i] ?? 0; h.visible = on > 0; if (!h.visible) return; const [kx, kz] = KP[i], dx = kx - gp[0], dz = kz - gp[1], d = Math.hypot(dx, dz); const back = (1 - Math.min(1, on)) * 0.3 + (st.lift?.[i] ?? 0) * 0.12;
    h.position.set(gp[0] + dx / d * back, TOP + (st.lift?.[i] ?? 0) * 0.12, gp[1] + dz / d * back); h.rotation.y = Math.atan2(dx, dz); });
  if (st.guy) { poseGuy(st.guy, t); GUY.red.opacity = 1; GUY.g.scale.setScalar(st.guy.scale ?? 0.62); } else GUY.g.visible = false;
  if (st.bia) { const p = st.bia; BIA.g.visible = true; BIA.g.position.set(...p.pos); BIA.g.rotation.y = p.yaw ?? 0; const f = p.face ?? "calm"; BIA.smile.visible = f === "happy"; BIA.mouth.visible = f !== "happy"; BIA.mouth.scale.y = f === "scared" ? 0.03 : p.talk ? 0.012 + 0.018 * Math.abs(Math.sin(t * 14)) : 0.008; BIA.head.rotation.set(p.laugh ? -Math.abs(Math.sin(t * 9)) * 0.25 : 0, p.headYaw ?? 0, Math.sin(t * 2) * 0.04); BIA.arms.forEach((a) => (a.rotation.x = p.arms === "forward" ? -1.25 : 0)); } else BIA.g.visible = false;
  if (st.lucas) poseKid(LUCAS, st.lucas, t); else LUCAS.g.visible = false;
  if (st.carol) poseKid(CAROL, st.carol, t); else CAROL.g.visible = false;
  SHADE.g.visible = (st.shade?.k ?? 0) > 0; if (SHADE.g.visible) { const S = st.shade; SHADE.g.position.set(...S.pos); SHADE.g.rotation.y = S.yaw ?? Math.PI; SHADE.eyes.forEach((e) => (e.material.opacity = 0.8 * S.k * (0.8 + 0.2 * Math.sin(t * 7)))); SHADE.g.traverse((o) => { if (o.isMesh) { o.material.transparent = S.k < 1; o.material.opacity = S.k; } }); }
  DOOR.userData.leaf.rotation.y = st.door ?? 1.9;
  CHALK.pv.visible = (st.chalk ?? 0) > 0; if (CHALK.pv.visible) { const k = Math.max(0.001, st.chalk); CHALK.pv.scale.x = k; CHALK.tt.repeat.x = k; CHALK.tt.offset.x = 0; CHALK.tt.wrapS = THREE.ClampToEdgeWrapping; CHALK.tt.needsUpdate = false; }
  STUB.visible = (st.chalk ?? 0) > 0 && st.chalk < 1; if (STUB.visible) STUB.position.set(-1.9 + 3.8 * st.chalk * 0.92, 1.32 + Math.sin(t * 30) * 0.06, -3.38);
  BOARD.visible = st.board !== 0; GLASS.g.visible = st.board !== 0; SCRAPS.visible = !!st.scraps; GLASS2.g.visible = !!st.glass2; GLASS2.glow.material.opacity = st.glass2glow ?? 0;
  GAME.visible = false;
  CHAIRS.forEach((c, i) => { const b = c.userData.base, m = st.chairs ? st.chairs(i, t) : 0; c.position.set(b[0] + Math.sin(i * 7) * 0.1 * m, 0, b[1] + 0.28 * m); c.rotation.y = b[2] + 0.5 * m * Math.sin(i * 3 + 1); });
  if (st.prof) { const p = st.prof; PROF.g.visible = true; PROF.g.position.set(...p.pos); PROF.g.rotation.y = p.yaw ?? 0; PROF.smile.visible = false; PROF.mouth.visible = true; PROF.mouth.scale.y = p.talk ? 0.008 + 0.02 * Math.abs(Math.sin(t * 12)) : 0.008; PROF.head.rotation.set(0, p.headYaw ?? 0, p.tilt ?? 0); PROF.arms[1].rotation.x = p.write ? -2.3 + Math.sin(t * 9) * 0.12 : 0; PGLOW.material.opacity = p.glow ?? 0; } else PROF.g.visible = false;
