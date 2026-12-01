// ---------- Ouija-style letter board + glass ----------
function DOTX() { const [c, g] = cv(64, 64); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return tex(c, false); }
const BW = 0.9, BD = 0.56;
const LAY = (() => { const m = { SIM: [0.17, 0.15], "NÃO": [0.83, 0.15], ADEUS: [0.5, 0.9] }; "ABCDEFGHI".split("").forEach((ch, i) => (m[ch] = [0.1 + i * 0.1, 0.36])); "JKLMNOPQR".split("").forEach((ch, i) => (m[ch] = [0.1 + i * 0.1, 0.54])); "STUVWXYZ".split("").forEach((ch, i) => (m[ch] = [0.15 + i * 0.1, 0.72])); return m; })();
const LP = (k) => { const [u, v] = LAY[k]; return [(u - 0.5) * BW, (v - 0.5) * BD]; };
const BOARD = (() => { const [c, g] = cv(1024, 640); g.fillStyle = "#efe6cf"; g.fillRect(0, 0, 1024, 640); g.strokeStyle = "#5a3a2a"; g.lineWidth = 6; g.strokeRect(14, 14, 996, 612); g.fillStyle = "#2a1a14"; g.textAlign = "center"; g.textBaseline = "middle";
  for (const [k, [u, v]] of Object.entries(LAY)) { g.font = k.length > 1 ? "900 54px DejaVu Serif" : "900 66px DejaVu Serif"; g.fillText(k, u * 1024, v * 640); }
  g.strokeStyle = "#2a1a14"; g.lineWidth = 3; g.beginPath(); g.arc(512, 96, 46, 0, 7); g.stroke(); g.beginPath(); g.arc(512, 96, 8, 0, 7); g.fill();
  const m = add(new THREE.PlaneGeometry(BW, BD), toon(0xffffff, tex(c, false)), 0, TOP + 0.002, 0); m.rotation.x = -Math.PI / 2; return m; })();
const GLASS = (() => { const g = grp(scene, 0, TOP, 0); const m = add(new THREE.CylinderGeometry(0.034, 0.045, 0.085, 24), new THREE.MeshToonMaterial({ color: 0xcfe8f0, gradientMap: gradMap, transparent: true, opacity: 0.55 }), 0, 0.043, 0, g); add(new THREE.CylinderGeometry(0.034, 0.034, 0.008, 24), toon(0xb8d8e4), 0, 0.087, 0, g);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: DOTX(), color: 0xff3030, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); glow.scale.set(0.22, 0.22, 1); glow.position.y = 0.03; g.add(glow); return { g, m, glow }; })();
// ---------- kids ----------
function makeGirl(hairCol, dressCol, skinCol) { const g = grp(scene); const skin = toon(skinCol), hair = toon(hairCol), dress = toon(dressCol), ink = basic(0x05080a);
  const body = grp(g); const dr = add(CONE, dress, 0, 0.55, 0, body); dr.scale.set(0.34, 1.1, 0.3);
  const head = grp(body, 0, 1.28, 0); add(SPH, skin, 0, 0, 0, head).scale.set(0.17, 0.19, 0.17);
  add(CAPS, hair, 0, -0.12, -0.08, head).scale.set(0.17, 0.25, 0.1); add(SPH, hair, 0, 0.07, -0.02, head).scale.set(0.185, 0.16, 0.18);
  for (const s of [-1, 1]) add(CAPS, hair, s * 0.15, -0.16, 0.02, head).scale.set(0.05, 0.22, 0.06);
  const eyes = []; for (const s of [-1, 1]) { const w = add(SPH, basic(0xffffff), s * 0.062, 0.01, 0.15, head); w.scale.set(0.035, 0.04, 0.02); const q = add(SPH, ink, s * 0.062, 0.005, 0.166, head); q.scale.set(0.018, 0.022, 0.01); eyes.push(w, q); }
  const mouth = add(SPH, toon(0x5a1a1a), 0, -0.1, 0.158, head); mouth.scale.set(0.03, 0.03, 0.01);
  const smile = add(new THREE.TorusGeometry(0.03, 0.007, 6, 12, Math.PI), toon(0x5a2a2a), 0, -0.09, 0.162, head); smile.rotation.z = Math.PI;
  const arms = []; for (const s of [-1, 1]) { const pv = grp(body, s * 0.18, 0.98, 0); add(CAPS, skin, 0, -0.2, 0, pv).scale.set(0.04, 0.2, 0.04); pv.rotation.z = s * 0.15; arms.push(pv); }
  g.visible = false; return { g, body, head, eyes, mouth, smile, arms }; }
