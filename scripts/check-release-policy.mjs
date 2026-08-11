import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

function collectFiles(target) {
  const absolute = path.join(root, target);
  if (!fs.existsSync(absolute)) return [];
  const stat = fs.statSync(absolute);
  if (stat.isFile()) return [absolute];
  const entries = fs.readdirSync(absolute, { withFileTypes: true });
  return entries.flatMap(entry => collectFiles(path.join(target, entry.name)));
}

const targets = ["app", "components", "core", "README.md", "docs", "package.json", "package-lock.json"];
const files = targets.flatMap(collectFiles);
const source = files.map(file => fs.readFileSync(file, "utf8")).join("\n");
const userFacing = ["app", "components", "core", "README.md"].flatMap(collectFiles)
  .map(file => fs.readFileSync(file, "utf8")).join("\n");

const checks = [
  { name: "telecom URI", source, terms: ["tel:", "callto:", "sip:"] },
  { name: "telecom dependency or affordance", source, terms: ["twilio", "telnyx", "plivo", "vonage", "dialer"] },
  { name: "verdict token family", source, terms: ["--verdict-"] },
  { name: "unsupported claim", source: userFacing, terms: ["carrier verified", "carrier-confirmed", "carrier confirmed", "we contacted the carrier", "label removed", "handset measured", "guaranteed result", "risk score:"] }
];

for (const check of checks) {
  const hit = check.terms.find(term => check.source.toLowerCase().includes(term.toLowerCase()));
  if (hit) {
    console.error("Release policy hit (" + check.name + "): " + hit);
    process.exit(1);
  }
}

console.log("Release policy passed across " + files.length + " files.");
