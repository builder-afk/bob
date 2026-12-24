// Isometric living room drawing behind the home page hero.
//
// One living room on a model-maker's plinth: two walls with a window, a plank
// floor, and eight pieces from the virtual staging catalog, each built from its
// real dimensions (1 world unit = 1 cm). Every part records its true shape so
// `node build.mjs --audit` can prove nothing passes through anything else.
//
//   node scripts/iso-room/build.mjs            → public/hero/isometric-room.svg
//   node scripts/iso-room/build.mjs --audit    → also run the geometry audit

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as k from "./kit/iso-kit.mjs";
import * as G from "./kit/lathe.mjs";
import { tubePieces, tubeSvg } from "./kit/tube.mjs";
import * as A from "./kit/audit.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..", "..");

// ── Camera and card ──────────────────────────────────────────────────────────
const W = 960;
const H = 720;
const AZIMUTH = 45;
const ELEVATION = 30;

// ── Room (cm). Back corner at the origin, x along the window wall, y along
// the sofa wall, z up. The viewer stands at +x,+y: the two open sides are the
// cutaway.
const ROOM = { w: 520, d: 460, h: 270, wall: 10 };
const FLOOR_T = 8;
const BASE_T = 8;
const FOOT_T = 6;
const SKIRT = { t: 1.5, h: 10 };

// ── Camera fit ───────────────────────────────────────────────────────────────
const P = k.fitProjection(
  [
    ...k.boxCorners({ x: -ROOM.wall, y: -ROOM.wall, w: ROOM.w + ROOM.wall, d: ROOM.d + ROOM.wall }, -FLOOR_T - BASE_T - FOOT_T, ROOM.h),
    [500, 420, 150],
    [440, 470, 0],
  ],
  W,
  H,
  { pad: 34, azimuth: AZIMUTH, elevation: ELEVATION },
);
const at = (p) => k.iso(p, P);
const S = (paths, style) => k.solidSvg(paths, style);
const Ln = (d, style) => k.lineSvg(d, style);
const Dots = (points, style) => k.dotsSvg(points, style);
const path3 = (points, closed = false) => k.pathOf(points.map(at), closed);
const UP = (x, y, z = 0) => G.frameOf([x, y, z], [0, 0, 1], [1, 0, 0], [0, 1, 0]);
const ALONG_Y = (x, y, z) => G.frameOf([x, y, z], [0, 1, 0], [0, 0, 1], [1, 0, 0]);
const ALONG_X = (x, y, z) => G.frameOf([x, y, z], [1, 0, 0], [0, 1, 0], [0, 0, 1]);
const FACING_Y = (x, y, z) => G.frameOf([x, y, z], [0, 1, 0], [1, 0, 0], [0, 0, 1]);

const R = A.recorder(P);
const record = R.solid;

function put(piece, name, ref, svg, shapes, { bias = 0 } = {}) {
  R.put({ piece, name, at: ref, bias, svg, shapes });
}

/** A rounded box on any piece. */
function box(piece, label, [x0, y0, z0], [x1, y1, z1], { r = 0.6, tone = "hi", bevel = 0, steps = 3, inner = "", extra = "", crease, bias = 0 } = {}) {
  const name = R.nameFor(`${piece}.${label}`);
  const plan = { x: x0, y: y0, w: x1 - x0, d: y1 - y0, r };
  const shape = record(A.slab(plan, z0, z1 - z0, { name }, steps));
  put(piece, name, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], S(k.slabOf(plan, z0, z1 - z0, P, steps, bevel), { tone, inner, ...(crease ? { crease } : {}) }) + extra, [shape], { bias });
  return { name, plan, z0, z1 };
}

/** A turned part (lathe profile of [s, r, smooth?]) on frame F. */
function turned(piece, label, F, profile, { tone = "hi", inner = "", extra = "", bevel = 0, bias = 0, smooth } = {}) {
  const name = R.nameFor(`${piece}.${label}`);
  const isSmooth = smooth ?? profile.some((p) => p[2]);
  const paths = G.solidOf(profile, F, P, { bevel, ...(isSmooth ? { smooth: { rows: 5 } } : {}) });
  const shape = record(A.solid(F, profile, { name, curve: isSmooth ? profile : undefined }));
  const mid = (profile[0][0] + profile[profile.length - 1][0]) / 2;
  put(piece, name, G.add3(F.o, G.mul3(F.a, mid)), S(paths, { tone, inner }) + extra, [shape], { bias });
  return shape;
}
const disc = (piece, label, F, s0, s1, r, options) =>
  turned(piece, label, F, [
    [s0, r],
    [s1, r],
  ], options);

function ball(piece, label, c, r, { tone = "hi", bias = 0 } = {}) {
  const name = R.nameFor(`${piece}.${label}`);
  const shape = record(A.ball(c, r, { name }));
  put(piece, name, c, S(G.sphereOf(c, r, P, { steps: 28 }), { tone }), [shape], { bias });
  return shape;
}

