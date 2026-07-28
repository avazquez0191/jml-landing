/**
 * Rewrites the site domain everywhere it appears.
 * Usage: node scripts/set-domain.mjs https://jmlconnection.com
 */
import { readFileSync, writeFileSync } from "node:fs";

const CURRENT = "https://jmlconnection.com";
const FILES = ["public/index.html", "public/robots.txt", "public/sitemap.xml"];

const next = process.argv[2]?.replace(/\/+$/, "");
if (!next || !/^https?:\/\/[^/\s]+$/.test(next)) {
  console.error("Usage: node scripts/set-domain.mjs https://your-domain.com");
  process.exit(1);
}

let total = 0;
for (const file of FILES) {
  const before = readFileSync(file, "utf8");
  const after = before.replaceAll(CURRENT, next);
  const hits = before.split(CURRENT).length - 1;
  if (hits) writeFileSync(file, after);
  total += hits;
  console.log(`${hits ? "updated" : "  no-op"}  ${file}  (${hits})`);
}

if (total) {
  console.log(`\nReplaced ${total} occurrence(s). Now update CURRENT in this script to:\n  ${next}`);
} else {
  console.log(`\nNothing matched "${CURRENT}" — the domain may already have been changed.`);
}
