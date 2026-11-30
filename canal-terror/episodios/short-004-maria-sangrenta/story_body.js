// Shot plan — Short #4 "Maria Sangrenta no Espelho" (desafio ao espectador). Hook at frame 0.
export const FPS = 30;
export const TOTAL = Math.round((VEND + 2.4) * FPS);
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = (x) => 0.5 - 0.5 * Math.cos(Math.PI * cl(x));
const lerp = (a, b, t) => a + (b - a) * t;
const L3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const lin = (t, a, b) => cl((t - a) / (b - a));
const push = (t, t0, t1, pA, lA, pB, lB, fA = 45, fB = fA) => { const u = ease((t - t0) / (t1 - t0)); return { pos: L3(pA, pB, u), look: L3(lA, lB, u), fov: lerp(fA, fB, u) }; };
const SH = []; const shot = (t0, fn) => SH.push({ t0, fn });
const SPOT = [0, 0, -1.05], BACK = [0, 0, -0.2];
const RHEAD = [0, 1.3, -2.95];  // reflection head (mirror of z -1.05)
const B = (g, x = {}) => ({ guy: { pos: SPOT, yaw: Math.PI, face: "calm", arms: "down", ...g }, ...x });
const tApa = wt("apaga", L.L2), tAce = wt("acende", L.L2), tFica = wt("fica", L.L2), tInc = wt("inclina", L.L4), tAbre = wt("abre", L.L5), tAlg = wt("alguém", L.L5), tPasso = wt("passo", L.L8), tSor = wt("sorriso", L.L8), tApa9 = wt("apaga", L.L9), tOlha = wt("olha", L.L9), tViu = wt("viu", L.L10);
export function build() {
  // HOOK — the reflection smiling, you frozen in front of it
  shot(0, (t) => ({ candle: 1, red: 0.12, ...B({ face: "scared" }, { refl: { pos: SPOT, yaw: Math.PI, face: "happy", arms: "down" } }), cam: push(t, 0, L.L2, [0.38, 1.35, -0.25], [0, 1.25, -2.9], [0.3, 1.32, -0.55], [0, 1.28, -2.95], 40, 34) }));
  // midnight: lights off, candle on, face the mirror
  shot(L.L2, (t) => { const u = ease(lin(t, tFica - 0.8, tFica + 0.6)); return { light: t < tApa ? 1 : 0, candle: t > tAce ? 1 : 0, ...B({ pos: L3([-0.6, 0, 1.2], SPOT, u), yaw: Math.PI + 0.6 * (1 - u), walk: u > 0 && u < 1 ? t * 1.3 : null, arms: t > tAce - 0.3 && t < tAce + 0.6 ? "forward" : "down" }), cam: push(t, L.L2, L.L3, [1.4, 2.1, 1.7], [-0.1, 0.9, -0.8], [1.0, 1.8, 1.3], [0, 1.0, -1.4], 50, 46) }; });
  // once
  shot(L.L3, (t) => ({ candle: 1, ...B({ face: "calm" }), cam: push(t, L.L3, L.L4, [0.5, 1.72, 0.1], [0.05, 1.15, -2.9], [0.45, 1.68, -0.15], [0.05, 1.18, -2.9], 42, 38) }));
  // twice — the flame leans with no wind
  shot(L.L4, (t) => ({ candle: 1, lean: t > tInc ? ease(lin(t, tInc, tInc + 0.6)) : 0, ...B({ face: "scared" }), cam: t < tInc - 0.3 ? push(t, L.L4, tInc, [0.45, 1.68, -0.15], [0.05, 1.18, -2.9], [0.42, 1.65, -0.3], [0.05, 1.2, -2.9], 38, 36) : push(t, tInc - 0.3, L.L5, [0.7, 1.05, -1.05], [0.35, 0.92, -1.65], [0.6, 1.0, -1.2], [0.35, 0.93, -1.65], 40, 32) }));
  // someone says it before you
  shot(L.L5, (t) => ({ candle: 1, lean: 1, ...B({ face: "scared" }, { refl: { pos: SPOT, yaw: Math.PI, face: t > tAlg ? "calm" : "scared", arms: "down" } }), cam: push(t, L.L5, L.L6, [-0.85, 1.3, -0.6], [0.1, 1.2, -2.6], [-0.75, 1.3, -0.8], [0.1, 1.22, -2.6], 44, 40) }));
  shot(L.L6, (t) => ({ candle: 1, lean: -1, red: 0.2, ...B({ face: "scared", hideReal: 0 }, { refl: { pos: SPOT, yaw: Math.PI, face: "scared", arms: "down", headPitch: -0.1 } }), cam: push(t, L.L6, L.L7, [0.12, 1.33, -1.4], RHEAD, [0.1, 1.32, -1.6], RHEAD, 34, 28) }));
  // it's not copying you anymore
  shot(L.L7, (t) => ({ candle: 1, red: 0.12, ...B({ face: "scared", arms: t > wt("copiando", L.L7) - 0.4 ? "wave" : "down" }, { refl: { pos: SPOT, yaw: Math.PI, face: "calm", arms: "down" } }), cam: push(t, L.L7, L.L8, [0.75, 1.55, 0.5], [-0.1, 1.15, -2.6], [0.7, 1.5, 0.25], [-0.1, 1.15, -2.6], 46, 44) }));
  // you step back; it stays; it smiles
  shot(L.L8, (t) => { const u = ease(lin(t, tPasso, tPasso + 0.9)); return { candle: 1, red: 0.15, ...B({ pos: L3(SPOT, BACK, u), face: "scared", walk: u > 0 && u < 1 ? -t * 1.2 : null }, { refl: { pos: SPOT, yaw: Math.PI, face: t > tSor ? "happy" : "calm", arms: "down" } }), cam: t < tSor - 0.2 ? push(t, L.L8, tSor, [0.55, 1.35, 0.8], [0, 1.1, -2.6], [0.5, 1.35, 0.7], [0, 1.1, -2.7], 44, 42) : push(t, tSor - 0.2, L.L9, [0.15, 1.35, -1.2], RHEAD, [0.1, 1.32, -1.55], RHEAD, 32, 26) }; });
  // your turn: turn off your phone screen and look
  shot(L.L9, (t) => ({ candle: 1, red: 0.2, ...B({ pos: BACK, face: "scared" }, { refl: { pos: SPOT, yaw: Math.PI, face: "happy", arms: "down" } }), dark: t > tApa9 + 0.2 ? lin(t, tApa9 + 0.2, tApa9 + 0.5) : 0, cam: push(t, L.L9, tApa9 + 0.5, [0.1, 1.32, -1.55], RHEAD, [0.08, 1.31, -1.75], RHEAD, 26, 22) }));
  shot(tApa9 + 0.5, (t) => ({ guy: null, phone: lin(t, tOlha + 1.0, E.L9 + 1.2) * 0.85, dark: 0, light: 0, candle: 0, vig: 0.8, cam: { pos: [60, 1.5, 2.2 - 0.05 * (t - tApa9)], look: [60, 1.5, 0], fov: 40 } }));
  SH.sort((a, b) => a.t0 - b.t0);
}
build();
export function stateAt(t) { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1].t0) i++; const st = { a: SH[i].fn(t) };
  st.tags = []; if (t > E.L10 + 0.2) st.tags.push({ text: "▶ HISTÓRIA COMPLETA NO CANAL", k: lin(t, E.L10 + 0.2, E.L10 + 0.5), y: 0.5, bg: "#e5323f" });
  st.dark = st.a.dark ?? 0; if (t > TOTAL / FPS - 0.3) st.dark = Math.max(st.dark, lin(t, TOTAL / FPS - 0.3, TOTAL / FPS)); return st; }