function makeKid(shirtCol, hairCol, skinCol, capCol) { const g = grp(scene); const skin = toon(skinCol), shirt = toon(shirtCol), pants = toon(0x2a3a5a), ink = basic(0x05080a);
  const body = grp(g); add(CAPS, shirt, 0, 0.68, 0, body).scale.set(0.2, 0.2, 0.15); for (const s of [-1, 1]) { add(CAPS, pants, s * 0.08, 0.26, 0, body).scale.set(0.075, 0.2, 0.075); add(SPH, toon(0x1e1e22), s * 0.08, 0.04, 0.04, body).scale.set(0.07, 0.04, 0.1); }
  const head = grp(body, 0, 1.06, 0); add(SPH, skin, 0, 0, 0, head).scale.set(0.19, 0.2, 0.19);
  const capM = toon(capCol ?? hairCol); const cap = add(new THREE.SphereGeometry(1, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), capM, 0, 0.03, -0.01, head); cap.scale.set(0.2, 0.19, 0.2); if (capCol) { const v = add(CYL, capM, 0, 0.04, 0.17, head); v.scale.set(0.12, 0.015, 0.1); }
  const eyes = []; for (const s of [-1, 1]) { const w = add(SPH, basic(0xffffff), s * 0.07, 0.0, 0.17, head); w.scale.set(0.04, 0.045, 0.02); const q = add(SPH, ink, s * 0.07, -0.005, 0.186, head); q.scale.set(0.02, 0.025, 0.01); eyes.push(w, q); }
  const mouth = add(SPH, toon(0x5a1a1a), 0, -0.1, 0.175, head); mouth.scale.set(0.035, 0.035, 0.012);
  const smile = add(new THREE.TorusGeometry(0.045, 0.01, 6, 12, Math.PI), ink, 0, -0.07, 0.182, head); smile.rotation.z = Math.PI;
  const arms = []; for (const s of [-1, 1]) { const pv = grp(body, s * 0.24, 0.84, 0); add(CAPS, shirt, 0, -0.14, 0, pv).scale.set(0.06, 0.12, 0.06); add(SPH, skin, 0, -0.33, 0, pv).scale.setScalar(0.055); pv.rotation.z = s * 0.12; arms.push(pv); }
  g.visible = false; return { g, body, head, eyes, mouth, smile, arms }; }
/** kid: { pos, yaw, face 'happy'|'scared'|'calm', laugh, headYaw, arms 'forward'|'down' } */
function poseKid(K, p, t) { K.g.visible = true; K.g.position.set(...p.pos); K.g.rotation.set(0, p.yaw ?? 0, 0); const f = p.face ?? "calm", la = p.laugh ? Math.abs(Math.sin(t * 9)) : 0;
  K.head.rotation.set(-la * 0.25 + (p.headPitch ?? 0), p.headYaw ?? 0, 0); K.body.position.y = la * 0.02;
  K.smile.visible = f === "happy"; K.mouth.visible = f !== "happy"; K.mouth.scale.y = f === "scared" ? 0.035 + 0.006 * Math.sin(t * 20) : 0.008;
  const big = f === "scared" ? 1.3 : 1; K.eyes.forEach((e, i) => { if (i % 2 === 0) e.scale.set(0.04 * big, 0.045 * big * (((t * 1000 + i * 700) % 3300) < 110 ? 0.1 : 1), 0.02); });
  K.arms.forEach((a, i) => (a.rotation.x = p.arms === "forward" ? -1.25 : 0)); if (p.talk) { K.smile.visible = false; K.mouth.visible = true; K.mouth.scale.y = 0.01 + 0.022 * Math.abs(Math.sin(t * 13)); } }
const BIA = makeGirl(0x6a3a1e, 0xe87aa0, 0xf0c8a0); BIA.g.scale.setScalar(0.85);
const LUCAS = makeKid(0x3a9a5a, 0x2a1a10, 0xe0b088, 0xe88a2a);
const CAROL = makeKid(0xf2c230, 0x141010, 0xa8704a);
// hands on the glass (follow the glass; one per kid)
const HANDS = [[0xd8343a, 0x9a6440], [0xe87aa0, 0xf0c8a0], [0x3a9a5a, 0xe0b088], [0xf2c230, 0xa8704a]].map(([sl, sk]) => { const g = grp(scene); const s = box(0.06, 0.06, 0.26, toon(sl), 0, 0.13, 0.27, g); s.rotation.x = -0.35; add(SPH, toon(sk), 0, 0.125, 0.11, g).scale.set(0.038, 0.032, 0.045); const fi = add(CAPS, toon(sk), 0, 0.105, 0.055, g); fi.scale.set(0.011, 0.03, 0.011); fi.rotation.x = Math.PI / 2 - 0.5; g.visible = false; return g; });
// ---------- the thing behind them ----------
const SHADE = (() => { const g = grp(scene); const m = toon(0x07080b); add(CAPS, m, 0, 1.2, 0, g).scale.set(0.28, 0.75, 0.2); const head = add(SPH, m, 0, 2.05, 0.02, g); head.scale.set(0.2, 0.24, 0.2);
  for (const s of [-1, 1]) { const a = add(CAPS, m, s * 0.33, 1.05, 0.02, g); a.scale.set(0.06, 0.6, 0.06); a.rotation.z = s * 0.06; }
  const eyes = []; for (const s of [-1, 1]) { add(SPH, basic(0xffffff), s * 0.07, 2.08, 0.19, g).scale.set(0.03, 0.018, 0.01); const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: DOTX(), color: 0xffffff, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending })); gl.scale.set(0.16, 0.12, 1); gl.position.set(s * 0.07, 2.08, 0.2); g.add(gl); eyes.push(gl); }
  g.visible = false; return { g, eyes }; })();
