function DOTX() { const [c, g] = cv(64, 64); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return tex(c, false); }
const FGLOW = [REAL, MIRR].map((R) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: DOTX(), color: 0xffa040, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending })); s.scale.set(0.35, 0.35, 1); s.position.y = 0.05; R.flame.add(s); return s; });
let REFL = null;
// the eyes in the black phone screen
const PHONE = (() => { const g = grp(scene, 60, 1.5, 0); for (const s of [-1, 1]) { const e = add(SPH, basic(0xffffff), s * 0.11, 0, 0, g); e.scale.set(0.035, 0.022, 0.01); const gl = new THREE.Sprite(new THREE.SpriteMaterial({ map: DOTX(), color: 0xd0e8ff, transparent: true, opacity: 0.6, depthWrite: false, blending: THREE.AdditiveBlending })); gl.scale.set(0.22, 0.16, 1); gl.position.set(s * 0.11, 0, 0.02); g.add(gl); } g.visible = false; return g; })();
// ---------- long-video props ----------
const CRACK = (() => { const [c, g] = cv(256, 512); g.clearRect(0, 0, 256, 512); g.strokeStyle = "rgba(235,245,255,0.9)"; g.lineWidth = 3; const cx = 150, cy = 210;
  for (let k = 0; k < 11; k++) { let x = cx, y = cy; const a = k / 11 * 6.28 + rnd() * 0.4; g.beginPath(); g.moveTo(x, y); for (let s = 0; s < 6; s++) { x += Math.cos(a + (rnd() - 0.5) * 0.8) * (25 + rnd() * 25); y += Math.sin(a + (rnd() - 0.5) * 0.8) * (25 + rnd() * 25); g.lineTo(x, y); } g.stroke(); }
  for (const r of [30, 60]) { g.beginPath(); for (let k = 0; k <= 12; k++) { const a = k / 12 * 6.28; const rr2 = r * (0.8 + rnd() * 0.4); g.lineTo(cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2); } g.stroke(); }
  const m = add(new THREE.PlaneGeometry(1.0, 1.8), new THREE.MeshBasicMaterial({ map: tex(c, false), transparent: true, opacity: 0, depthWrite: false }), 0, 1.25, -1.995); return m; })();
function makeGirl(hairCol, dressCol, skinCol) { const g = grp(scene); const skin = toon(skinCol), hair = toon(hairCol), dress = toon(dressCol), ink = basic(0x05080a);
  const body = grp(g); add(CONE, dress, 0, 0.55, 0, body).scale.set(0.34, 1.1, 0.3);
  const head = grp(body, 0, 1.28, 0); add(SPH, skin, 0, 0, 0, head).scale.set(0.17, 0.19, 0.17);
  add(CAPS, hair, 0, -0.12, -0.08, head).scale.set(0.17, 0.25, 0.1); add(SPH, hair, 0, 0.07, -0.02, head).scale.set(0.185, 0.16, 0.18);
  for (const s of [-1, 1]) { add(SPH, basic(0xffffff), s * 0.062, 0.01, 0.15, head).scale.set(0.035, 0.04, 0.02); add(SPH, ink, s * 0.062, 0.005, 0.166, head).scale.set(0.018, 0.022, 0.01); }
  const smile = add(new THREE.TorusGeometry(0.03, 0.007, 6, 12, Math.PI), toon(0x5a2a2a), 0, -0.09, 0.162, head); smile.rotation.z = Math.PI;
  const arms = []; for (const s of [-1, 1]) { const pv = grp(body, s * 0.18, 0.98, 0); add(CAPS, skin, 0, -0.2, 0, pv).scale.set(0.04, 0.2, 0.04); pv.rotation.z = s * 0.15; arms.push(pv); }
  g.visible = false; return { g, body, head, arms }; }
const MOM = makeGirl(0x2a1a14, 0x2a8a8a, 0x9a6440); MOM.g.scale.setScalar(1.15);
const COVER = box(0.94, 0.16, 1.05, toon(0xc8343a), 1.45, 0.52, 1.0); COVER.visible = false;
const NOTE = (() => { const g = grp(scene); const [c, x] = cv(512, 360); x.fillStyle = "#f8f6ee"; x.fillRect(0, 0, 512, 360); x.strokeStyle = "rgba(90,130,200,0.5)"; x.lineWidth = 2; for (let y = 60; y < 360; y += 40) { x.beginPath(); x.moveTo(0, y); x.lineTo(512, y); x.stroke(); }
  x.strokeStyle = "rgba(220,60,60,0.6)"; x.beginPath(); x.moveTo(60, 0); x.lineTo(60, 360); x.stroke(); x.save(); x.translate(512, 0); x.scale(-1, 1); x.fillStyle = "#1a2a6a"; x.font = "italic 400 34px DejaVu Serif";
  ["Lição de casa", "O ciclo da água começa", "quando o sol esquenta", "a água dos rios e mares.", "Ela sobe e vira nuvem."].forEach((s, i) => x.fillText(s, 80, 50 + i * 40)); x.restore();
  add(new THREE.PlaneGeometry(0.5, 0.35), toon(0xffffff, tex(c, false)), 0, 0.002, 0, g).rotation.x = -Math.PI / 2; const pen = add(CYL, toon(0xf2c230), 0.15, 0.02, 0.05, g); pen.scale.set(0.008, 0.18, 0.008); pen.rotation.set(Math.PI / 2, 0, 0.7);
  g.position.set(1.45, 0.69, 0.9); g.rotation.y = 0.15; g.visible = false; return g; })();