function tube(piece, label, route, r, { tone = "hi", bias = 0 } = {}) {
  const name = R.nameFor(`${piece}.${label}`);
  R.route(name, route, r, { piece });
  tubePieces(route, r, P, { maxLength: 18, spacing: 0.8 }).forEach((part, index) =>
    put(piece, `${name}:${index}`, part.mid, tubeSvg(part, { tone }), [A.tube(part.points, part.radii, { name: `${name}:${index}`, owner: name })], { bias }),
  );
  return name;
}

// ── The stand: plinth, floor and walls (static, back layer) ─────────────────
const back = [];
const standShape = (shape) => record({ ...shape, ground: true });
const FLOOR = { x: -ROOM.wall, y: -ROOM.wall, w: ROOM.w + ROOM.wall, d: ROOM.d + ROOM.wall, r: 0 };
const BASE = { ...k.insetPlan({ ...FLOOR, r: 4 }, 6) };
const FEET = k.corners(BASE, 18);

back.push(`<path class="iso-halo" d="${k.haloOf(BASE, -FLOOR_T - BASE_T - FOOT_T, BASE_T + FOOT_T, P)}"/>`);
const byDepth = (points) => [...points].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P));
for (const [x, y] of byDepth(FEET)) {
  const z = -FLOOR_T - BASE_T - FOOT_T;
  back.push(S(k.cylinder(x, y, 9, z, 2, P, 28), { tone: "lo" }));
  back.push(S(k.cylinder(x, y, 7, z + 2, FOOT_T - 2, P, 28), { tone: "mid" }));
  standShape(A.cylinder(x, y, 9, z, 2, { name: "stand.foot-pad" }));
  standShape(A.cylinder(x, y, 7, z + 2, FOOT_T - 2, { name: "stand.foot" }));
}
back.push(S(k.slabOf(BASE, -FLOOR_T - BASE_T, BASE_T, P, 6, 0.8), { tone: "mid", inner: Ln(k.sideSeam(BASE, -FLOOR_T - BASE_T / 2, P, 6), { tone: "faint" }) }));
standShape(A.slab(BASE, -FLOOR_T - BASE_T, BASE_T, { name: "stand.base" }, 6));

// Floor slab with its plank courses (planks run along x, 20 cm wide, joints staggered).
const PLANK = 20;
const planks = [];
for (let y = PLANK; y < ROOM.d; y += PLANK) planks.push(path3([[0, y, 0], [ROOM.w, y, 0]]));
const joints = [];
for (let row = 0, y = 0; y < ROOM.d; row++, y += PLANK) {
  const offset = (row * 67) % 120;
  for (let x = 40 + offset; x < ROOM.w - 10; x += 120) joints.push(path3([[x, y, 0], [x, Math.min(ROOM.d, y + PLANK), 0]]));
}
const floorSeam = Ln(k.sideSeam(FLOOR, -FLOOR_T / 2, P, 2), { tone: "faint" });
back.push(S(k.slabOf(FLOOR, -FLOOR_T, FLOOR_T, P, 2, 0.6), { tone: "mid", inner: floorSeam }));
back.push(Ln(planks.join(""), { tone: "faint" }), Ln(joints.join(""), { tone: "faint" }));
standShape(A.slab(FLOOR, -FLOOR_T, FLOOR_T, { name: "stand.floor" }, 2));

// Walls: the sofa wall (x = -10…0) and the window wall (y = -10…0).
const WALL_L = { x: -ROOM.wall, y: -ROOM.wall, w: ROOM.wall, d: ROOM.d + ROOM.wall, r: 0 };
const WALL_B = { x: 0, y: -ROOM.wall, w: ROOM.w, d: ROOM.wall, r: 0 };
back.push(S(k.slabOf(WALL_L, 0, ROOM.h, P, 2), { tone: "mid" }));
back.push(S(k.slabOf(WALL_B, 0, ROOM.h, P, 2), { tone: "mid" }));
standShape(A.slab(WALL_L, 0, ROOM.h, { name: "stand.wall-left" }, 2));
standShape(A.slab(WALL_B, 0, ROOM.h, { name: "stand.wall-back" }, 2));