const DUST = (() => { const n = 300, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { pos[i * 3] = (rnd() - 0.5) * 6; pos[i * 3 + 1] = rnd() * 3.0; pos[i * 3 + 2] = (rnd() - 0.5) * 6; } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); const m = new THREE.Points(g, new THREE.PointsMaterial({ map: DOTX(), color: 0xe8e8d8, size: 0.025, transparent: true, opacity: 0.45, depthWrite: false })); m.userData.base = pos.slice(); scene.add(m); return m; })();

// ---------- long-video props ----------
const CHALK = (() => { const [c, g] = cv(1024, 160); g.clearRect(0, 0, 1024, 160); g.fillStyle = "rgba(250,250,245,0.95)"; g.font = "700 104px DejaVu Sans"; g.textBaseline = "middle"; g.fillText("14 / 09 / 1996", 120, 84); const tt = tex(c, false);
  const pv = grp(scene, -1.9, 1.32, -3.41); const m = add(new THREE.PlaneGeometry(3.8, 0.6), new THREE.MeshBasicMaterial({ map: tt, transparent: true, depthWrite: false }), 1.9, 0, 0, pv); pv.visible = false; return { pv, m, tt }; })();
const STUB = add(CYL, basic(0xf4f4ee), 0, 0, 0); STUB.scale.set(0.012, 0.07, 0.012); STUB.rotation.z = 0.9; STUB.visible = false;
const GLASS2 = (() => { const g = grp(scene, 2.6, 0.742, 0.1); add(new THREE.CylinderGeometry(0.034, 0.045, 0.085, 24), new THREE.MeshToonMaterial({ color: 0xcfe8f0, gradientMap: gradMap, transparent: true, opacity: 0.6 }), 0, 0.043, 0, g); add(new THREE.CylinderGeometry(0.034, 0.034, 0.008, 24), toon(0xb8d8e4), 0, 0.087, 0, g);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: DOTX(), color: 0xff3030, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); glow.scale.set(0.24, 0.24, 1); glow.position.y = 0.04; g.add(glow); g.visible = false; return { g, glow }; })();
const SCRAPS = (() => { const g = grp(scene); for (let i = 0; i < 14; i++) { const m = add(new THREE.PlaneGeometry(0.06 + rnd() * 0.08, 0.05 + rnd() * 0.06), toon(0xefe6cf, null, { side: THREE.DoubleSide }), (rnd() - 0.5) * 0.9, 0.004 + i * 0.0004, 1.25 + (rnd() - 0.5) * 0.6, g); m.rotation.x = -Math.PI / 2; m.rotation.z = rnd() * 3; } g.visible = false; return g; })();

