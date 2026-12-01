// Longo — "Maria Sangrenta: a história completa" (16:9, 24 fps). Continua o Short #4: o reflexo troca de lugar com você.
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
const SPOT = [0, 0, -1.05], INSIDE = [0, 0, -1.6], RHEAD = [0, 1.3, -2.95], HEAD = [0, 1.3, -1.05];
const ME = (x = {}) => ({ pos: SPOT, yaw: Math.PI, face: "scared", arms: "down", ...x });   // whoever stands in the real room
const tApa = wt("apagou", L.L3), tAce = wt("acendeu", L.L4), tUma = wt("uma", L.L6), tDuas = wt("duas", L.L6), tTer = wt("terceira", L.L6), tAtr = wt("atravessou", L.L6), tAbr = wt("abriu", L.L7), tTchau = wt("tchau", L.L11), tApa13 = wt("apagou", L.L13), tDei = wt("deitou", L.L13), tAbr15 = wt("abriu", L.L15), tLev = wt("levantou", L.L11);
const knock = (t) => [tUma, tDuas].some((k) => t > k && t < k + 0.35);
export function build() {
  // ---- recap: it smiled, you didn't
  shot(0, (t) => ({ candle: 1, red: 0.12, guy: ME(), refl: { ...ME({ face: "happy" }) }, cam: push(t, 0, L.L2, [0.45, 1.68, -0.15], [0.05, 1.18, -2.9], [0.35, 1.55, -0.45], [0.02, 1.25, -2.95], 40, 34) }));
  shot(L.L2, (t) => ({ candle: 1, red: 0.08, guy: ME(), refl: ME({ face: "happy" }), cam: push(t, L.L2, L.L3, [1.6, 2.2, 1.6], [0, 1.0, -1.6], [1.3, 2.0, 1.2], [0, 1.0, -1.8], 42, 40) }));
  // ---- the candle dies; glass cracking in the dark
  shot(L.L3, (t) => ({ candle: t < tApa ? 1 : 0, guy: ME(), refl: ME({ face: "happy" }), crack: t > tApa + 1.2 ? 0.25 * lin(t, tApa + 1.2, E.L3) : 0, shake: t > E.L3 - 0.8 && t < E.L3 ? 0.4 : 0, cam: push(t, L.L3, L.L4, [0.7, 1.05, -1.05], [0.35, 0.92, -1.65], [0.6, 1.0, -1.2], [0.35, 0.93, -1.65], 40, 34) }));
  // ---- the flame returns: cracks, a hand on the glass — from the inside
  shot(L.L4, (t) => ({ candle: t > tAce ? 1 : 0, red: 0.12, crack: t > tAce ? 0.85 : 0.25, guy: ME(), refl: { pos: [0, 0, -1.62], yaw: Math.PI, face: "happy", arms: "forward" }, cam: push(t, L.L4, L.L5, [0.8, 1.5, 0.3], [0, 1.2, -2.3], [0.6, 1.45, -0.1], [0, 1.2, -2.3], 42, 38) }));
  shot(L.L5, (t) => ({ candle: 1, red: 0.18, crack: 0.85, guy: ME(), refl: { pos: [0, 0, -1.62], yaw: Math.PI, face: "happy", arms: "forward" }, cam: push(t, L.L5, L.L6, [0.35, 1.25, -1.45], [0.05, 1.12, -2.0], [0.3, 1.22, -1.55], [0.05, 1.12, -2.0], 34, 28) }));
  // ---- knock, knock... through
  shot(L.L6, (t) => { const th = t > tAtr ? ease(lin(t, tAtr, tAtr + 0.5)) : 0; return { candle: 1, red: 0.2, crack: 0.85 + 0.15 * th, guy: ME(), refl: { pos: [0, 0, knock(t) ? -1.75 : -1.62 + 0.0 * th - 0.35 * th], yaw: Math.PI, face: "happy", arms: "forward" }, shake: knock(t) || (th > 0 && th < 1) ? 0.6 : 0, flash: t > tAtr + 0.45 ? lin(t, tAtr + 0.45, E.L6 + 0.3) : 0, cam: push(t, L.L6, E.L6, [-0.75, 1.35, -0.55], [0, 1.2, -2.1], [-0.65, 1.33, -0.75], [0, 1.2, -2.1], 42, 38) }; });
  // ---- black. you open your eyes... inside the mirror
  shot(E.L6 + 0.3, (t) => ({ candle: 1, guy: ME({ face: "happy" }), refl: ME({ face: "scared", headYaw: Math.sin(t * 1.5) * 0.6 }), dark: t < tAbr ? 1 : 1 - lin(t, tAbr, tAbr + 1.0), cam: push(t, L.L7, L.L8, [-1.2, 1.5, -4.6], [0, 1.15, -2.95], [-1.0, 1.45, -4.3], [0, 1.2, -2.95], 42, 38) }));
  shot(L.L8, (t) => ({ candle: 1, guy: ME({ face: "happy" }), refl: ME({ face: "scared", headYaw: -0.5 + Math.sin(t) * 0.3 }), cam: push(t, L.L8, L.L9, [-0.6, 1.6, -2.7], [1.45, 0.7, -4.9], [-0.3, 1.6, -2.8], [1.8, 1.6, -5.3], 44, 42) }));
  shot(L.L9, (t) => ({ candle: 1, red: 0.1, guy: ME({ face: "happy" }), refl: ME({ face: "scared" }), cam: push(t, L.L9, L.L10, [0.35, 1.5, -3.8], [0, 1.2, -1.0], [0.3, 1.45, -3.55], [0, 1.25, -1.0], 40, 36) }));
  // ---- on the other side: him, with your clothes and your face
  shot(L.L10, (t) => ({ candle: 1, guy: ME({ face: "happy" }), refl: { pos: INSIDE, yaw: Math.PI, face: "scared", arms: "down" }, cam: push(t, L.L10, L.L11, [0.4, 1.45, -3.55], HEAD, [0.3, 1.38, -3.2], HEAD, 40, 32) }));
  shot(L.L11, (t) => ({ candle: 1, guy: ME({ face: "happy", arms: t > tLev ? "wave" : "down" }), refl: { pos: INSIDE, yaw: Math.PI, face: "scared", arms: "down" }, cam: push(t, L.L11, L.L12, [0.45, 1.5, -3.45], HEAD, [0.4, 1.48, -3.25], HEAD, 34, 30) }));
  // ---- you pound the glass; no sound
  shot(L.L12, (t) => ({ candle: 1, red: 0.12, crack: 0.3, guy: ME({ face: "happy" }), refl: { pos: [0, 0, -1.78], yaw: Math.PI, face: "scared", arms: "pull" }, cam: push(t, L.L12, L.L13, [-0.95, 1.4, -0.4], [0, 1.2, -2.4], [-0.8, 1.38, -0.6], [0, 1.2, -2.4], 42, 38) }));
  // ---- he blows the candle out and goes to bed
  shot(L.L13, (t) => { const u = ease(lin(t, tDei - 0.6, tDei + 0.6)); const lying = t > tDei + 0.3; return { candle: t < tApa13 ? 1 : 0, guy: lying ? { pos: [1.45, 0, 0.95], yaw: 0, face: "happy", lie: true, lieY: 0.85 } : ME({ face: "happy", pos: L3(SPOT, [1.0, 0, 0.5], u), yaw: Math.PI + u * 1.6, walk: u > 0 && u < 1 ? t * 1.2 : null }), cover: t > wt("cobertor", L.L13) - 0.2, refl: { pos: INSIDE, yaw: Math.PI, face: "scared", arms: "down" }, cam: push(t, L.L13, L.L14, [-1.6, 2.2, 1.6], [0.6, 0.6, -0.4], [-1.4, 2.1, 1.3], [0.8, 0.6, -0.2], 44, 42) }; });
  // ---- morning: mom comes in
  shot(L.L14, (t) => { const u = ease(lin(t, L.L14, E.L14 + 0.3)); return { light: 1, guy: { pos: [1.45, 0, 0.95], yaw: 0, face: "tired", lie: true, lieY: 0.85 }, cover: 1, refl: { pos: INSIDE, yaw: Math.PI, face: "scared", arms: "down" }, mom: { pos: L3([-1.1, 0, 1.6], [0.6, 0, 0.75], u), yaw: Math.PI / 2 + 0.3, walk: u < 1 }, cam: push(t, L.L14, L.L15, [-1.5, 1.8, -1.2], [0.5, 0.9, 1.0], [-1.3, 1.75, -1.0], [0.6, 0.9, 1.0], 44, 42) }; });
  shot(L.L15, (t) => ({ light: 1, guy: { pos: [1.45, 0, 0.95], yaw: 0, face: t > tAbr15 ? "happy" : "ko", lie: true, lieY: 0.85 }, cover: 1, refl: { pos: INSIDE, yaw: Math.PI, face: "scared", arms: "down" }, mom: { pos: [0.6, 0, 0.75], yaw: Math.PI / 2 + 0.3, reach: 1 }, cam: push(t, L.L15, L.L16, [1.05, 1.45, 0.05], [1.45, 0.65, 0.4], [1.1, 1.35, 0.1], [1.45, 0.65, 0.4], 40, 34) }));
  // ---- the school notebook: every letter backwards
  shot(L.L16, (t) => ({ light: 1, note: 1, cover: 1, guy: null, refl: { pos: INSIDE, yaw: Math.PI, face: "scared", arms: "down" }, mom: { pos: [0.55, 0, 0.8], yaw: Math.PI / 2 + 0.2, reach: 1 }, cam: push(t, L.L16, L.L17, [-0.6, 1.9, -0.6], [1.2, 0.7, 0.9], [-0.1, 1.7, -0.2], [1.4, 0.7, 0.9], 44, 40) }));
  shot(L.L17, (t) => ({ light: 1, note: 1, cover: 1, guy: null, noRefl: 1, cam: push(t, L.L17, L.L18, [1.5, 1.4, 1.35], [1.45, 0.69, 0.9], [1.48, 1.25, 1.25], [1.45, 0.69, 0.9], 40, 36) }));
  // ---- from inside the mirror you watch your life go on without you
  shot(L.L18, (t) => { const u = ease(lin(t, L.L18 + 0.5, E.L18)); return { light: 1, guy: ME({ face: "happy", pos: L3([0.6, 0, 0.6], [-0.9, 0, 1.6], u), yaw: -0.4, walk: u > 0 && u < 1 ? t * 1.2 : null }), refl: { pos: [0, 0, -1.75], yaw: Math.PI, face: "scared", arms: "pull" }, cam: push(t, L.L18, L.L19, [0.3, 1.45, -3.6], [0, 1.1, 1.0], [0.25, 1.42, -3.3], [-0.3, 1.1, 1.0], 42, 40) }; });
  // ---- whenever he stands in front of the mirror, you can only copy him
  shot(L.L19, (t) => ({ candle: 1, light: 0.2, red: 0.1, guy: ME({ face: "happy" }), refl: ME({ face: "scared" }), cam: push(t, L.L19, L.L20, [0.45, 1.55, -0.2], RHEAD, [0.3, 1.45, -0.55], RHEAD, 40, 32) }));
  shot(L.L20, (t) => { const a = t > L.L20 + 0.5 ? "wave" : "down"; return { candle: 1, light: 0.2, red: 0.12, guy: ME({ face: "happy", arms: a }), refl: ME({ face: "scared", arms: a }), cam: push(t, L.L20, L.L21, [0.6, 1.4, 0.4], [0, 1.2, -2.6], [0.55, 1.4, 0.2], [0, 1.2, -2.6], 44, 42) }; });
  // ---- if your reflection is one second late...
  shot(L.L21, (t) => { const a = t > L.L21 + 1.0 && t < L.L21 + 3.0 ? "wave" : "down"; return { candle: 1, light: 0.2, red: 0.15, guy: ME({ face: "calm", arms: a }), refl: ME({ face: "happy", arms: a }), reflDelay: 1.0, cam: push(t, L.L21, L.L22, [0.6, 1.4, 0.4], [0, 1.2, -2.6], [0.45, 1.38, 0.0], [0, 1.22, -2.7], 44, 40) }; });
  shot(L.L22, (t) => { const end = VEND + TAIL; return { candle: 1, light: 0.2, red: 0.2, guy: ME({ face: "calm" }), refl: ME({ face: "happy" }), cam: push(t, L.L22, end, [0.3, 1.45, -0.55], RHEAD, [0.12, 1.33, -1.6], RHEAD, 32, 24) }; });
  SH.sort((a, b) => a.t0 - b.t0);
}
build();
export function stateAt(t) { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1].t0) i++; const st = { a: SH[i].fn(t) };
  st.tags = []; if (t > VEND + 0.3) st.tags.push({ text: "🔔 INSCREVA-SE NO CANAL", k: lin(t, VEND + 0.3, VEND + 0.6), sz: 1.3, y: 0.16, bg: "#e5323f" });
  st.dark = Math.max(st.a.dark ?? 0, t > VEND + 1 ? 0.45 : 0, t > TOTAL / FPS - 0.5 ? lin(t, TOTAL / FPS - 0.5, TOTAL / FPS) : 0); return st; }
