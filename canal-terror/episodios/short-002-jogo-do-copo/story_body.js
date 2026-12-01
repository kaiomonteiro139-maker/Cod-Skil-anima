// Shot plan — Short #2 "O Jogo do Copo" (relato de testemunha). Hook at frame 0.
export const FPS = 30;
export const TOTAL = Math.round((VEND + 2.4) * FPS);
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = (x) => 0.5 - 0.5 * Math.cos(Math.PI * cl(x));
const lerp = (a, b, t) => a + (b - a) * t;
const L3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const lin = (t, a, b) => cl((t - a) / (b - a));
const push = (t, t0, t1, pA, lA, pB, lB, fA = 45, fB = fA) => { const u = ease((t - t0) / (t1 - t0)); return { pos: L3(pA, pB, u), look: L3(lA, lB, u), fov: lerp(fA, fB, u) }; };
const SH = []; const shot = (t0, fn) => SH.push({ t0, fn });
const T = 0.742, BW = 0.9, BD = 0.56;
const LAY = (() => { const m = { SIM: [0.17, 0.15], "NÃO": [0.83, 0.15], ADEUS: [0.5, 0.9] }; "ABCDEFGHI".split("").forEach((ch, i) => (m[ch] = [0.1 + i * 0.1, 0.36])); "JKLMNOPQR".split("").forEach((ch, i) => (m[ch] = [0.1 + i * 0.1, 0.54])); "STUVWXYZ".split("").forEach((ch, i) => (m[ch] = [0.15 + i * 0.1, 0.72])); return m; })();
const LP = (k) => { const [u, v] = LAY[k]; return [(u - 0.5) * BW, (v - 0.5) * BD]; };
const C0 = [0, 0.02];
// times
const tPapel = wt("papel", L.L2), tVir = wt("virado", L.L2), tQua = L.L3, tBia = wt("bia", L.L3), tPerg = wt("perguntou", L.L3), tAnd = wt("andou", L.L4), tSim = wt("sim", L.L4), tLuc5 = wt("lucas", L.L5), tTir = wt("tirou", L.L6), tCont = wt("continuou", L.L7), tAtr = wt("atrás", L.L8), tCor = wt("coragem", L.L9);
const SPELL = ["A", "T", "R", "A", "S"], tL0 = wt("letra", L.L8) - 0.1, dL = (tAtr - 0.15 - tL0) / 5;
// glass path
function glassAt(t) {
  if (t < L.L2) { const a = 0.6 + t * 0.9; return [Math.cos(a) * 0.14 * (1 - lin(t, 4.6, 5.4)) + LP("NÃO")[0] * lin(t, 4.6, 5.4), Math.sin(a) * 0.09 * (1 - lin(t, 4.6, 5.4)) + LP("NÃO")[1] * lin(t, 4.6, 5.4)]; }
  if (t < tAnd) return C0;
  if (t < tCont) { const u = ease(lin(t, tAnd, tSim + 0.2)); return L3(C0, LP("SIM"), u); }
  if (t < tL0) return L3(LP("SIM"), [-0.05, 0.0], ease(lin(t, tCont, tL0)));
  const i = Math.min(4, Math.floor((t - tL0) / dL)); const prev = i === 0 ? [-0.05, 0.0] : LP(SPELL[i - 1]); const u = ease(lin(t - tL0 - i * dL, 0, dL * 0.6)); return L3(prev, LP(SPELL[i]), u);
}
const spelled = (t) => (t < tL0 ? 0 : Math.min(5, Math.floor((t - tL0) / dL + 0.6)));
const NAR = (f, arms = "forward", x = {}) => ({ pos: [0, 0, 0.62], yaw: Math.PI, face: f, arms, scale: 0.62, headPitch: arms === "forward" ? 0.35 : 0, ...x });
const BIAp = (f, x = {}) => ({ pos: [-0.75, 0, 0], yaw: Math.PI / 2, face: f, arms: "forward", ...x });
const LUCp = (f, x = {}) => ({ pos: [0.75, 0, 0], yaw: -Math.PI / 2, face: f, arms: "forward", ...x });
const CARp = (f, x = {}) => ({ pos: [0, 0, -0.62], yaw: 0, face: f, arms: "forward", ...x });
const kids = (f, hands = 1, x = {}) => ({ guy: NAR(f, hands ? "forward" : "down"), bia: BIAp(f, hands ? {} : { arms: "down" }), lucas: LUCp(f, hands ? {} : { arms: "down" }), carol: CARp(f, hands ? {} : { arms: "down" }), ...x });
const NOB = { guy: null, bia: null, lucas: null, carol: null };
const follow = (g, off, fov = 50) => ({ pos: [g[0] + off[0], T + off[1], g[1] + off[2]], look: [g[0], T + 0.03, g[1]], fov });
export function build() {
  // HOOK — the glass sliding all by itself on the letter board
  shot(0, (t) => { const g = glassAt(t), u = ease(lin(t, 0, E.L1)); return { flicker: 1, light: 0.6, red: 0.1, glow: 0.25 + 0.2 * Math.sin(t * 5), glass: g, ...NOB, cam: follow(g, [lerp(0.12, 0.05, u), lerp(0.36, 0.26, u), lerp(0.4, 0.28, u)], 50) }; });
  // recess, empty classroom, four kids around the desk
  shot(L.L2, (t) => ({ light: 0.85, glass: C0, glassY: 5, ...kids("calm", 0), cam: push(t, L.L2, tPapel, [-2.6, 1.9, 2.7], [0, 0.85, 0], [-1.7, 1.6, 1.8], [0, 0.8, 0], 48, 46) }));
  shot(tPapel - 0.1, (t) => ({ light: 0.85, glass: C0, glassY: t < tVir ? 5 : 0.25 * (1 - ease(lin(t, tVir, tVir + 0.35))), ...NOB, cam: { pos: [Math.sin(t * 0.2) * 0.05, T + 0.95 - (t - tPapel) * 0.04, 0.42], look: [0, T, -0.02], fov: 52 } }));
  // four fingers on the glass, Bia asks
  shot(tQua, (t) => ({ light: 0.8, glass: C0, hands: [0, 1, 2, 3].map((i) => ease(lin(t, tQua + i * 0.18, tQua + 0.5 + i * 0.18))), ...NOB, cam: { pos: [0.02, T + 0.72, 0.38], look: [0, T, -0.02], fov: 50 } }));
  shot(tBia - 0.15, (t) => ({ light: 0.75, flicker: t > tPerg + 1.0 ? 1 : 0, glass: C0, hands: [1, 1, 1, 1], ...kids("calm", 1), bia: BIAp("calm", { talk: t > tPerg && t < E.L3 }), cam: push(t, tBia - 0.15, L.L4, [0.05, 1.2, 0.45], [-0.75, 1.02, 0], [-0.02, 1.18, 0.38], [-0.75, 1.04, 0], 42, 38) }));
  // the glass moves to SIM
  shot(L.L4, (t) => { const g = glassAt(t); return { light: 0.7, flicker: t > tAnd && t < tSim + 0.4 ? 1 : 0, glass: g, hands: [1, 1, 1, 1], ...NOB, cam: follow(g, [0.16, 0.42, 0.42], 52) }; });
  // everyone laughs — "it was obviously Lucas"
  shot(L.L5, (t) => ({ light: 0.9, glass: LP("SIM"), hands: [1, 1, 1, 1], ...kids("happy", 1), bia: BIAp("happy", { laugh: 1 }), lucas: LUCp("happy", { laugh: 1 }), carol: CARp("happy", { laugh: 1 }), guy: NAR("happy"), cam: push(t, L.L5, tLuc5, [1.7, 1.55, 1.7], [0, 0.85, 0], [1.4, 1.45, 1.4], [0, 0.85, 0], 46, 44) }));
  shot(tLuc5 - 0.1, (t) => ({ light: 0.9, glass: LP("SIM"), hands: [1, 1, 1, 1], ...kids("happy", 1), lucas: LUCp("happy", { headYaw: 0.25 }), cam: push(t, tLuc5 - 0.1, L.L6, [-0.05, 1.2, 0.45], [0.75, 1.0, 0], [0.02, 1.18, 0.38], [0.75, 1.02, 0], 42, 38) }));
  // Lucas lifts his finger
  shot(L.L6, (t) => { const lf = ease(lin(t, tTir, tTir + 0.5)); return { light: 0.85, glass: LP("SIM"), hands: [1, 1, 1 - ease(lin(t, tTir + 0.9, tTir + 1.4)), 1], lift: [0, 0, lf, 0], ...NOB, cam: follow(LP("SIM"), [0.34, 0.36, 0.36], 52) }; });
  // …and the glass keeps moving
  shot(L.L7, (t) => ({ light: 0.7, flicker: 1, glass: glassAt(t), hands: [1, 1, 0, 1], ...kids("scared", 1), lucas: LUCp("scared", { arms: "down" }), guy: NAR("scared", "down"), cam: { pos: [0.05, 1.2, -0.2], look: [0, 1.1, 0.62], fov: 42 } }));
  shot(tCont - 0.05, (t) => { const g = glassAt(t); return { light: 0.6, flicker: 1, red: 0.12, glow: 0.3, glass: g, hands: [1, 1, 0, 1], ...NOB, cam: follow(g, [0.12, 0.45, 0.4], 52) }; });
  // letter by letter: A-T-R-Á-S
  shot(L.L8, (t) => { const g = glassAt(t), k = spelled(t); return { light: 0.5, flicker: 1, red: 0.12 + 0.05 * k, glow: 0.35 + 0.3 * Math.max(0, Math.sin((t - tL0) / dL * Math.PI)), glass: g, hands: [1, 1, 0, 1], ...NOB, shake: t > tAtr ? 0.5 : 0, cam: follow(g, [0.04, 0.6, 0.32], 50) }; });
  // nobody dares to turn around — the doorway behind them
  shot(L.L9, (t) => ({ light: 0.4, flicker: 1, red: 0.22, glass: LP("S"), hands: [1, 1, 0, 1], ...kids("scared", 0), carol: null, shade: { pos: [1.1, 0, 3.35], k: ease(lin(t, tCor - 0.3, E.L9 + 0.3)) }, cam: push(t, L.L9, L.L10, [-0.12, 1.05, -0.85], [0.35, 1.45, 2.0], [-0.1, 1.06, -0.7], [0.38, 1.48, 2.0], 50, 47) }));
  shot(L.L10, (t) => { const u = ease(lin(t, L.L10, E.L10)); return { light: 0.35, flicker: 1, red: 0.28, glass: LP("S"), hands: [1, 1, 0, 1], ...kids("scared", 0), carol: null, shade: { pos: L3([1.1, 0, 3.35], [0.45, 0, 1.55], u), k: 1 },
    cam: push(t, L.L10, VEND + 2.4, [-0.1, 1.06, -0.7], [0.38, 1.48, 2.0], [-0.05, 1.08, -0.45], [0.3, 1.5, 2.0], 47, 42) }; });
  SH.sort((a, b) => a.t0 - b.t0);
}
build();
export function stateAt(t) { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1].t0) i++; const st = { a: SH[i].fn(t) };
  st.tags = []; const k = spelled(t);
  if (t >= L.L8 && t < L.L9 + 0.6 && k > 0) st.tags.push({ text: "ATRÁS".slice(0, k), k: 1, sz: 2.2, y: 0.2, bg: k === 5 ? "#e5323f" : "#ffd23f" });
  if (t > E.L10 + 0.2) st.tags.push({ text: "▶ HISTÓRIA COMPLETA NO CANAL", k: lin(t, E.L10 + 0.2, E.L10 + 0.5), sz: 1.0, y: 0.5, bg: "#e5323f" });
  st.dark = st.a.dark ?? 0; if (t > TOTAL / FPS - 0.3) st.dark = Math.max(st.dark, lin(t, TOTAL / FPS - 0.3, TOTAL / FPS)); return st; }