// Skirting and cornice run wall to wall; they meet at the corner.
const DOOR = { y0: 401, y1: 451, h: 210, frame: 5 };
const RAIL_Z = 246;
// The cut tops and ends of the walls are hatched, as a section through them.
{
  const hatch = [];
  for (let y = -10; y + 10 <= ROOM.d; y += 7) hatch.push(path3([[-10, y, ROOM.h], [0, y + 10, ROOM.h]]));
  for (let x = 0; x + 10 <= ROOM.w; x += 7) hatch.push(path3([[x, -10, ROOM.h], [x + 10, 0, ROOM.h]]));
  for (let z = 0; z + 10 <= ROOM.h; z += 7) hatch.push(path3([[-10, ROOM.d, z], [0, ROOM.d, z + 10]]));
  for (let z = 0; z + 10 <= ROOM.h; z += 7) hatch.push(path3([[ROOM.w, -10, z], [ROOM.w, 0, z + 10]]));
  // The corners where a cut end meets the room face are real edges: draw them,
  // so the hatching ends on a line.
  const edges = path3([[0, ROOM.d, 0], [0, ROOM.d, ROOM.h]]) + path3([[ROOM.w, 0, 0], [ROOM.w, 0, ROOM.h]]);
  back.push(Ln(hatch.join(""), { tone: "faint" }), Ln(edges, { tone: "lo" }));
}
const trims = [
  { x: 0, y: 0, w: SKIRT.t, d: DOOR.y0 - 5, z: 0, h: SKIRT.h, name: "stand.skirting-left" },
  { x: SKIRT.t, y: 0, w: ROOM.w - SKIRT.t, d: SKIRT.t, z: 0, h: SKIRT.h, name: "stand.skirting-back" },
  { x: 0, y: 0, w: 3, d: ROOM.d, z: ROOM.h - 9, h: 9, name: "stand.cornice-left" },
  { x: 3, y: 0, w: ROOM.w - 3, d: 3, z: ROOM.h - 9, h: 9, name: "stand.cornice-back" },
  { x: 0, y: 0, w: 1.6, d: ROOM.d, z: RAIL_Z, h: 3, name: "stand.picture-rail-left" },
  { x: 1.6, y: 0, w: ROOM.w - 1.6, d: 1.6, z: RAIL_Z, h: 3, name: "stand.picture-rail-back" },
];
for (const t of trims) {
  const plan = { x: t.x, y: t.y, w: t.w, d: t.d, r: 0 };
  back.push(S(k.slabOf(plan, t.z, t.h, P, 2), { tone: "lo", inner: Ln(k.sideSeam(plan, t.z + t.h * 0.62, P, 2), { tone: "faint" }) }));
  standShape(A.slab(plan, t.z, t.h, { name: t.name }, 2));
}

