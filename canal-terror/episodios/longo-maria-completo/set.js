// ---------- bedroom at midnight + the world behind the mirror ----------
scene.background = new THREE.Color(0x05070c);
const wpTex = (() => { const [c, g] = cv(256, 256); g.fillStyle = "#3a4a6a"; g.fillRect(0, 0, 256, 256); g.fillStyle = "rgba(255,255,255,0.06)"; for (let x = 0; x < 256; x += 32) for (let y = 0; y < 256; y += 32) { g.beginPath(); g.arc(x + ((y / 32) % 2) * 16, y, 5, 0, 7); g.fill(); } const t = tex(c); t.repeat.set(3, 2); return t; })();
const woodF = (() => { const [c, g] = cv(256, 256); g.fillStyle = "#8a6440"; g.fillRect(0, 0, 256, 256); g.strokeStyle = "#5a4028"; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32, 256); g.stroke(); } const t = tex(c); t.repeat.set(3, 3); return t; })();
const wallM = toon(0xffffff, wpTex), floorM = toon(0xffffff, woodF);
const MZ = (z) => -4 - z;  // mirror plane at z = -2
let FLOOR;
function room(m) { const Z = m ? MZ : (z) => z; const g = grp(scene);
  const fl = add(new THREE.PlaneGeometry(4, 4), floorM, 0, 0, Z(0), g); fl.rotation.x = -Math.PI / 2; if (!m) FLOOR = fl;
  const ce = add(new THREE.PlaneGeometry(4, 4), toon(0x2a3040), 0, 2.8, Z(0), g); ce.rotation.x = Math.PI / 2;
  box(0.1, 2.8, 4, wallM, -2.05, 0, Z(0), g); box(0.1, 2.8, 4, wallM, 2.05, 0, Z(0), g); box(4.2, 2.8, 0.1, wallM, 0, 0, Z(2.05), g);
  // door on the front wall
  box(0.9, 2.05, 0.06, toon(0xe8e0d0), -1.1, 0, Z(2.0), g); add(SPH, toon(0xc8a040), -0.75, 1.0, Z(1.96), g).scale.setScalar(0.04);
  // bed
  box(0.95, 0.35, 1.9, toon(0x6a4428), 1.45, 0, Z(0.9), g); box(0.9, 0.16, 1.85, toon(0xf0ece0), 1.45, 0.35, Z(0.9), g); box(0.92, 0.12, 1.3, toon(0xc8343a), 1.45, 0.5, Z(1.15), g); box(0.6, 0.12, 0.35, toon(0xffffff), 1.45, 0.5, Z(0.15), g); box(0.95, 0.7, 0.08, toon(0x6a4428), 1.45, 0, Z(-0.05), g);
  // window with the moon (right wall)
  add(new THREE.PlaneGeometry(0.9, 1.0), basic(0x1a2a4a), 1.99, 1.7, Z(1.2), g).rotation.y = -Math.PI / 2; add(new THREE.CircleGeometry(0.11, 20), basic(0xf2f0d8), 1.985, 1.95, Z(1.4), g).rotation.y = -Math.PI / 2;
  for (const [h, w, y, z] of [[0.06, 1.0, 2.2, 0], [0.06, 1.0, 1.2, 0], [1.0, 0.06, 1.7, -0.47], [1.0, 0.06, 1.7, 0.47], [1.0, 0.04, 1.7, 0]]) box(0.05, h, w, toon(0xe8e0d0), 1.98, y - h / 2, Z(1.2 + z), g);
  // poster + shelf on the left wall
  add(new THREE.PlaneGeometry(0.6, 0.8), toon(0x2a8a6a), -1.99, 1.7, Z(0.4), g).rotation.y = Math.PI / 2; box(0.25, 0.04, 0.8, toon(0x8a6440), -1.88, 1.1, Z(1.0), g);
  for (let i = 0; i < 5; i++) box(0.18, 0.22 + (i % 2) * 0.05, 0.06, toon([0xe5323f, 0x2d6fd0, 0xf2c230, 0x3a9a5a, 0xe88a2a][i]), -1.88, 1.14, Z(0.75 + i * 0.1), g);
  // small table with the candle in front of the mirror
  box(0.5, 0.04, 0.35, toon(0x6a4428), 0.35, 0.72, Z(-1.65), g); for (const [a, b] of [[-0.2, -0.14], [0.2, -0.14], [-0.2, 0.14], [0.2, 0.14]]) box(0.04, 0.72, 0.04, toon(0x4a3020), 0.35 + a, 0, Z(-1.65 + b), g);
  add(CYL, toon(0xf2eee0), 0.35, 0.82, Z(-1.65), g).scale.set(0.035, 0.16, 0.035);
  const fl2 = grp(g, 0.35, 0.9, Z(-1.65)); const flame = add(SPH, basic(0xffc860), 0, 0.04, 0, fl2); flame.scale.set(0.022, 0.05, 0.022); const L0 = new THREE.PointLight(0xffa860, 0, 4.5, 1.4); L0.position.set(0.35, 1.05, Z(-1.65) + (m ? -0.15 : 0.15)); scene.add(L0);
  const ceilLamp = new THREE.PointLight(0xfff0d8, 0, 6, 1.2); ceilLamp.position.set(0, 2.6, Z(0)); scene.add(ceilLamp); add(SPH, basic(0xfff4e0), 0, 2.74, Z(0), g).scale.set(0.18, 0.06, 0.18);
  return { g, flame: fl2, L0, ceilLamp }; }
const REAL = room(false), MIRR = room(true);
// back wall with the mirror opening (x -0.5..0.5, y 0.35..2.15)
for (const [w, h, x, y] of [[1.5, 2.8, -1.25, 0], [1.5, 2.8, 1.25, 0], [1.0, 0.35, 0, 0], [1.0, 0.65, 0, 2.15]]) box(w, h, 0.08, wallM, x, y, -2.0);
for (const [w, h, x, y] of [[1.14, 0.07, 0, 0.31], [1.14, 0.07, 0, 2.15], [0.07, 1.9, -0.535, 0.3], [0.07, 1.9, 0.535, 0.3]]) box(w, h, 0.1, toon(0x8a5a2a), x, y, -1.96);
const GLASS = add(new THREE.PlaneGeometry(1.0, 1.8), new THREE.MeshBasicMaterial({ color: 0x9ab8d0, transparent: true, opacity: 0.1, depthWrite: false }), 0, 1.25, -2.0);
const TOP = 0;
