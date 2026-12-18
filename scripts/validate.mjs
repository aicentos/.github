import { readFileSync, existsSync } from "node:fs";
let fail = 0;
for (const f of ["profile/README.md","README.md","LICENSE","CONTRIBUTING.md","SECURITY.md","CODE_OF_CONDUCT.md",".github/pull_request_template.md",".github/ISSUE_TEMPLATE/bug-report.yml",".github/ISSUE_TEMPLATE/feature-request.yml"]) {
  if (!existsSync(f) || !readFileSync(f,"utf8").trim()) { console.error(`missing/empty ${f}`); fail++; }
}
const profile = readFileSync("profile/README.md","utf8");
for (const repo of ["centfox","centfox-plugins","centfox-official-marketplace","centfox-design-system-templates","magpie-centfox","centfox-skills","centfox-themes","centfox-examples","homebrew-tap","centcanvas","docs"]) {
  if (!profile.includes(`github.com/aicentos/${repo})`)) { console.error(`profile missing repo ${repo}`); fail++; }
}
for (const m of profile.matchAll(/\]\((https?:[^)]+)\)/g)) { try { new URL(m[1]); } catch { console.error(`bad url ${m[1]}`); fail++; } }
if (fail) process.exit(1);
console.log("org profile ok");