// Window on the back wall: frame, sill, mullion, transom; glazing as panes.
const WIN = { x0: 398, x1: 492, z0: 86, z1: 232, t: 6, depth: 4 };
const winParts = [];
const winBox = (name, x0, x1, z0, z1, y1 = WIN.depth) => winParts.push({ name, plan: { x: x0, y: 0, w: x1 - x0, d: y1, r: 0 }, z0, z1 });
const paneOf = (x0, x1, z0, z1) => ({ x0, x1, z0, z1 });
const MX = (WIN.x0 + WIN.x1) / 2;
const TZ = WIN.z1 - 44;
const panes = [
  paneOf(WIN.x0 + WIN.t, MX - 2, WIN.z0 + WIN.t, TZ - 2),
  paneOf(MX + 2, WIN.x1 - WIN.t, WIN.z0 + WIN.t, TZ - 2),
  paneOf(WIN.x0 + WIN.t, WIN.x1 - WIN.t, TZ + 2, WIN.z1 - WIN.t),
];
// Glass first (flat on the wall face), then the frame over it.
for (const pane of panes) {
  const ring = [[pane.x0, 0.2, pane.z0], [pane.x1, 0.2, pane.z0], [pane.x1, 0.2, pane.z1], [pane.x0, 0.2, pane.z1]];
  const glints = [];
  const span = pane.x1 - pane.x0;
  for (const f of [0.18, 0.3]) {
    const x = pane.x0 + span * f;
    const t = Math.min(pane.z1 - pane.z0, (pane.x1 - x) / 0.55);
    glints.push(path3([[x, 0.2, pane.z0], [x + t * 0.55, 0.2, pane.z0 + t]]));
  }
  back.push(`<path class="iso-glass" d="${path3(ring, true)}"/>`, Ln(glints.join(""), { tone: "faint" }), Ln(path3(ring, true), { tone: "lo" }));
}
winBox("stand.window-left", WIN.x0, WIN.x0 + WIN.t, WIN.z0, WIN.z1);
winBox("stand.window-head", WIN.x0 + WIN.t, WIN.x1 - WIN.t, WIN.z1 - WIN.t, WIN.z1);
winBox("stand.window-mullion", MX - 2, MX + 2, WIN.z0 + WIN.t, TZ - 2, 2.5);
winBox("stand.window-transom", WIN.x0 + WIN.t, WIN.x1 - WIN.t, TZ - 2, TZ + 2, 2.5);
winBox("stand.window-right", WIN.x1 - WIN.t, WIN.x1, WIN.z0, WIN.z1);
winBox("stand.window-foot", WIN.x0 + WIN.t, WIN.x1 - WIN.t, WIN.z0, WIN.z0 + WIN.t);
winBox("stand.window-sill", WIN.x0 - 5, WIN.x1 + 5, WIN.z0 - 4, WIN.z0, 9);
for (const part of winParts) {
  back.push(S(k.slabOf(part.plan, part.z0, part.z1 - part.z0, P, 2), { tone: "mid" }));
  standShape(A.slab(part.plan, part.z0, part.z1 - part.z0, { name: part.name }, 2));
}
// Wall socket by the lamp, on the sofa wall.
const SOCKET = { x: 0, y: 58, w: 0.8, d: 9, r: 0.4 };
back.push(S(k.slabOf(SOCKET, 24, 9, P, 2), { tone: "lo" }) + Dots([at([0.8, 61, 28.5]), at([0.8, 64, 28.5])], { size: 0.45, tone: "mid" }));
standShape(A.slab(SOCKET, 24, 9, { name: "stand.socket" }, 2));
// Door at the open end of the sofa wall: architrave, a four-panel leaf, a lever.
{
  const parts = [
    { name: "stand.door-jamb-back", plan: { x: 0, y: DOOR.y0 - DOOR.frame, w: 2.4, d: DOOR.frame, r: 0 }, z0: 0, z1: DOOR.h + DOOR.frame },
    { name: "stand.door-jamb-front", plan: { x: 0, y: DOOR.y1, w: 2.4, d: DOOR.frame, r: 0 }, z0: 0, z1: DOOR.h + DOOR.frame },
    { name: "stand.door-head", plan: { x: 0, y: DOOR.y0, w: 2.4, d: DOOR.y1 - DOOR.y0, r: 0 }, z0: DOOR.h, z1: DOOR.h + DOOR.frame },
  ];
  const leaf = { x: 0, y: DOOR.y0, w: 1.2, d: DOOR.y1 - DOOR.y0, r: 0 };
  const panels = [];
  const panel = (y0, y1, z0, z1) => panels.push(path3([[1.2, y0, z0], [1.2, y1, z0], [1.2, y1, z1], [1.2, y0, z1]], true));
  const mid = (DOOR.y0 + DOOR.y1) / 2;
  panel(DOOR.y0 + 7, mid - 3, 18, 96);
  panel(mid + 3, DOOR.y1 - 7, 18, 96);
  panel(DOOR.y0 + 7, mid - 3, 112, DOOR.h - 12);
  panel(mid + 3, DOOR.y1 - 7, 112, DOOR.h - 12);
  back.push(S(k.slabOf(leaf, 0, DOOR.h, P, 2), { tone: "mid", inner: Ln(panels.join(""), { tone: "lo" }) }));
  standShape(A.slab(leaf, 0, DOOR.h, { name: "stand.door-leaf" }, 2));
  for (const part of parts) {
    back.push(S(k.slabOf(part.plan, part.z0, part.z1 - part.z0, P, 2), { tone: "mid" }));
    standShape(A.slab(part.plan, part.z0, part.z1 - part.z0, { name: part.name }, 2));
  }
  const rose = G.frameOf([1.2, DOOR.y1 - 8, 102], [1, 0, 0], [0, 1, 0], [0, 0, 1]);
  back.push(S(G.disc(0, 0.8, 2.6, rose, P), { tone: "mid" }));
  standShape(A.disc(rose, 0, 0.8, 2.6, { name: "stand.door-rose" }));
  const lever = { x: 2, y: DOOR.y1 - 20, w: 1.6, d: 12, r: 0.7 };
  back.push(S(k.slabOf(lever, 101, 2, P, 3), { tone: "hi" }));
  standShape(A.slab(lever, 101, 2, { name: "stand.door-lever" }, 3));
  // Light switch beside the door.
  const plate = { x: 0, y: DOOR.y0 - 17, w: 0.8, d: 8, r: 0.4 };
  back.push(S(k.slabOf(plate, 118, 8, P, 2), { tone: "lo" }));
  standShape(A.slab(plate, 118, 8, { name: "stand.switch" }, 2));
  const rocker = { x: 0.8, y: DOOR.y0 - 15, w: 0.6, d: 4, r: 0.3 };
  back.push(S(k.slabOf(rocker, 120, 4, P, 2), { tone: "mid" }));
  standShape(A.slab(rocker, 120, 4, { name: "stand.switch-rocker" }, 2));
}
// Split AC high on the window wall: rounded body, front seam, louvres, status light.
{
  const AC = { x: 72, y: 0, w: 92, d: 22, r: 4 };
  const z0 = 212;
  const h = 30;
  const louvres = [];
  for (let x = AC.x + 8; x <= AC.x + AC.w - 8; x += 3.5) louvres.push(path3([[x, AC.d, z0], [x, AC.d, z0 + 11]]));
  const seam = k.sideSeam(AC, z0 + 11, P, 5);
  back.push(S(k.slabOf(AC, z0, h, P, 5, 0.6), { tone: "mid", inner: Ln(seam, { tone: "lo" }) + Ln(louvres.join(""), { tone: "faint" }) }) + Dots([at([AC.x + AC.w - 10, AC.d, z0 + 16])], { size: 0.7, tone: "hi" }));
  standShape(A.slab(AC, z0, h, { name: "stand.split-ac" }, 5));
}
// Floor vent under the window: a flat grille with closed slots.
const VENT = { x: 418, y: 14, w: 56, d: 12, r: 1 };
const slots = [];
for (let x = VENT.x + 5; x <= VENT.x + VENT.w - 5; x += 4) slots.push(path3([[x, VENT.y + 3, 0.5], [x, VENT.y + VENT.d - 3, 0.5]]));
back.push(S(k.slabOf(VENT, 0, 0.5, P, 3), { tone: "lo", crease: "none" }) + Ln(slots.join(""), { tone: "lo" }) + Ln(k.planOutline(k.insetPlan(VENT, 2.4), 0.5, P, 3), { tone: "faint" }));
standShape(A.slab(VENT, 0, 0.5, { name: "stand.vent" }, 3));

