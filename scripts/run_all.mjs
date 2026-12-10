#!/usr/bin/env node
/**
 * UNIFIED FROZEN-REFEREE VERIFICATION RUNNER
 * Executes all 5 campaigns of absolute-shtuki-foundry and writes receipts/latest_verification.json.
 *
 * Zero external dependencies — pure Node.js (>= 18).
 * Author: macxman
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { REFEREE_CONFIG, REFEREE_HASH } from "../src/core/referee.mjs";
import { runCampaign1 } from "../src/campaign1_weil_rh_c_cross_c.mjs";
import { runCampaign2 } from "../src/campaign2_drinfeld_shtukas_fqt.mjs";
import { runCampaign3 } from "../src/campaign3_witt_vectors_borger_f1.mjs";
import { runCampaign4 } from "../src/campaign4_fargues_fontaine_mazur.mjs";
import { runCampaign5 } from "../src/campaign5_absolute_shtuki_synthesis.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..");

const tStart = Date.now();
const runners = [runCampaign1, runCampaign2, runCampaign3, runCampaign4, runCampaign5];

console.log("========================================================================");
console.log("  ABSOLUTE-SHTUKI-FOUNDRY — FROZEN-REFEREE 5-CAMPAIGN VERIFICATION");
console.log(`  Referee Hash: ${REFEREE_HASH} | Node ${process.version}`);
console.log("========================================================================");

const results = [];
let passed = 0;
for (const run of runners) {
  const res = run();
  results.push(res);
  if (res.verified) passed++;
  console.log(`${res.verified ? "[PASS]" : "[FAIL]"} ${res.campaign} (${res.elapsedMs} ms)`);
}

const totalMs = Date.now() - tStart;
const allVerified = passed === runners.length;

const receipt = {
  repository: "absolute-shtuki-foundry",
  author: "macxman",
  nodeVersion: process.version,
  refereeConfig: REFEREE_CONFIG,
  refereeHash: REFEREE_HASH,
  summary: {
    verifiedCount: passed,
    totalCampaigns: runners.length,
    allVerified,
    totalElapsedMs: totalMs
  },
  campaigns: results
};

const receiptsDir = path.join(REPO_ROOT, "receipts");
fs.mkdirSync(receiptsDir, { recursive: true });
fs.writeFileSync(path.join(receiptsDir, "latest_verification.json"), JSON.stringify(receipt, null, 2) + "\n", "utf8");

console.log("------------------------------------------------------------------------");
console.log(`  SUMMARY: ${passed}/${runners.length} VERIFIED in ${(totalMs / 1000).toFixed(2)}s`);
console.log(`  Receipt written to: receipts/latest_verification.json`);
console.log("========================================================================");

if (!allVerified) {
  for (const r of results) {
    if (!r.verified) {
      console.error("\nFAILED CAMPAIGN DIAGNOSTIC:");
      console.error(JSON.stringify(r, null, 2));
    }
  }
  process.exit(1);
}
