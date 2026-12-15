#!/usr/bin/env node
const fs = require("fs");
const lines = fs.readFileSync(process.argv[2], "utf8").split("\n").filter(Boolean).reverse();

let end;
for (const l of lines) {
  try { const j = JSON.parse(l); if (j.type === "run_end") { end = j; break; } } catch {}
}

if (!end) {
  console.log("Status : failed\nIssue : no result found (is kane-cli logged in and Chrome installed?)\nWhat to correct : check evidence/*.stderr.log");
  process.exit(1);
}

if (end.status === "passed") {
  console.log("Status : success\nIssue : none\nWhat to correct : nothing");
  process.exit(0);
}

const checks = Object.values(end.context?.memory || {});
const bad = checks.find(
  (m) => m.expected_value != null && String(m.extracted_value) !== String(m.expected_value)
);

const issue = bad
  ? `${bad.human_description}: expected ${bad.expected_value}, but the page shows ${bad.extracted_value}`
  : end.one_liner || end.reason || "unknown failure";

const fix = bad
  ? `The app produces the wrong value. Fix the code that calculates it (not the test), then rerun.`
  : end.verdict?.suggestion || end.summary || "see the full run in evidence/";

console.log(`Status : failed\nIssue : ${issue}\nWhat to correct : ${fix}`);
process.exit(1);