// ── Rug: 300 × 240 cm hand-knotted, fringed on the short ends ───────────────
const RUG = { x: 140, y: 115, w: 300, d: 240, r: 0.5, t: 1.8 };
{
  const borders = [8, 22, 26].map((inset) => k.planOutline(k.insetPlan(RUG, inset), RUG.t, P, 2)).join("");
  const cx = RUG.x + RUG.w / 2;
  const cy = RUG.y + RUG.d / 2;
  const medallion = [
    [cx - 56, cy, RUG.t],
    [cx, cy - 46, RUG.t],
    [cx + 56, cy, RUG.t],
    [cx, cy + 46, RUG.t],
  ];
  const inner = [
    [cx - 30, cy, RUG.t],
    [cx, cy - 24, RUG.t],
    [cx + 30, cy, RUG.t],
    [cx, cy + 24, RUG.t],
  ];
  const motif = path3(medallion, true) + path3(inner, true) + path3([medallion[0], inner[0]]) + path3([medallion[1], inner[1]]) + path3([medallion[2], inner[2]]) + path3([medallion[3], inner[3]]);
  const corners = k
    .corners(k.insetPlan(RUG, 26), 0)
    .map(([x, y]) => {
      const sx = x < cx ? 1 : -1;
      const sy = y < cy ? 1 : -1;
      return path3([[x + sx * 22, y, RUG.t], [x, y + sy * 18, RUG.t]]);
    })
    .join("");
  box("rug", "field", [RUG.x, RUG.y, 0], [RUG.x + RUG.w, RUG.y + RUG.d, RUG.t], { r: RUG.r, tone: "hi", steps: 2, extra: Ln(borders, { tone: "mid" }) + Ln(motif + corners, { tone: "mid" }) + Dots([at([cx, cy, RUG.t])], { size: 0.7, tone: "hi" }) });
  for (const [x0, x1] of [
    [RUG.x - 5, RUG.x],
    [RUG.x + RUG.w, RUG.x + RUG.w + 5],
  ]) {
    const ticks = [];
    for (let y = RUG.y + 3; y <= RUG.y + RUG.d - 3; y += 3) ticks.push(path3([[x0, y, 0.6], [x1, y, 0.6]]));
    box("rug", "fringe", [x0, RUG.y + 1, 0], [x1, RUG.y + RUG.d - 1, 0.6], { r: 0, steps: 2, tone: "mid", crease: "none", extra: Ln(ticks.join(""), { tone: "lo" }) });
  }
}
const RUG_TOP = RUG.t;

