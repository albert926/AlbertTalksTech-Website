import fs from "node:fs";
import path from "node:path";

const srcDir = path.resolve("static");
const outDir = path.resolve(process.argv[2] || "dist");

if (!fs.existsSync(srcDir)) {
  console.error(`static directory not found: ${srcDir}`);
  process.exit(1);
}
fs.mkdirSync(outDir, { recursive: true });

for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
  const from = path.join(srcDir, entry.name);
  const to = path.join(outDir, entry.name);
  fs.cpSync(from, to, { recursive: true });
}
console.log(`Copied static assets to ${outDir}`);
