/**
 * DETERMINISTIC PRNG & FROZEN STATISTICAL REFEREE HARNESS
 *
 * Zero external dependencies — pure Node.js (>= 18).
 * Author: macxman
 */

import crypto from "node:crypto";

export function makeRNG(seed = 6060) {
  let a = seed >>> 0;
  function rand() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  return { rand };
}

export function computeAUC(scores, labels) {
  const pairs = Array.from(scores, (s, i) => ({ s, y: labels[i] }));
  pairs.sort((a, b) => a.s - b.s);
  let pos = 0, neg = 0;
  for (const p of pairs) if (p.y === 1) pos++; else neg++;
  if (pos === 0 || neg === 0) return 0.5;
  let rankSum = 0;
  let i = 0;
  while (i < pairs.length) {
    let j = i;
    while (j + 1 < pairs.length && pairs[j + 1].s === pairs[i].s) j++;
    const avgRank = 0.5 * (i + j) + 1;
    for (let k = i; k <= j; k++) if (pairs[k].y === 1) rankSum += avgRank;
    i = j + 1;
  }
  return (rankSum - (pos * (pos + 1)) / 2) / (pos * neg);
}

export function evaluatePredictor(scores, labels, seed = 9301, nBoot = 2000, nPerm = 1500) {
  const rng = makeRNG(seed);
  const n = scores.length;
  const auc = computeAUC(scores, labels);

  let sumB = 0, sumB2 = 0;
  const bs = new Array(n);
  const by = new Uint8Array(n);
  for (let b = 0; b < nBoot; b++) {
    for (let i = 0; i < n; i++) {
      const idx = Math.floor(rng.rand() * n);
      bs[i] = scores[idx];
      by[i] = labels[idx];
    }
    const v = computeAUC(bs, by);
    sumB += v;
    sumB2 += v * v;
  }
  const meanB = sumB / nBoot;
  const se = Math.sqrt(Math.max(1e-12, sumB2 / nBoot - meanB * meanB));
  const zVsNull = Number(((auc - 0.5) / se).toFixed(2));

  const permY = Uint8Array.from(labels);
  let extreme = 0;
  const obsDist = Math.abs(auc - 0.5);
  for (let p = 0; p < nPerm; p++) {
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(rng.rand() * (i + 1));
      const tmp = permY[i]; permY[i] = permY[j]; permY[j] = tmp;
    }
    if (Math.abs(computeAUC(scores, permY) - 0.5) >= obsDist - 1e-12) extreme++;
  }
  const pVal = Number(((extreme + 1) / (nPerm + 1)).toFixed(4));
  return { auc: Number(auc.toFixed(4)), se: Number(se.toFixed(4)), zVsNull, pVal };
}

export const REFEREE_CONFIG = Object.freeze({
  suite: "absolute-shtuki-foundry-v1",
  minMarginOverBaseline: 0.10,
  maxPVal: 0.005,
  nBoot: 2000,
  nPerm: 1500
});

export const REFEREE_HASH = crypto
  .createHash("sha256")
  .update(JSON.stringify(REFEREE_CONFIG))
  .digest("hex")
  .slice(0, 16);