// ── Sofa: 320 × 135 × 76 cm, three magnetic modules, back to the left wall ──
const SOFA = { x0: 1.5, x1: 136.5, y0: 75, y1: 395 };
{
  const arm = 20;
  const yIn0 = SOFA.y0 + arm;
  const yIn1 = SOFA.y1 - arm;
  const module = (yIn1 - yIn0) / 3;
  box("sofa", "plinth", [SOFA.x0 + 8, SOFA.y0 + 8, 0], [SOFA.x1 - 8, SOFA.y1 - 8, 10], { r: 1, tone: "mid", steps: 2 });
  box("sofa", "back-frame", [SOFA.x0, yIn0, 10], [SOFA.x0 + 20, yIn1, 70], { r: 3, steps: 4, inner: Ln(k.sideSeam({ x: SOFA.x0, y: yIn0, w: 20, d: yIn1 - yIn0, r: 3 }, 40, P, 4), { tone: "faint" }) });
  for (let m = 0; m < 3; m++) {
    const y0 = yIn0 + m * module;
    const y1 = y0 + module;
    const plan = { x: SOFA.x0 + 20, y: y0, w: SOFA.x1 - SOFA.x0 - 20, d: module, r: 1.5 };
    box("sofa", "base", [plan.x, y0, 10], [SOFA.x1, y1, 38], { r: 1.5, steps: 3, inner: Ln(k.sideSeam(plan, 18, P, 3), { tone: "faint" }) });
  }
  for (const [y0, y1] of [
    [SOFA.y0, yIn0],
    [yIn1, SOFA.y1],
  ]) {
    const plan = { x: SOFA.x0, y: y0, w: SOFA.x1 - SOFA.x0, d: y1 - y0, r: 5 };
    box("sofa", "arm", [SOFA.x0, y0, 10], [SOFA.x1, y1, 60], { r: 5, steps: 5, inner: Ln(k.sideSeam(plan, 52, P, 5), { tone: "faint" }) });
  }
  for (let m = 0; m < 3; m++) {
    const y0 = yIn0 + m * module + 0.5;
    const y1 = y0 + module - 1;
    const back = { x: SOFA.x0 + 20, y: y0, w: 22, d: y1 - y0, r: 5 };
    box("sofa", "back-cushion", [back.x, y0, 38], [back.x + back.w, y1, 74], { r: 5, steps: 5, inner: Ln(k.sideSeam(back, 56, P, 5), { tone: "faint" }) });
    const seat = { x: SOFA.x0 + 42, y: y0, w: SOFA.x1 - SOFA.x0 - 43, d: y1 - y0, r: 4 };
    box("sofa", "seat-cushion", [seat.x, y0, 38], [seat.x + seat.w, y1, 52], { r: 4, steps: 5, inner: Ln(k.sideSeam(seat, 45, P, 5), { tone: "faint" }) });
  }
  for (const yc of [yIn0 + 26, yIn1 - 26]) box("sofa", "pillow", [SOFA.x0 + 42, yc - 20, 52], [SOFA.x0 + 54, yc + 20, 90], { r: 5, steps: 5 });
}

// ── Coffee table: Ø115 × 42 cm, fluted glass drum, ash rim, swivel tier ─────
const TABLE = { x: 230, y: 235, r: 57.5 };
{
  const F = UP(TABLE.x, TABLE.y, RUG_TOP);
  disc("table", "plinth", F, 0, 3, 30, { tone: "mid" });
  const flutes = (s0, s1) => Ln(G.ribsOf(F, s0, s1, 26, 36, P, { least: 0.15 }), { tone: "faint" });
  disc("table", "drum-low", F, 3, 12, 26, { inner: flutes(3, 12) });
  disc("table", "swivel-tier", F, 12, 15, 45, { tone: "hi", bevel: 0.4, extra: Dots(G.dotsOf(F, 15, 40, 8, P), { size: 0.45, tone: "mid" }) });
  disc("table", "drum-high", F, 15, 35.2, 26, { inner: flutes(15, 35.2) });
  disc("table", "ash-rim", F, 35.2, 37.6, TABLE.r, { tone: "hi", bevel: 0.4 });
  disc("table", "glass-top", F, 37.6, 42 - RUG_TOP, TABLE.r - 2.5, { tone: "hi", inner: Ln(k.ring(TABLE.x, TABLE.y, TABLE.r - 7, RUG_TOP + 42 - RUG_TOP, P, 64), { tone: "faint" }) });
}

