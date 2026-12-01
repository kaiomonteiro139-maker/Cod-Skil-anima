// Longo — "O Jogo do Copo: a história completa" (16:9, 24 fps). Continua o Short #2.
export const FPS = 24;
export const TAIL = 12;
export const TOTAL = Math.round((VEND + TAIL) * FPS);
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = (x) => 0.5 - 0.5 * Math.cos(Math.PI * cl(x));
const lerp = (a, b, t) => a + (b - a) * t;
const L3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const lin = (t, a, b) => cl((t - a) / (b - a));
const push = (t, t0, t1, pA, lA, pB, lB, fA = 40, fB = fA) => { const u = ease((t - t0) / (t1 - t0)); return { pos: L3(pA, pB, u), look: L3(lA, lB, u), fov: lerp(fA, fB, u) }; };
const SH = []; const shot = (t0, fn) => SH.push({ t0, fn });
const T = 0.742, BW = 0.9, BD = 0.56;
const LAY = (() => { const m = { SIM: [0.17, 0.15], "NÃO": [0.83, 0.15], ADEUS: [0.5, 0.9] }; "ABCDEFGHI".split("").forEach((ch, i) => (m[ch] = [0.1 + i * 0.1, 0.36])); "JKLMNOPQR".split("").forEach((ch, i) => (m[ch] = [0.1 + i * 0.1, 0.54])); "STUVWXYZ".split("").forEach((ch, i) => (m[ch] = [0.15 + i * 0.1, 0.72])); return m; })();
const LP = (k) => { const [u, v] = LAY[k]; return [(u - 0.5) * BW, (v - 0.5) * BD]; };
// ---- glass keyframes [time, pos, hold]
const K = [];
const key = (t, p) => K.push([t, p]);
const spell = (word, t0, t1) => { const n = word.length, d = (t1 - t0) / n; for (let i = 0; i < n; i++) key(t0 + (i + 0.6) * d, LP(word[i])); return { t0, d, n }; };
key(0, LP("S"));
const tCol = wt("colocar", L.L8), tFug = wt("fugiu", L.L8);
key(tCol, LP("S")); key(tFug + 0.3, [0.2, -0.05]); key(L.L9, [0.25, 0.0]);
const tCor = wt("correu", L.L9), tQua = wt("quatro", L.L9), tFica = wt("fica", L.L9);
[[-0.3, 0.1], [0.1, -0.15], [0.3, 0.12], [-0.2, -0.1], [0.05, 0.15], [0.32, -0.08]].forEach((p, i) => key(tCor + 0.3 + i * (tQua - tCor - 0.3) / 6, p));
const SP1 = spell("FICA", tQua, tFica + 0.15);
const tDir = wt("direto", L.L14), tNao = wt("não", L.L14); key(tDir - 0.1, LP("A")); key(tNao + 0.1, LP("NÃO"));
const tLet = wt("letra", L.L16), tLuc = wt("lucas", L.L16); key(tLet - 0.2, LP("NÃO"));
const SP2 = spell("LUCAS", tLet, tLuc + 0.1);
const tPar = wt("parou", L.L19); key(tPar - 0.6, LP("S")); key(tPar - 0.1, [0.42 * 0 + 0.06, 0.05]);
const tDes = wt("deslizou", L.L21), tAde = wt("adeus", L.L21); key(tDes, [0.06, 0.05]); key(tAde + 0.2, LP("ADEUS"));
K.sort((a, b) => a[0] - b[0]);
function glassAt(t) { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const [t0, p0] = K[i - 1], [t1, p1] = K[i]; return L3(p0, p1, ease(lin(t, t0, t1 - 0.05))); } return K[K.length - 1][1]; }
const spelled = (sp, t) => (t < sp.t0 ? 0 : Math.min(sp.n, Math.floor((t - sp.t0) / sp.d + 0.6)));
// ---- people
const NAR = (f, arms = "forward", x = {}) => ({ pos: [0, 0, 0.62], yaw: Math.PI, face: f, arms, scale: 0.62, headPitch: arms === "forward" ? 0.35 : 0, ...x });
const BIAp = (f, x = {}) => ({ pos: [-0.75, 0, 0], yaw: Math.PI / 2, face: f, arms: "forward", ...x });
const LUCp = (f, x = {}) => ({ pos: [0.75, 0, 0], yaw: -Math.PI / 2, face: f, arms: "forward", ...x });
const CARp = (f, x = {}) => ({ pos: [0, 0, -0.62], yaw: 0, face: f, arms: "forward", ...x });
const kids = (f, x = {}) => ({ guy: NAR(f), bia: BIAp(f), lucas: LUCp(f, { arms: "down" }), carol: CARp(f), ...x });
const NOB = { guy: null, bia: null, lucas: null, carol: null };
const SH_DOOR = [1.1, 0, 3.35], SH_BACK = [0.05, 0, 1.2];
const top = (g, h = 0.62, z = 0.3, fov = 40) => ({ pos: [g[0] * 0.5, T + h, g[1] * 0.5 + z], look: [g[0] * 0.7, T, g[1] * 0.7], fov });
const H3 = [1, 1, 0, 1], H4 = [1, 1, 1, 1];
const DARK = 0.12;
export function build() {
  // ---- recap: ATRÁS
  shot(0, (t) => ({ light: 0.45, flicker: 1, red: 0.2, glow: 0.4, glass: glassAt(t), hands: H3, ...NOB, cam: push(t, 0, 2.6, [0.05, T + 0.5, 0.32], [-0.05, T, 0.05], [0.04, T + 0.42, 0.26], [0, T, 0.08], 40, 38) }));
  shot(2.6, (t) => ({ light: 0.4, flicker: 1, red: 0.22, glass: glassAt(t), hands: H3, ...kids("scared", { guy: NAR("scared", "down"), carol: null }), shade: { pos: SH_DOOR, k: 1 }, cam: push(t, 2.6, L.L2, [-0.35, 1.05, -0.9], [0.45, 1.4, 2.0], [-0.3, 1.07, -0.75], [0.45, 1.42, 2.0], 42, 40) }));
  // ---- narrator talks to you
  shot(L.L2, (t) => ({ light: 0.4, flicker: 0, red: 0.15, glass: glassAt(t), hands: H3, ...kids("scared"), shade: { pos: SH_DOOR, k: 1 }, cam: push(t, L.L2, L.L3, [-2.9, 2.2, 2.6], [0.2, 0.9, 0.4], [-2.4, 2.0, 2.9], [0.4, 0.9, 0.6], 40, 38) }));
  // ---- lights go out
  const tApa = wt("apagaram", L.L3);
  shot(L.L3, (t) => ({ light: t < tApa ? 0.6 : DARK, flicker: t < tApa ? 1 : 0, glass: glassAt(t), glow: t > tApa ? 0.25 : 0, hands: H3, ...kids("scared"), shade: { pos: SH_DOOR, k: t < tApa ? 1 : 0.6 }, shake: t > tApa && t < tApa + 0.4 ? 0.6 : 0, cam: push(t, L.L3, L.L4, [2.9, 2.6, -2.6], [0, 0.8, 0.3], [2.6, 2.5, -2.3], [0, 0.8, 0.3], 42, 40) }));
  // ---- cold breath on the neck
  shot(L.L4, (t) => { const u = ease(lin(t, L.L4, wt("respirando", L.L4))); return { light: DARK, red: 0.18, glass: glassAt(t), glow: 0.2, hands: H3, ...kids("scared", { carol: null, guy: NAR("scared", "forward", { headPitch: 0.1 }) }), shade: { pos: L3(SH_DOOR, SH_BACK, u), k: 1 }, cam: push(t, L.L4, L.L5, [0.05, 1.1, -0.45], [0, 1.15, 0.7], [0.03, 1.12, -0.25], [0, 1.2, 0.7], 40, 34) }; });
  // ---- Carol and the rule
  shot(L.L5, (t) => ({ light: DARK, red: 0.12, glass: glassAt(t), glow: 0.2, hands: H3, ...kids("scared", { guy: null, carol: CARp("scared", { talk: t > E.L5 }) }), shade: { pos: SH_BACK, k: 0.9 }, cam: push(t, L.L5, wt("ninguém", L.L6), [0.3, 1.15, 0.45], [0, 1.0, -0.62], [0.25, 1.12, 0.3], [0, 1.02, -0.62], 38, 34) }));
  shot(wt("ninguém", L.L6) - 0.1, (t) => ({ light: DARK, red: 0.12, glass: glassAt(t), glow: 0.3, hands: H3, ...NOB, cam: push(t, wt("ninguém", L.L6) - 0.1, L.L7, [0.05, T + 0.45, 0.45], [0, T, 0.05], [0.0, T + 0.4, 0.42], [0, T, 0.2], 40, 36) }));
  // ---- "and Lucas had taken his finger off"
  shot(L.L7, (t) => ({ light: DARK, red: 0.15, glass: glassAt(t), glow: 0.2, hands: H3, ...kids("scared", { guy: null }), cam: push(t, L.L7, L.L8, [0.1, 1.12, 0.35], [0.75, 1.0, 0], [0.18, 1.1, 0.3], [0.75, 1.02, 0], 36, 32) }));
  // ---- the glass runs away from his finger
  shot(L.L8, (t) => ({ light: DARK, red: 0.15, glass: glassAt(t), glow: 0.3, hands: [1, 1, t > tCol ? 1 : 0, 1], lift: [0, 0, 0.6 + 0.3 * Math.sin(t * 3), 0], ...NOB, cam: top(glassAt(t), 0.7, 0.35) }));
  shot(L.L9, (t) => { const k = spelled(SP1, t); return { light: DARK, flicker: t < tQua ? 1 : 0, red: 0.18 + 0.04 * k, glass: glassAt(t), glow: 0.3 + 0.2 * Math.sin(t * 9), hands: H3, ...NOB, cam: top([0, 0], 0.85, 0.32), word: k ? "FICA".slice(0, k) : null, wordRed: k === 4 }; });
  // ---- the door slams
  const tBat = wt("bateu", L.L10);
  shot(L.L10, (t) => ({ light: DARK, red: 0.15, glass: glassAt(t), hands: H3, ...kids("scared"), door: t < tBat ? 1.9 : lerp(1.9, 0, ease(lin(t, tBat, tBat + 0.25))), shake: t > tBat + 0.2 && t < tBat + 0.7 ? 1 : 0, cam: push(t, L.L10, L.L11, [-0.6, 1.3, -1.4], [0.9, 1.1, 3.3], [-0.5, 1.3, -1.2], [1.0, 1.1, 3.3], 42, 38) }));
  // ---- the chalk writes by itself
  const tEsc = wt("escrever", L.L11);
  shot(L.L11, (t) => ({ light: DARK, red: 0.12, glass: glassAt(t), hands: H3, ...kids("scared"), door: 0, chalk: ease(lin(t, tEsc, E.L12)) * 0.999 + (t > E.L12 ? 0.001 : 0), cam: push(t, L.L11, L.L13, [0.25, 1.5, -0.2], [0, 1.6, -3.4], [0.1, 1.45, -0.55], [0, 1.45, -3.4], 44, 42) }));
  // ---- Bia asks; NÃO
  shot(L.L13, (t) => ({ light: DARK, red: 0.12, glass: glassAt(t), glow: 0.2, hands: H3, ...kids("scared", { guy: null }), bia: BIAp("scared", { talk: 1 }), door: 0, chalk: 1, cam: push(t, L.L13, L.L14, [0.0, 1.18, 0.5], [-0.75, 1.02, 0], [-0.08, 1.16, 0.4], [-0.75, 1.04, 0], 36, 32) }));
  shot(L.L14, (t) => ({ light: DARK, red: 0.2, glass: glassAt(t), glow: 0.45, hands: H3, ...NOB, cam: top([0.2, -0.1], 0.6, 0.3) }));
  // ---- "what do you want?" — LUCAS
  shot(L.L15, (t) => ({ light: DARK, red: 0.12, glass: glassAt(t), glow: 0.2, hands: H3, ...kids("scared", { carol: null }), door: 0, chalk: 1, cam: push(t, L.L15, L.L16, [0.05, 1.12, -0.4], [0, 1.15, 0.62], [0.03, 1.13, -0.25], [0, 1.16, 0.62], 38, 34) }));
  shot(L.L16, (t) => { const k = spelled(SP2, t); return { light: DARK, red: 0.18 + 0.04 * k, glass: glassAt(t), glow: 0.35 + 0.25 * Math.sin(t * 7), hands: H3, ...NOB, shake: t > tLuc && t < tLuc + 0.5 ? 0.6 : 0, cam: top([0, 0.05], 0.85, 0.32), word: k ? "LUCAS".slice(0, k) : null, wordRed: k === 5 }; });
  // ---- everyone looks at Lucas
  shot(L.L17, (t) => ({ light: DARK, red: 0.12, glass: glassAt(t), hands: H3, guy: NAR("scared", "forward", { headYaw: -0.9 }), bia: BIAp("scared", { headYaw: 0 }), carol: CARp("scared", { headYaw: 1.1 }), lucas: LUCp("scared", { arms: "down" }), door: 0, chalk: 1,
    cam: t < wt("ele", L.L17 + 1) ? push(t, L.L17, L.L18, [-1.9, 1.5, 1.4], [0.3, 0.9, 0], [-1.7, 1.45, 1.2], [0.4, 0.9, 0], 40, 38) : push(t, L.L17, L.L18, [0.1, 1.12, 0.35], [0.75, 1.0, 0], [0.18, 1.1, 0.3], [0.75, 1.02, 0], 34, 32) }));
  // ---- he puts his finger back; everything stops
  const tVol = wt("volta", L.L18);
  shot(L.L18, (t) => ({ light: DARK, red: 0.12, glass: glassAt(t), glow: 0.3, hands: [1, 1, ease(lin(t, tVol - 0.8, tVol + 0.2)), 1], lift: [0, 0, 1 - ease(lin(t, tVol - 0.8, tVol + 0.2)), 0], ...NOB, cam: { pos: [LP("S")[0] + 0.32, T + 0.3, LP("S")[1] + 0.25], look: [LP("S")[0], T + 0.03, LP("S")[1]], fov: 40 } }));
  const tFri = wt("frio", L.L19);
  shot(L.L19, (t) => ({ light: t < tFri ? DARK : lerp(DARK, 0.3, lin(t, tFri, tFri + 1)), red: 0.12 * (1 - lin(t, tFri, tFri + 1)), glass: glassAt(t), hands: H4, ...kids("scared", { lucas: LUCp("scared") }), shade: { pos: SH_BACK, k: 1 - lin(t, tFri, tFri + 0.8) }, door: 0, chalk: 1, cam: push(t, L.L19, L.L20, [-2.0, 1.9, 2.0], [0, 0.85, 0], [-1.6, 1.7, 1.6], [0, 0.85, 0], 40, 38) }));
  // ---- goodbye
  shot(L.L20, (t) => ({ light: 0.3, glass: glassAt(t), hands: H4, ...kids("calm", { lucas: LUCp("scared"), guy: null, carol: CARp("calm", { talk: t > wt("agora", L.L20) }) }), door: 0, chalk: 1, cam: push(t, L.L20, L.L21, [0.3, 1.15, 0.45], [0, 1.0, -0.62], [0.25, 1.12, 0.3], [0, 1.02, -0.62], 38, 34) }));
  shot(L.L21, (t) => ({ light: 0.3, glass: glassAt(t), glow: 0, hands: H4, ...NOB, cam: top([0, 0.1], 0.75, 0.32) }));
  // ---- lights back, bell, door open
  const tVolt = wt("voltaram", L.L22), tAbe = wt("aberta", L.L22);
  shot(L.L22, (t) => ({ light: t < tVolt ? 0.3 : 1, glass: glassAt(t), hands: t < tVolt + 1 ? H4 : null, ...kids(t < tVolt + 1 ? "scared" : "calm", t < tVolt + 1 ? {} : { guy: NAR("calm", "down"), bia: BIAp("calm", { arms: "down" }), lucas: LUCp("calm", { arms: "down" }), carol: CARp("calm", { arms: "down" }) }), door: t < tAbe - 0.6 ? 0 : lerp(0, 1.9, ease(lin(t, tAbe - 0.6, tAbe + 0.4))), chalk: t < tVolt ? 1 : 0, cam: push(t, L.L22, L.L23, [-0.6, 1.4, -1.4], [0.9, 1.1, 3.0], [-0.5, 1.5, -1.6], [0.6, 1.0, 2.5], 42, 44) }));
  // ---- torn paper
  shot(L.L23, (t) => ({ light: 1, board: 0, scraps: 1, guy: NAR("calm", "down", { pos: [0.6, 0, 1.8] }), bia: BIAp("calm", { arms: "down", pos: [0.9, 0, 2.3], yaw: Math.PI }), lucas: LUCp("calm", { arms: "down", pos: [1.3, 0, 2.0], yaw: Math.PI }), carol: CARp("calm", { arms: "down", pos: [0.3, 0, 2.4], yaw: Math.PI }), cam: push(t, L.L23, L.L24, [-1.5, 1.05, 0.5], [0.4, 0.45, 1.6], [-1.35, 1.1, 0.35], [0.5, 0.6, 1.9], 42, 40) }));
  // ---- next day: a glass on Lucas's desk
  const tNin = wt("ninguém", L.L24);
  shot(L.L24, (t) => ({ light: 1.15, board: 0, ...NOB, glass2: 1, glass2glow: t > tNin ? 0.25 * lin(t, tNin, tNin + 1) : 0, cam: push(t, L.L24, L.L25, [0.3, 1.7, -1.6], [2.6, 0.75, 0.1], [1.7, 1.15, -0.6], [2.6, 0.76, 0.1], 42, 36) }));
  shot(L.L25, (t) => { const end = VEND + TAIL; return { light: t > E.L25 - 1.8 ? 0.8 : 1.1, flicker: t > E.L25 - 1.8 && t < E.L25 - 1.0 ? 1 : 0, board: 0, ...NOB, glass2: 1, glass2glow: 0.25, shade: t > E.L25 - 1.2 ? { pos: SH_DOOR, k: lin(t, E.L25 - 1.2, E.L25 + 0.6) * 0.9 } : null,
    cam: t < E.L25 - 1.2 ? push(t, L.L25, E.L25 - 1.2, [1.7, 1.15, -0.6], [2.6, 0.76, 0.1], [2.15, 0.95, -0.25], [2.6, 0.77, 0.1], 36, 32) : push(t, E.L25 - 1.2, end, [2.2, 1.3, -0.9], [1.1, 1.4, 3.3], [2.0, 1.32, -0.6], [1.1, 1.5, 3.3], 40, 36) }; });
  SH.sort((a, b) => a.t0 - b.t0);
}
build();
export function stateAt(t) { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1].t0) i++; const st = { a: SH[i].fn(t) };
  st.tags = []; if (t < 2.6) st.tags.push({ text: "ATRÁS", k: 1, sz: 1.6, y: 0.18, bg: "#e5323f" });
  if (st.a.word) st.tags.push({ text: st.a.word, k: 1, sz: 1.6, y: 0.18, bg: st.a.wordRed ? "#e5323f" : "#ffd23f" });
  if (t > VEND + 0.3) st.tags.push({ text: "🔔 INSCREVA-SE NO CANAL", k: lin(t, VEND + 0.3, VEND + 0.6), sz: 1.3, y: 0.16, bg: "#e5323f" });
  st.dark = Math.max(st.a.dark ?? 0, t > VEND + 1 ? 0.45 : 0, t > TOTAL / FPS - 0.5 ? lin(t, TOTAL / FPS - 0.5, TOTAL / FPS) : 0); return st; }
