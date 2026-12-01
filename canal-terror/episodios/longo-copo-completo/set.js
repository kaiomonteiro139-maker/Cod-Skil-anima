// ---------- empty classroom during a rainy recess ----------
scene.background = new THREE.Color(0x0a1014);
const plankTex = (() => { const [c, g] = cv(256, 256); g.fillStyle = "#9a7a58"; g.fillRect(0, 0, 256, 256); g.strokeStyle = "#6a5038"; g.lineWidth = 4; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(0, i * 32); g.lineTo(256, i * 32); g.stroke(); } for (let i = 0; i < 30; i++) { g.fillStyle = "rgba(60,40,20,0.12)"; g.fillRect(rnd() * 256, rnd() * 256, 30 + rnd() * 60, 3); } const t = tex(c); t.repeat.set(4, 4); return t; })();
const FLOOR = add(new THREE.PlaneGeometry(10, 8), toon(0xffffff, plankTex), 0, 0, 0); FLOOR.rotation.x = -Math.PI / 2;
const wallM = toon(0xd8d4b8), lowM = toon(0x5a7a8a);
box(10, 3.2, 0.2, wallM, 0, 0, -3.6); box(10, 3.2, 0.2, wallM, 0, 0, 3.6); box(0.2, 3.2, 8, wallM, -4, 0, 0); box(0.2, 3.2, 8, wallM, 4, 0, 0);
box(10, 1.0, 0.22, lowM, 0, 0, -3.6); box(10, 1.0, 0.22, lowM, 0, 0, 3.6); box(0.22, 1.0, 8, lowM, -4, 0, 0); box(0.22, 1.0, 8, lowM, 4, 0, 0);
const CEIL = add(new THREE.PlaneGeometry(10, 8), toon(0x8a8a7a), 0, 3.2, 0); CEIL.rotation.x = Math.PI / 2;
// chalkboard on the front wall
(() => { const [c, g] = cv(1024, 384); g.fillStyle = "#2f4a3a"; g.fillRect(0, 0, 1024, 384); g.fillStyle = "rgba(240,240,230,0.85)"; g.font = "700 56px DejaVu Sans"; g.fillText("Ciências  -  14/09", 60, 90); g.font = "400 42px DejaVu Sans"; g.fillText("O ciclo da água:", 60, 170); g.fillText("evaporação → chuva", 90, 230); g.strokeStyle = "rgba(240,240,230,0.25)"; g.lineWidth = 30; g.beginPath(); g.moveTo(600, 260); g.lineTo(950, 300); g.stroke();
  box(4.2, 1.6, 0.1, toon(0x6a4a30), 0, 0.95, -3.48); add(new THREE.PlaneGeometry(4.0, 1.4), toon(0xffffff, tex(c, false)), 0, 1.75, -3.42); })();
// windows on the left wall (grey rainy sky)
for (const z of [-2, 0, 2]) { add(new THREE.PlaneGeometry(1.4, 1.2), basic(0x7a8a9a), -3.88, 1.9, z).rotation.y = Math.PI / 2; for (const [h, w, y, zz] of [[0.08, 1.5, 2.52, 0], [0.08, 1.5, 1.28, 0], [1.3, 0.08, 1.9, -0.72], [1.3, 0.08, 1.9, 0.72], [1.2, 0.05, 1.9, 0]]) box(0.06, h, w, toon(0xf2f0e6), -3.86, y - h / 2, z + zz); }
// back door (behind the kids) — dark open doorway
const DOOR = (() => { const g = grp(scene, 1.1, 0, 3.48); add(new THREE.PlaneGeometry(1.05, 2.35), basic(0x020304), 0, 1.175, -0.02, g).rotation.y = Math.PI; for (const [w, h, x, y] of [[0.1, 2.45, -0.58, 0], [0.1, 2.45, 0.58, 0], [1.26, 0.1, 0, 2.35]]) box(w, h, 0.12, toon(0x6a4a30), x, y, -0.05, g); const leaf = grp(g, -0.53, 0, -0.06); box(1.0, 2.3, 0.05, toon(0x8a6a48), 0.5, 0, 0, leaf); leaf.rotation.y = 1.9; g.userData.leaf = leaf; return g; })();
// desks + chairs
const deskM = toon(0xc8a878), legM = toon(0x4a4a50), seatM = toon(0x3a6a9a);
function desk(x, z, r = 0) { const g = grp(scene, x, 0, z); g.rotation.y = r; box(0.7, 0.04, 0.5, deskM, 0, 0.7, 0, g); for (const [a, b] of [[-0.3, -0.2], [0.3, -0.2], [-0.3, 0.2], [0.3, 0.2]]) box(0.04, 0.7, 0.04, legM, a, 0, b, g); return g; }
function chair(x, z, r = 0) { const g = grp(scene, x, 0, z); g.rotation.y = r; box(0.4, 0.04, 0.4, seatM, 0, 0.42, 0, g); box(0.4, 0.4, 0.04, seatM, 0, 0.5, 0.2, g); for (const [a, b] of [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]]) box(0.03, 0.42, 0.03, legM, a, 0, b, g); return g; }
for (const x of [-2.6, -1.3, 1.3, 2.6]) for (const z of [-2.3, -1.2, 1.4, 2.5]) { desk(x, z); chair(x, z + 0.45, (rnd() - 0.5) * 0.5); }
for (const x of [-2.6, 2.6]) { desk(x, 0.1); chair(x, 0.55); }
// the game desk: two desks pushed together
const GAME = grp(scene); box(1.3, 0.04, 0.8, deskM, 0, 0.7, 0, GAME); for (const [a, b] of [[-0.6, -0.35], [0.6, -0.35], [-0.6, 0.35], [0.6, 0.35]]) box(0.04, 0.7, 0.04, legM, a, 0, b, GAME);
const TOP = 0.742;
// fluorescent tubes
const TUBES = [-1.5, 1.5].map((z) => { const m = box(1.6, 0.06, 0.18, new THREE.MeshBasicMaterial({ color: 0xe8fff0 }), 0, 3.12, z); const L0 = new THREE.PointLight(0xe8f4ff, 1.6, 8, 1.3); L0.position.set(0, 2.9, z); scene.add(L0); return { m, L0 }; });
