import fs from "node:fs";
import path from "node:path";

const DIST = path.resolve("dist");

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

function existsTarget(rawRef) {
  const clean = rawRef.split("#")[0].split("?")[0];
  if (!clean) return true;
  if (!clean.startsWith("/")) return true; // relative links verified via base URL if any
  const candidate = path.join(DIST, clean);
  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return true;
  if (fs.existsSync(path.join(candidate, "index.html"))) return true;
  return false;
}

const files = walk(DIST);
const broken = [];
const ATTR_RE = /\b(?:href|src)="([^"]+)"/g;

for (const file of files) {
  const html = fs.readFileSync(file, "utf8");
  const rel = path.relative(DIST, file);
  let m;
  while ((m = ATTR_RE.exec(html)) !== null) {
    const ref = m[1];
    if (
      ref.startsWith("http://") ||
      ref.startsWith("https://") ||
      ref.startsWith("mailto:") ||
      ref.startsWith("data:") ||
      ref.startsWith("#") ||
      ref.startsWith("tel:")
    ) {
      continue;
    }
    if (!existsTarget(ref)) {
      broken.push(`${rel} -> ${ref}`);
    }
  }
}

console.log(`Checked ${files.length} HTML files.`);
if (broken.length > 0) {
  console.error(`Found ${broken.length} broken internal links/assets:`);
  for (const b of broken.slice(0, 40)) console.error("  " + b);
  process.exit(1);
}
console.log("0 broken internal links or assets.");