const PROF = makeGirl(0x5a5a5e, 0x2a4a3a, 0xd8dce0); PROF.g.scale.setScalar(1.18); PROF.eyes.forEach((m, i) => { if (i % 2 === 0) m.material = basic(0x0a0a0c); else { m.material = basic(0xffffff); m.scale.set(0.006, 0.006, 0.006); m.position.z += 0.006; } });
add(SPH, toon(0x5a5a5e), 0, 0.16, -0.12, PROF.head).scale.set(0.09, 0.08, 0.08);
for (const s of [-1, 1]) add(new THREE.TorusGeometry(0.05, 0.008, 6, 16), basic(0x222222), s * 0.062, 0.01, 0.17, PROF.head);
const PGLOW = new THREE.Sprite(new THREE.SpriteMaterial({ map: DOTX(), color: 0x9ad8ff, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); PGLOW.scale.set(1.4, 2.4, 1); PGLOW.position.y = 0.9; PROF.g.add(PGLOW);
// ---------- long-video props (Sala 13) ----------
const HELENA = makeGirl(0x6a5040, 0x2a4a3a, 0xf0c8a0); HELENA.g.scale.setScalar(1.18); add(SPH, toon(0x6a5040), 0, 0.16, -0.12, HELENA.head).scale.set(0.09, 0.08, 0.08);
for (const s of [-1, 1]) add(new THREE.TorusGeometry(0.05, 0.008, 6, 16), basic(0x222222), s * 0.062, 0.01, 0.17, HELENA.head);
const ZEL = makeKid(0x4a6a8a, 0x9a9a9a, 0xb07850, 0x3a4a5a); ZEL.g.scale.setScalar(1.45);
const BROOM = (() => { const g = grp(scene); add(CYL, toon(0x8a5a32), 0, 0.7, 0, g).scale.set(0.02, 1.4, 0.02); box(0.3, 0.08, 0.06, toon(0x3a3a3a), 0, 0, 0, g); box(0.3, 0.12, 0.04, toon(0xc8a040), 0, -0.1, 0, g); g.visible = false; return g; })();
const TDESK = (() => { const g = grp(scene, 0.2, 0, -2.3); box(1.3, 0.06, 0.65, toon(0x7a5232), 0, 0.74, 0, g); box(1.25, 0.72, 0.05, toon(0x6a4428), 0, 0.02, 0.28, g); for (const s of [-1, 1]) box(0.05, 0.74, 0.6, toon(0x6a4428), s * 0.6, 0, 0, g);
  for (let i = 0; i < 6; i++) { const p = box(0.24, 0.012, 0.32, toon(0xf4f0e6), -0.3 + (i % 2) * 0.02, 0.8 + i * 0.013, 0.02, g); p.rotation.y = (i % 3) * 0.08; } return g; })();
const DIARY = (() => { const g = grp(scene); const [c, x] = cv(512, 640); x.fillStyle = "#f6f1e2"; x.fillRect(0, 0, 512, 640); x.fillStyle = "#7a1a1a"; x.font = "900 34px DejaVu Serif"; x.fillText("DIÁRIO DE CLASSE", 40, 60); x.font = "400 24px DejaVu Serif"; x.fillStyle = "#3a2a2a"; x.fillText("Sala 13  —  1996", 40, 96);
  x.strokeStyle = "rgba(90,120,170,0.5)"; x.lineWidth = 2; const names = ["Ana Paula", "Bruno", "Carla", "Diego", "Elisa", "Fábio", "Gabriela", "Heitor", "Isabel", "João Pedro", "Larissa", "Marcos"];
  x.font = "italic 400 28px DejaVu Serif"; names.forEach((n, i) => { const y = 140 + i * 36; x.beginPath(); x.moveTo(30, y + 8); x.lineTo(482, y + 8); x.stroke(); x.fillStyle = "#2a2a4a"; x.fillText(`${i + 1}. ${n}`, 40, y); x.fillStyle = "#1a5a2a"; x.fillText("P", 440, y); });
  const y = 140 + 12 * 36 + 16; x.fillStyle = "#2a2a4a"; x.font = "italic 700 34px DejaVu Serif"; x.fillText("13. Davi", 40, y); x.strokeStyle = "#c8202a"; x.lineWidth = 5; x.beginPath(); x.ellipse(110, y - 10, 100, 30, 0, 0, 7); x.stroke(); x.strokeStyle = "#2a2a4a"; x.lineWidth = 3; x.strokeRect(420, y - 30, 50, 40);
  const L0 = add(new THREE.PlaneGeometry(0.3, 0.375), toon(0xffffff, tex(c, false)), 0.155, 0, 0, g); const [c2, x2] = cv(64, 80); x2.fillStyle = "#f6f1e2"; x2.fillRect(0, 0, 64, 80); add(new THREE.PlaneGeometry(0.3, 0.375), toon(0xffffff, tex(c2, false)), -0.155, 0, 0, g).rotation.y = 0.12;
  box(0.62, 0.395, 0.01, toon(0x5a1a1a), 0, -0.1975, -0.012, g); g.visible = false; return g; })();
const PADLOCK = (() => { const g = grp(scene, 1.5, 1.05, 3.66); box(0.1, 0.12, 0.05, toon(0xc8a040), 0, -0.06, 0, g); add(new THREE.TorusGeometry(0.035, 0.01, 6, 16, Math.PI), toon(0x9aa0a8), 0, 0.06, 0, g); for (let i = 0; i < 6; i++) { const r = add(new THREE.TorusGeometry(0.03, 0.008, 6, 12), toon(0x9aa0a8), -0.08 - i * 0.045, 0.06 + Math.sin(i) * 0.01, 0, g); r.rotation.y = i % 2 ? Math.PI / 2 : 0; } g.visible = false; return g; })();
const UNDER = (() => { const m = add(new THREE.PlaneGeometry(1.0, 0.06), new THREE.MeshBasicMaterial({ color: 0xfff2c0, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }), 1.1, 0.03, 3.62); return m; })();