// ── Armchair: 92 × 88 × 78 cm walnut lounge chair, facing the sofa ──────────
{
  const X0 = 336;
  const X1 = 424;
  const Y0 = 219;
  const Y1 = 311;
  const z = RUG_TOP;
  for (const [x, y] of byDepth([
    [342, 222],
    [418, 222],
    [342, 308],
    [418, 308],
  ])) {
    const F = UP(x, y, z);
    disc("armchair", "ferrule", F, 0, 1.4, 2.4, { tone: "mid" });
    turned("armchair", "leg", F, [
      [1.4, 2.1],
      [18, 2.6],
    ]);
  }
  for (const [y0, y1, c0, c1] of [
    [Y0, Y0 + 6, Y0 - 1, Y0 + 6],
    [Y1 - 6, Y1, Y1 - 6, Y1 + 1],
  ]) {
    box("armchair", "side-frame", [X0 + 2, y0, z + 18], [X1 - 2, y1, z + 58], { r: 1, steps: 3 });
    box("armchair", "arm-cap", [X0, c0, z + 58], [X1, c1, z + 61], { r: 1.5, steps: 3, bevel: 0.3 });
  }
  box("armchair", "seat-deck", [X0 + 2, Y0 + 6, z + 18], [X1 - 2, Y1 - 6, z + 28], { r: 0.5, steps: 2, tone: "mid" });
  box("armchair", "back-frame", [X1 - 10, Y0 + 6, z + 28], [X1 - 2, Y1 - 6, z + 76], { r: 1, steps: 3 });
  const seat = { x: X0 + 4, y: Y0 + 7, w: X1 - 10 - (X0 + 4) - 14, d: Y1 - Y0 - 14, r: 5 };
  box("armchair", "seat-cushion", [seat.x, seat.y, z + 28], [seat.x + seat.w, seat.y + seat.d, z + 42], { r: 5, steps: 5, inner: Ln(k.sideSeam(seat, z + 35, P, 5), { tone: "faint" }) });
  const backC = { x: X1 - 24, y: Y0 + 7, w: 14, d: Y1 - Y0 - 14, r: 5 };
  box("armchair", "back-cushion", [backC.x, backC.y, z + 28], [backC.x + backC.w, backC.y + backC.d, z + 70], { r: 5, steps: 5, inner: Ln(k.sideSeam(backC, z + 49, P, 5), { tone: "faint" }) });
  disc("armchair", "neck-bolster", ALONG_Y(X1 - 17, 0, z + 75), Y0 + 12, Y1 - 12, 5, { tone: "hi" });
}

// ── Credenza: 200 × 45 × 52 cm walnut, slatted doors, turned legs ───────────
const CRED = { x0: 185, x1: 385, y0: 4, y1: 49, legs: 12, top: 52 };
{
  for (const [x, y] of byDepth([
    [193, 11],
    [377, 11],
    [193, 42],
    [377, 42],
  ])) {
    const F = UP(x, y, 0);
    disc("credenza", "foot", F, 0, 1, 2.6, { tone: "mid" });
    turned("credenza", "leg", F, [
      [1, 2],
      [CRED.legs, 3],
    ]);
  }
  box("credenza", "carcass", [CRED.x0, CRED.y0, CRED.legs], [CRED.x1, CRED.y1, CRED.top - 2], { r: 1, steps: 3, tone: "hi" });
  box("credenza", "top", [CRED.x0 - 1, CRED.y0 - 0.5, CRED.top - 2], [CRED.x1 + 1, CRED.y1 + 0.5, CRED.top], { r: 1.2, steps: 3, bevel: 0.3 });
  const doors = [
    [CRED.x0 + 3, CRED.x0 + 67],
    [CRED.x0 + 68, CRED.x0 + 132],
    [CRED.x0 + 133, CRED.x0 + 197],
  ];
  for (const [x0, x1] of doors) {
    const slats = [];
    for (let x = x0 + 3; x <= x1 - 3; x += 2.6) slats.push(path3([[x, CRED.y1 + 1, CRED.legs + 3], [x, CRED.y1 + 1, CRED.top - 5]]));
    box("credenza", "door", [x0, CRED.y1, CRED.legs + 3], [x1, CRED.y1 + 1, CRED.top - 5], { r: 0, steps: 2, tone: "hi", extra: Ln(slats.join(""), { tone: "lo" }) });
  }
}

// ── Planter: Ø24 × 45 cm fluted stoneware, faux eucalyptus and olive ───────
const VASE = { x: 355, y: 26.5, z: CRED.top };
{
  const F = UP(VASE.x, VASE.y, VASE.z);
  disc("planter", "pad", F, 0, 0.6, 7.5, { tone: "lo" });
  const profile = [
    [0.6, 8],
    [2.6, 9],
    [34, 12],
    [37, 11.4],
    [40, 8.4],
    [44.4, 8.6],
  ];
  const flutes = Ln(G.ribsOf(F, 2.6, 34, 9, 28, P, { r1: 12, least: 0.18 }), { tone: "faint" });
  turned("planter", "vase", F, profile, { inner: flutes });
  disc("planter", "soil", F, 44.4, 44.8, 7.2, { tone: "lo" });
  const topZ = VASE.z + 44.8;
  const stems = [
    { a: 200, reach: 11, rise: 34, r: 2.6 },
    { a: 300, reach: 9, rise: 44, r: 2.2 },
    { a: 20, reach: 12, rise: 30, r: 2.4 },
    { a: 110, reach: 8, rise: 40, r: 2.2 },
    { a: 330, reach: 5, rise: 48, r: 2 },
  ];
  for (const stem of stems) {
    const rad = (stem.a * Math.PI) / 180;
    const dx = Math.cos(rad);
    const dy = Math.sin(rad);
    const start = [VASE.x + dx * 2.2, VASE.y + dy * 2.2, topZ];
    const mid = [VASE.x + dx * (2.2 + stem.reach * 0.35), VASE.y + dy * (2.2 + stem.reach * 0.35), topZ + stem.rise * 0.6];
    const end = [VASE.x + dx * (2.2 + stem.reach), VASE.y + dy * (2.2 + stem.reach), topZ + stem.rise];
    const route = G.fillet([start, mid, end], 10, 8);
    tube("planter", "stem", route, 0.45, { tone: "mid" });
    const tip = route[route.length - 1];
    const dir = G.unit3(G.sub3(tip, route[route.length - 2]));
    ball("planter", "leaf", G.add3(tip, G.mul3(dir, stem.r - 0.03)), stem.r, { tone: "hi" });
  }
}

