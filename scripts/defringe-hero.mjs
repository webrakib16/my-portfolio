/**
 * Defringe Hero-cutout.png: replace white-matte contaminated edge pixels
 * with inward-continuation colors. Alpha stays binary (hard cutout edge
 * colors become the natural subject color, so no white halo on dark bg).
 *
 * Run: node scripts/defringe-hero.mjs
 */
import sharp from "sharp";
import { mkdirSync, copyFileSync } from "node:fs";
import path from "node:path";

const SRC = "public/assets/Hero-cutout.png";
const BACKUP_DIR = ".asset-backup";

mkdirSync(BACKUP_DIR, { recursive: true });
copyFileSync(SRC, path.join(BACKUP_DIR, "Hero-cutout-original.png"));

const { data: raw, info } = await sharp(SRC)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const W = info.width, H = info.height;
console.log("decoded", W, "x", H);

// Distance to nearest transparent pixel (BFS on 8-neighbors), binary alpha assumed
const alpha = (x, y) => raw[(y * W + x) * 4 + 3];
const dist = new Int32Array(W * H).fill(-1);
const queue = new Int32Array(W * H);
let qh = 0, qt = 0;
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = y * W + x;
    if (alpha(x, y) < 128) { dist[i] = 0; queue[qt++] = i; }
  }
}
const NEI = [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]];
while (qh < qt) {
  const i = queue[qh++];
  const x = i % W, y = (i / W) | 0;
  for (const [dx, dy] of NEI) {
    const nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
    const j = ny * W + nx;
    if (dist[j] === -1) { dist[j] = dist[i] + 1; queue[qt++] = j; }
  }
}

// Fringe band: opaque pixels within FRINGE_PX of transparency.
// Replace color with distance-weighted average of interior pixels (d > FRINGE_PX+2)
// sampled in a small window, so edges continue naturally inward.
const FRINGE_PX = 3;
const SAMPLE_D = FRINGE_PX + 1; // interior starts after this distance
const RADIUS = 7;
const out = Buffer.from(raw);
let touched = 0;
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = y * W + x;
    const d = dist[i];
    if (d <= 0 || d > FRINGE_PX) continue;
    let sr = 0, sg = 0, sb = 0, sw = 0;
    for (let dy = -RADIUS; dy <= RADIUS; dy++) {
      const ny = y + dy;
      if (ny < 0 || ny >= H) continue;
      for (let dx = -RADIUS; dx <= RADIUS; dx++) {
        const nx = x + dx;
        if (nx < 0 || nx >= W) continue;
        const j = ny * W + nx;
        if (dist[j] <= SAMPLE_D) continue; // interior only
        const wgt = Math.exp(-(dx * dx + dy * dy) / 12);
        sr += raw[j * 4] * wgt; sg += raw[j * 4 + 1] * wgt; sb += raw[j * 4 + 2] * wgt; sw += wgt;
      }
    }
    if (sw > 0) {
      const o = i * 4;
      out[o] = Math.min(255, Math.round(sr / sw));
      out[o + 1] = Math.min(255, Math.round(sg / sw));
      out[o + 2] = Math.min(255, Math.round(sb / sw));
      touched++;
    }
  }
}
console.log("fringe pixels corrected:", touched);

await sharp(out, { raw: { width: W, height: H, channels: 4 } })
  .png({ compressionLevel: 9 })
  .toFile(SRC);
console.log("saved", SRC);
