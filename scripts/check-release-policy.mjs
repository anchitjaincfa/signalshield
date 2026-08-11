import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const files = ["app", "components", "core", "package.json"].map(function(item) { return path.join(root, item); });
const source = files.filter(function(item) { return fs.existsSync(item); }).map(function(item) {
  if (fs.statSync(item).isDirectory()) return fs.readdirSync(item, { withFileTypes: true }).filter(function(entry) { return entry.isFile(); }).map(function(entry) { return fs.readFileSync(path.join(item, entry.name), "utf8"); }).join("\n");
  return fs.readFileSync(item, "utf8");
}).join("\n");
const forbidden = ["tel:", "callto:", "sip:", "twilio", "telnyx", "plivo", "vonage", "dialer"];
const hit = forbidden.find(function(term) { return source.toLowerCase().includes(term); });
if (hit) {
  console.error("Release policy hit: " + hit);
  process.exit(1);
}
console.log("Release policy passed.");
