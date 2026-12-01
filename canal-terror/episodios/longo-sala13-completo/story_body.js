// Longo — "A Professora da Sala 13: a história completa" (16:9, 24 fps). Continua o Short #3.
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
const B = { board: 0, guy: null, bia: null, lucas: null, carol: null };
const PB = [1.55, 0, -2.85], PHEAD = [1.55, 1.5, -2.85], SEAT = [1.3, 0, 1.95], NHEAD = [1.3, 1.0, 1.95], BACKDOOR = [1.15, 0, 3.0];
const NAR = (pos, yaw = Math.PI, face = "scared", x = {}) => ({ pos, yaw, face, arms: "down", scale: 0.62, ...x });
const SIT = (f = "scared", x = {}) => NAR(SEAT, Math.PI, f, { sink: 0.25, ...x });
const OLD = { sepia: 0.85, vig: 0.55 };
const ZPOS = [-0.8, 0, 5.0];
const tOlh = wt("olhou", L.L1), tLev = wt("levantei", L.L14), tPis = wt("piscou", L.L16), tVolt = wt("voltou", L.L17), tAbr = wt("abriu", L.L18), tCor = wt("correndo", L.L21), tBat = wt("bateu", L.L21), tTra = wt("trancou", L.L21), tNunca = wt("nunca", L.L8), tChuva = wt("chuva", L.L8);
export function build() {
  // ---- recap: the last name, she looks at me
  shot(0, (t) => { const u = ease(lin(t, tOlh - 0.2, tOlh + 0.5)); return { ...B, light: 0.6, flicker: 1, red: 0.15 * u, door: 1.3, chalk: 1, guy: SIT(), prof: { pos: PB, yaw: lerp(Math.PI, 0, u), glow: 0.3 * u, tilt: 0.12 * u }, cam: push(t, 0, L.L2, [1.1, 1.05, 1.2], PHEAD, [1.3, 1.25, -0.6], PHEAD, 40, 36) }; });
  shot(L.L2, (t) => ({ ...B, light: 0.55, door: 1.3, chalk: 1, guy: SIT(), prof: { pos: PB, yaw: 0, glow: 0.3, tilt: 0.12 }, cam: push(t, L.L2, L.L3, [-3.3, 2.3, 3.0], [0.8, 0.8, -0.6], [-3.0, 2.2, 1.6], [0.8, 0.8, -0.8], 40, 38) }));
  shot(L.L3, (t) => ({ ...B, light: 0.5, red: 0.15, door: 1.3, chalk: 1, guy: SIT(), prof: { pos: PB, yaw: 0, talk: t < wt("devagar", L.L3) + 0.6, glow: 0.35, tilt: 0.15 }, cam: push(t, L.L3, L.L4, [1.4, 1.48, -1.5], PHEAD, [1.5, 1.49, -1.85], PHEAD, 36, 32) }));
  shot(L.L4, (t) => ({ ...B, light: 0.5, red: 0.1, door: 1.3, chalk: 1, guy: SIT("scared"), cam: push(t, L.L4, L.L5, [1.3, 1.0, 1.1], NHEAD, [1.3, 1.0, 1.3], NHEAD, 34, 30) }));
  // ---- the old janitor's warning (memory)
  shot(L.L5, (t) => ({ ...B, light: 0, sepia: 0.4, door: 0, zel: { pos: ZPOS, yaw: -1.1, face: "calm", sweep: 1 }, cam: push(t, L.L5, L.L6, [-2.6, 1.5, 5.9], [-0.8, 1.3, 5.0], [-2.3, 1.55, 5.8], [-0.8, 1.4, 5.0], 40, 36) }));
  // ---- 1996: professora Helena
  shot(L.L6, (t) => ({ ...B, ...OLD, light: 1, door: 1.3, chalk: ease(lin(t, L.L6 + 0.3, E.L6)), helena: { pos: PB, yaw: Math.PI, write: 1 }, cam: push(t, L.L6, L.L7, [0.9, 1.7, 2.4], [0.8, 1.35, -3.0], [0.9, 1.6, 1.4], [0.9, 1.4, -3.0], 42, 40) }));
  shot(L.L7, (t) => ({ ...B, ...OLD, light: 1, door: 1.3, chalk: 1, helena: { pos: [0.9, 0, -2.75], yaw: 0, talk: 1, headPitch: t > wt("chamada", L.L7) ? 0.25 : 0 }, diary: t > wt("chamada", L.L7) - 0.3 ? { pos: [0.9, 1.08, -2.42], pitch: -0.9 } : null, cam: push(t, L.L7, L.L8, [0.9, 1.4, -0.8], [0.9, 1.4, -2.75], [0.9, 1.45, -1.2], [0.9, 1.45, -2.75], 38, 34) }));
  shot(L.L8, (t) => ({ ...B, ...OLD, light: t < tNunca ? 0.45 : lerp(0.45, 0, lin(t, tNunca, tNunca + 1)), flash: (t > tChuva && t < tChuva + 0.12) || (t > tNunca && t < tNunca + 0.1) ? 0.7 : 0, door: 0, chalk: 1, helena: t < tNunca + 0.8 ? { pos: [0.2, 0, -2.85], yaw: 0, desk: 1, headPitch: 0.4 } : null, cam: push(t, L.L8, L.L9, [-1.3, 1.6, -0.2], [0.2, 0.95, -2.5], [-1.0, 1.5, -0.6], [0.2, 0.95, -2.5], 40, 36) }));
  shot(L.L9, (t) => { const inside = t > wt("luz", L.L9) - 0.2; return { ...B, ...OLD, light: inside ? 0.8 : 0, door: 0, chalk: 1, cam: inside ? push(t, L.L9, L.L10, [1.0, 1.5, 0.4], [0.2, 0.8, -2.3], [0.8, 1.35, -0.3], [0.2, 0.8, -2.3], 40, 34) : push(t, L.L9, L.L10, [1.3, 1.5, 6.0], [1.5, 1.3, 3.7], [1.3, 1.5, 5.6], [1.5, 1.3, 3.7], 44, 40) }; });
  shot(L.L10, (t) => ({ ...B, light: 0, sepia: 0.4, door: 0, zel: { pos: ZPOS, yaw: -0.3, face: "calm", talk: 1 }, cam: push(t, L.L10, L.L11, [-1.25, 1.62, 6.1], [-0.8, 1.5, 5.0], [-1.15, 1.6, 5.95], [-0.8, 1.52, 5.0], 38, 34) }));
  // ---- back: silence; she calls again; the chairs turn
  shot(L.L11, (t) => ({ ...B, light: 0.5, red: 0.12, door: 1.3, chalk: 1, guy: SIT(), cam: push(t, L.L11, L.L12, [1.3, 1.0, 1.15], NHEAD, [1.3, 1.0, 1.35], NHEAD, 32, 28) }));
  shot(L.L12, (t) => ({ ...B, light: 0.5, red: 0.2, flicker: 1, door: 1.3, chalk: 1, prof: { pos: PB, yaw: 0, talk: t < wt("alto", L.L12) + 0.5, glow: 0.4, tilt: 0.1 }, shake: t > wt("alto", L.L12) ? 0.6 : 0, cam: push(t, L.L12, L.L13, [1.5, 1.49, -1.85], PHEAD, [1.52, 1.5, -2.05], PHEAD, 32, 28) }));
  shot(L.L13, (t) => ({ ...B, light: 0.45, red: 0.15, flicker: 1, door: 1.3, chalk: 1, guy: SIT(), prof: { pos: PB, yaw: 0, glow: 0.35 }, face: { at: [1.3, 1.95], k: ease(lin(t, L.L13 + 0.3, wt("mim", L.L13) + 0.4)) }, cam: push(t, L.L13, L.L14, [-3.2, 2.5, -2.4], [0.6, 0.4, 0.6], [-3.0, 2.3, -1.6], [0.6, 0.4, 0.8], 42, 40) }));
  // ---- I stand up and walk backwards to the door
  const F1 = { at: [1.3, 1.95], k: 1 };
  shot(L.L14, (t) => ({ ...B, light: 0.45, red: 0.12, door: 1.3, chalk: 1, face: F1, guy: SIT("scared", { sink: lerp(0.25, 0, ease(lin(t, tLev, tLev + 1.2))) }), prof: { pos: PB, yaw: 0, glow: 0.35 }, cam: push(t, L.L14, L.L15, [2.4, 0.9, 0.8], [1.3, 0.9, 1.95], [2.3, 1.0, 0.9], [1.3, 1.0, 1.95], 40, 38) }));
  shot(L.L15, (t) => { const u = ease(lin(t, L.L15, E.L15 + 0.3)); return { ...B, light: 0.45, red: 0.12, door: 1.3, chalk: 1, face: { at: [lerp(1.3, 1.15, u), lerp(1.95, 3.0, u)], k: 1 }, guy: NAR(L3(SEAT, BACKDOOR, u), Math.PI, "scared", { walk: u > 0 && u < 1 ? -t * 1.1 : null }), prof: { pos: PB, yaw: 0, glow: 0.35 }, cam: push(t, L.L15, L.L16, [-1.6, 1.6, 0.2], [1.2, 0.9, 2.4], [-1.4, 1.6, 0.6], [1.2, 0.9, 2.8], 40, 38) }; });
  // ---- she takes a step; the light blinks; she is right in front of me
  shot(L.L16, (t) => ({ ...B, light: t < tPis ? 0.45 : 0.0, flicker: t > tPis - 0.6 && t < tPis ? 1 : 0, red: 0.15, door: 1.3, chalk: 1, face: { at: [1.15, 3.0], k: 1 }, guy: NAR(BACKDOOR), prof: { pos: [1.5, 0, lerp(-2.85, -2.0, ease(lin(t, L.L16, wt("direção", L.L16) + 0.5)))], yaw: 0, glow: 0.4 }, dark: t > tPis + 0.1 ? 0.92 : 0, cam: push(t, L.L16, L.L17, [1.6, 1.5, 3.4], [1.4, 1.2, -1.8], [1.6, 1.5, 3.35], [1.45, 1.25, -1.9], 40, 38) }));
  shot(L.L17, (t) => ({ ...B, light: t < tVolt ? 0 : 0.5, red: 0.25, door: 1.3, chalk: 1, guy: NAR(BACKDOOR), prof: { pos: [1.15, 0, 2.45], yaw: 0, glow: 0.45, tilt: 0.1 }, dark: t < tVolt ? 0.92 : 0, shake: t > tVolt && t < tVolt + 0.5 ? 1 : 0, cam: push(t, L.L17, L.L18, [1.45, 1.25, 3.4], [1.15, 1.45, 2.45], [1.4, 1.3, 3.3], [1.15, 1.47, 2.45], 38, 34) }));
  // ---- the class register: my name
  shot(L.L18, (t) => { const u = ease(lin(t, tAbr, tAbr + 1.2)); return { ...B, light: 0.5, red: 0.2, door: 1.3, chalk: 1, guy: NAR(BACKDOOR), prof: { pos: [1.15, 0, 2.45], yaw: 0, glow: 0.45 }, diary: { pos: [1.15, lerp(0.9, 1.15, u), 2.72], pitch: lerp(-1.2, -0.35, u) }, cam: push(t, L.L18, L.L19, [1.6, 1.4, 3.35], [1.15, 1.3, 2.5], [1.35, 1.32, 3.2], [1.15, 1.15, 2.72], 36, 30) }; });
  shot(L.L19, (t) => ({ ...B, light: 0.5, red: 0.15, door: 1.3, chalk: 1, prof: { pos: [1.15, 0, 2.45], yaw: 0, glow: 0.45 }, diary: { pos: [1.15, 1.15, 2.72], pitch: -0.35 }, cam: push(t, L.L19, L.L20, [1.2, 1.32, 3.25], [1.3, 1.12, 2.73], [1.25, 1.12, 3.05], [1.25, 1.02, 2.76], 30, 22) }));
  shot(L.L20, (t) => ({ ...B, light: 0.5, red: 0.2, door: 1.3, chalk: 1, prof: { pos: [1.15, 0, 2.45], yaw: 0, glow: 0.45 }, diary: { pos: [1.15, 1.15, 2.72], pitch: -0.35 }, cam: push(t, L.L20, L.L21, [1.3, 1.08, 3.0], [1.39, 1.02, 2.77], [1.39, 1.03, 2.95], [1.4, 1.0, 2.78], 22, 16) }));
  // ---- I ran; the door slammed and locked itself
  shot(L.L21, (t) => { const u = ease(lin(t, tCor - 0.2, tBat - 0.1)); return { ...B, light: 0.5, door: t < tBat ? 1.3 : lerp(1.3, 0, ease(lin(t, tBat, tBat + 0.25))), chalk: 1, guy: NAR(L3([1.1, 0, 3.4], [-1.2, 0, 4.9], u), -Math.PI / 2, "scared", { walk: u > 0 && u < 1 ? t * 2.2 : null, arms: "flail" }), shake: t > tBat + 0.2 && t < tBat + 0.6 ? 1 : 0, cam: push(t, L.L21, L.L22, [-2.8, 1.5, 6.0], [0.6, 1.1, 3.8], [-2.6, 1.5, 5.9], [0.8, 1.1, 3.8], 42, 40) }; });
  // ---- next day: a new padlock
  shot(L.L22, (t) => ({ ...B, light: 0, door: 0, padlock: 1, cam: push(t, L.L22, L.L23, [0.8, 1.45, 6.0], [1.4, 1.2, 3.7], [1.0, 1.35, 5.4], [1.45, 1.1, 3.7], 44, 38) }));
  shot(L.L23, (t) => { const u = lin(t, L.L23, E.L23 + 0.4); return { ...B, light: 0.9, door: 0, padlock: 1, under: 0.25 + 0.15 * Math.sin(t * 6), guy: NAR(L3([-2.4, 0, 4.9], [0.3, 0, 4.8], u), Math.PI / 2, "calm", { walk: u < 1 ? t * 1.2 : null }), cam: push(t, L.L23, L.L24, [-3.0, 1.4, 6.0], [-0.5, 1.0, 4.4], [-1.5, 1.4, 6.0], [0.9, 1.0, 4.0], 42, 40) }; });
  shot(L.L24, (t) => ({ ...B, light: 0.9, door: 0, padlock: 1, under: 0.4, guy: NAR([0.3, 0, 4.8], Math.PI * 0.85, "scared"), cam: push(t, L.L24, L.L25, [1.6, 1.85, 5.2], [1.95, 1.95, 3.7], [1.8, 1.9, 4.6], [1.95, 1.95, 3.7], 40, 32) }));
  shot(L.L25, (t) => { const end = VEND + TAIL; return { ...B, light: 0.9, door: t > E.L25 - 1.5 ? lerp(0, 0.3, ease(lin(t, E.L25 - 1.5, E.L25))) : 0, padlock: 1, under: 0.45, cam: push(t, L.L25, end, [1.2, 1.4, 6.0], [1.2, 1.1, 3.6], [1.15, 1.3, 5.0], [1.15, 1.1, 3.6], 44, 40) }; });
  SH.sort((a, b) => a.t0 - b.t0);
}
build();
export function stateAt(t) { let i = 0; while (i + 1 < SH.length && t >= SH[i + 1].t0) i++; const st = { a: SH[i].fn(t) };
  st.tags = []; 
  if (t > VEND + 0.3) st.tags.push({ text: "🔔 INSCREVA-SE NO CANAL", k: lin(t, VEND + 0.3, VEND + 0.6), sz: 1.3, y: 0.16, bg: "#e5323f" });
  st.dark = Math.max(st.a.dark ?? 0, t > VEND + 1 ? 0.45 : 0, t > TOTAL / FPS - 0.5 ? lin(t, TOTAL / FPS - 0.5, TOTAL / FPS) : 0); return st; }
