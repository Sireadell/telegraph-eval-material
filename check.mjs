// Checks this inventory against Telegraph's live records. Node 18 or newer, no install, no key.
// Usage: node check.mjs
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const WALLET = "0xb3FB14FEcac09efbD0C74Fc07d50d7eD1eef2B53";
const API = "https://devnode.telegraphprotocol.com/api/evalpool/submissions/mine";
const table = (f) => {
  const [head, ...rows] = readFileSync(new URL(f, import.meta.url), "utf8").trim().split(/\r?\n/).map((l) => l.split(","));
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
};
const batches = table("BATCHES.csv"), inventory = table("INVENTORY.csv");
async function records(type) {
  const all = [];
  for (let offset = 0; ; offset += 5000) {
    let rows;
    for (let k = 0; k < 4 && !rows; k++) {
      try {
        const r = await fetch(`${API}?submitter=${WALLET}&intent_id=${type}&limit=5000&offset=${offset}`, { signal: AbortSignal.timeout(20000) });
        if (r.ok) rows = (await r.json()).rows ?? [];
      } catch {}
      if (!rows) await new Promise((s) => setTimeout(s, 1000 * (k + 1)));
    }
    if (!rows) throw new Error(`Telegraph did not answer for ${type}`);
    all.push(...rows);
    if (rows.length < 5000) return all;
  }
}
const queue = inventory.map((r) => r.task_type), live = {}, failed = [];
await Promise.all(Array.from({ length: 14 }, async () => {
  for (let t; (t = queue.shift()); ) await records(t).then((r) => (live[t] = r), () => failed.push(t));
}));
let match = 0, checked = 0; const wrong = [];
for (const b of batches) {
  if (!live[b.task_type]) continue;
  checked++;
  const hashes = live[b.task_type].filter((x) => x.created_at >= b.first_record_utc && x.created_at <= b.last_record_utc).map((x) => x.row_hash).sort();
  const same = hashes.length === +b.records && createHash("sha256").update(hashes.join("\n")).digest("hex") === b.fingerprint_sha256;
  same ? match++ : wrong.push(`${b.batch_id} ${b.task_type}`);
}
const since = Object.values(live).flat().filter((x) => x.created_at >= "2026-12-17"), ok = (x) => x.status === "admitted" || x.status === "eligible";
const per = Object.values(live).map((r) => r.filter((x) => x.created_at >= "2026-12-17" && ok(x)).length);
console.log(`Batches that match the live records: ${match} of ${checked}`);
console.log(`Records sent since 17 December 2026: ${since.length}`);
console.log(`Counting now: ${since.filter(ok).length} (inventory: ${inventory.reduce((s, r) => s + +r.counts, 0)})`);
console.log(`Task types with a counting record: ${per.filter((n) => n > 0).length}, with 10 or more: ${per.filter((n) => n >= 10).length}`);
const good = new Set(Object.entries(live).flatMap(([t, r]) => r.filter(ok).map((x) => t + x.row_hash))), claimed = table("CLAIMED.csv");
console.log(`Claimed questions that count now: ${claimed.filter((c) => good.has(c.task_type + c.record_fingerprint)).length} of ${claimed.length}`);
const calls = table("MCP_CALLS.csv"), said = (k) => calls.filter((c) => c.result === k).length;
console.log(`Questions asked through Telegraph's MCP server: ${calls.length} on ${new Set(calls.map((c) => c.date)).size} dates, ${calls.filter((c) => c.receipt_hash).length} with a receipt. Agreed ${said("agreed")}, partly ${said("partly")}, no ${said("no")}, refused ${said("refused")}`);
if (wrong.length) console.log("Do not match:", wrong.join("; "));
if (failed.length) console.log("No answer from Telegraph, run again:", failed.join(", "));
process.exitCode = wrong.length || failed.length ? 1 : 0;