// ── Floor lamp: 45 × 50 × 165 cm, weighted base, tray, blossom diffuser ────
{
  const LX = 48;
  const LY = 32;
  const F = UP(LX, LY, 0);
  turned("lamp", "base", F, [
    [0, 16],
    [2.4, 16],
    [3.4, 13],
  ], { tone: "mid" });
  box("lamp", "pedal", [LX + 16, LY - 3, 0], [LX + 22, LY + 3, 3.2], { r: 1.2, steps: 3, tone: "mid", extra: Dots([at([LX + 19, LY, 3.2])], { size: 0.5, tone: "hi" }) });
  disc("lamp", "stem-low", F, 3.4, 66, 1.4);
  disc("lamp", "tray-collar", F, 66, 69, 2.6, { tone: "mid" });
  disc("lamp", "tray", F, 69, 71, 15, { tone: "hi", bevel: 0.3 });
  disc("lamp", "stem-high", F, 71, 145, 1.4);
  disc("lamp", "socket", F, 145, 149, 2.8, { tone: "mid" });
  turned("lamp", "diffuser", F, [
    [149, 2.8],
    [156, 12.5, 1],
    [165, 17],
  ], { tone: "hi" });
}

// ── Art: 100 × 140 cm plaster relief in an ash shadowbox, on the back wall ──
{
  const X0 = 235;
  const X1 = 335;
  const Z0 = 80;
  const Z1 = 220;
  const ribs = [];
  for (let x = X0 + 10; x <= X1 - 10; x += 5) ribs.push(path3([[x, 2, Z0 + 6], [x, 2, Z1 - 6]]));
  box("art", "backing", [X0, 0, Z0], [X1, 2, Z1], { r: 0, steps: 2, tone: "mid", extra: Ln(ribs.join(""), { tone: "faint" }) });
  // Frame: wall-facing slabs are boxes in y; draw them as z-slabs by plan.
  const frame = (label, x0, x1, z0, z1) => box("art", label, [x0, 2, z0], [x1, 6, z1], { r: 0, steps: 2, tone: "hi" });
  frame("frame-left", X0, X0 + 6, Z0, Z1);
  frame("frame-right", X1 - 6, X1, Z0, Z1);
  frame("frame-head", X0 + 6, X1 - 6, Z1 - 6, Z1);
  frame("frame-foot", X0 + 6, X1 - 6, Z0, Z0 + 6);
  disc("art", "relief-sun", FACING_Y(285, 0, 164), 2, 4.5, 26, { tone: "hi" });
  disc("art", "relief-moon", FACING_Y(262, 0, 112), 2, 4, 13, { tone: "hi" });
  disc("art", "relief-seed", FACING_Y(307, 0, 104), 2, 3.6, 8, { tone: "hi" });
}

// ── Settle depth order, emit ─────────────────────────────────────────────────
A.settle(R, P);
const items = [...R.items].sort((a, b) => a.key - b.key);

// A standalone file with its own styles, so the page can use it as an image.
// White faces and grey-brown lines: the hero multiplies it onto its background.
const CSS = `
.iso-fill,.iso-top{fill:#fff}
.iso-shade[data-shade="0"]{fill:#e2dcd6}
.iso-shade[data-shade="1"]{fill:#e9e4df}
.iso-shade[data-shade="2"],.tb-body{fill:#f0ece8}
.iso-shade[data-shade="3"],.iso-glass{fill:#f6f3f0}
.iso-halo{fill:#8a7a6c;filter:blur(9px);opacity:.3;transform:translateY(3px)}
.iso-line{fill:none;stroke:#b5a99f;stroke-width:.6;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.iso-line[data-tone="hi"]{stroke:#4a3428}
.iso-line[data-tone="mid"]{stroke:#8f8075}
.iso-line[data-tone="faint"]{stroke:#d6cdc5}
.iso-dots circle{fill:#4a3428;opacity:.32}
`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><style>${CSS}</style>${back.join("")}${items.map((item) => item.svg).join("")}</svg>\n`;
const out = join(ROOT, "public", "hero", "isometric-room.svg");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, svg);
console.log(`wrote public/hero/isometric-room.svg ${(svg.length / 1024).toFixed(0)} KB · ${items.length} items · ${R.solids.length} solids`);

A.auditOrExit(R, P);
