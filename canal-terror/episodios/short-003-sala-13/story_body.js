// Shot plan — Short #3 "A Professora da Sala 13" (começa pelo fim). Hook at frame 0.
export const FPS = 30;
export const TOTAL = Math.round((VEND + 2.4) * FPS);
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = (x) => 0.5 - 0.5 * Math.cos(Math.PI * cl(x));
const lerp = (a, b, t) => a + (b - a) * t;
const L3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
const lin = (t, a, b) => cl((t - a) / (b - a));
const push = (t, t0, t1, pA, lA, pB, lB, fA = 45, fB = fA) => { const u = ease((t - t0) / (t1 - t0)); return { pos: L3(pA, pB, u), look: L3(lA, lB, u), fov: lerp(fA, fB, u) }; };
const SH = []; const shot = (t0, fn) => SH.push({ t0, fn });
const B = { board: 0, guy: null, bia: null, lucas: null, carol: null };
const PB = [1.55, 0, -2.85], PHEAD = [1.55, 1.5, -2.85], SEAT = [1.3, 0, 1.95], DOORIN = [1.5, 0, 1.75], DOOROUT = [1.1, 0, 4.4];
const NAR = (pos, yaw, face = "calm", x = {}) => ({ pos, yaw, face, arms: "down", scale: 0.62, ...x });
const tMeu = wt("meu", L.L1), tAbe = wt("aberta", L.L5), tData = wt("data", L.L6), tTri = wt("trinta", L.L6), tSen = wt("senta", L.L7), tCada = wt("cada", L.L8), tOlh = wt("olhou", L.L9);
const chairs = (i, t) => ease(lin(t, tCada + (i % 14) * 0.32, tCada + (i % 14) * 0.32 + 0.25));
export function build() {
  // HOOK — the end first: she finished the roll call
  shot(0, (t) => ({ ...B, light: 0.6, flicker: 1, red: 0.15, door: 1.3, chalk: 1, chairs, prof: { pos: PB, yaw: 0, talk: t < 2.0, glow: 0.3, tilt: 0.12 }, cam: push(t, 0, tMeu, [1.7, 1.5, -1.35], PHEAD, [1.6, 1.5, -1.6], PHEAD, 44, 40) }));
  shot(tMeu - 0.1, (t) => ({ ...B, light: 0.6, flicker: 1, red: 0.2, door: 1.3, chalk: 1, chairs, guy: NAR(SEAT, Math.PI, "scared"), cam: push(t, tMeu - 0.1, L.L2, [1.3, 1.15, 1.2], [1.3, 1.13, 1.95], [1.3, 1.15, 1.35], [1.3, 1.13, 1.95], 42, 36) }));
  // rewind: ten minutes earlier, the corridor
  shot(L.L2, (t) => ({ ...B, light: 0, door: 0, flash: 1 - lin(t, L.L2, L.L2 + 0.4), guy: NAR([-2.2, 0, 4.7], Math.PI / 2, "calm"), cam: push(t, L.L2, L.L3, [-3.6, 1.6, 5.9], [0, 1.1, 4.2], [-3.4, 1.55, 5.8], [0, 1.1, 4.2], 50, 48) }));
  shot(L.L3, (t) => { const u = ease(lin(t, L.L3, E.L3)); return { ...B, light: 0, door: 0, guy: NAR(L3([-2.2, 0, 4.7], [0.6, 0, 4.6], u), Math.PI / 2, "calm", { walk: u < 1 ? t * 1.3 : null }), cam: push(t, L.L3, L.L4, [-3.4, 1.55, 5.8], [-1.0, 1.0, 4.6], [-2.4, 1.5, 5.9], [0.4, 1.0, 4.4], 48, 46) }; });
  // room 13 is always locked
  shot(L.L4, (t) => ({ ...B, light: 0, door: 0, guy: NAR([0.6, 0, 4.6], Math.PI * 0.8, "calm"), cam: push(t, L.L4, L.L5, [1.3, 1.5, 6.05], [1.55, 1.4, 3.7], [1.35, 1.55, 5.85], [1.6, 1.5, 3.7], 50, 47) }));
  // ...but that afternoon the door was open
  shot(L.L5, (t) => ({ ...B, light: t < tAbe ? 0 : 1, door: t < tAbe ? 0 : lerp(0, 1.3, ease(lin(t, tAbe, tAbe + 1.2))), guy: NAR([0.8, 0, 4.55], Math.PI, "scared"), cam: push(t, L.L5, L.L6, [1.55, 1.65, 6.05], [1.05, 1.1, 2.6], [1.5, 1.6, 5.9], [1.05, 1.1, 2.6], 50, 46) }));
  // a woman at the board, writing a date
  shot(L.L6, (t) => ({ ...B, light: 0.9, door: 1.3, chalk: ease(lin(t, tData - 0.2, tTri + 0.8)), prof: { pos: PB, yaw: Math.PI, write: t < tTri + 0.8 }, guy: NAR(DOORIN, Math.PI, "scared"),
    cam: t < tTri ? push(t, L.L6, tTri, [1.05, 1.75, 2.45], [0.8, 1.3, -3.0], [0.95, 1.7, 2.1], [0.8, 1.35, -3.0], 46, 42) : push(t, tTri, L.L7, [0.0, 1.5, -0.7], [-0.25, 1.4, -3.4], [-0.05, 1.48, -1.4], [-0.25, 1.38, -3.4], 44, 42) }));
  // "late again. sit down."
  shot(L.L7, (t) => { const u = ease(lin(t, tSen, E.L7 + 0.4)); return { ...B, light: 0.85, door: 1.3, chalk: 1, prof: { pos: PB, yaw: Math.PI, talk: t > L.L7 }, guy: NAR(L3(DOORIN, SEAT, u), Math.PI + 0.3 * (1 - u), "scared", { walk: u > 0 && u < 1 ? t * 1.3 : null }),
    cam: push(t, L.L7, L.L8, [1.95, 1.8, -3.15], [1.3, 1.0, 2.2], [1.95, 1.78, -3.05], [1.3, 1.0, 2.0], 50, 46) }; });
  // the roll call: an empty chair moves with each name
  shot(L.L8, (t) => ({ ...B, light: 0.8, flicker: t > tCada ? 1 : 0, door: 1.3, chalk: 1, chairs, prof: { pos: PB, yaw: Math.PI, talk: 1 }, guy: NAR(SEAT, Math.PI, "scared"), cam: push(t, L.L8, L.L9, [-3.3, 2.6, 3.1], [0.4, 0.5, -0.6], [-3.0, 2.4, 2.6], [0.4, 0.5, -0.8], 50, 46) }));
  // the last name — she looks at me
  shot(L.L9, (t) => { const u = ease(lin(t, tOlh - 0.2, tOlh + 0.5)); return { ...B, light: 0.6, flicker: 1, red: 0.15 * u, door: 1.3, chalk: 1, chairs, prof: { pos: PB, yaw: lerp(Math.PI, 0, u), glow: 0.3 * u, tilt: 0.12 * u }, shake: u > 0.1 && u < 0.9 ? 0.5 : 0, cam: push(t, L.L9, L.L10, [1.25, 1.18, 1.6], PHEAD, [1.35, 1.3, -0.4], PHEAD, 44, 40) }; });
  shot(L.L10, (t) => ({ ...B, light: 0.45, flicker: 1, red: 0.25, door: 1.3, chalk: 1, chairs, prof: { pos: PB, yaw: 0, glow: 0.35, tilt: 0.15 + 0.05 * Math.sin(t) }, cam: push(t, L.L10, VEND + 2.4, [1.35, 1.3, -0.4], PHEAD, [1.5, 1.48, -2.05], PHEAD, 40, 34) }));
  SH.sort((a, b) => a.t0 - b.t0);
}
build();
export function stateAt(t) { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1].t0) i++; const st = { a: SH[i].fn(t) };
  st.tags = []; if (t >= L.L2 && t < L.L3 + 0.8) st.tags.push({ text: "⏪ 10 MINUTOS ANTES", k: lin(t, L.L2, L.L2 + 0.25), sz: 1.3, y: 0.2, bg: "#ffd23f" });
  if (t > E.L10 + 0.2) st.tags.push({ text: "▶ HISTÓRIA COMPLETA NO CANAL", k: lin(t, E.L10 + 0.2, E.L10 + 0.5), y: 0.5, bg: "#e5323f" });
  st.dark = st.a.dark ?? 0; if (t > TOTAL / FPS - 0.3) st.dark = Math.max(st.dark, lin(t, TOTAL / FPS - 0.3, TOTAL / FPS)); return st; }
