import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { checkCatalog, readSlotFiles } from "./catalog-archive.mjs";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const parts = JSON.parse(readFileSync(path.join(repo, "src/catalog/parts.json"), "utf8"));
const quantities = JSON.parse(readFileSync(path.join(repo, "src/catalog/quantities.json"), "utf8"));
const catalogDir = path.join(repo, "public/catalog");
const slots = new Map();
for (const name of readdirSync(catalogDir)) {
  const dir = path.join(catalogDir, name);
  slots.set(name, readSlotFiles(dir));
}
const errors = checkCatalog({ parts, quantities, slots });
if (errors.length) {
  for (const error of errors) console.error(error);
  console.error(`${errors.length} catalog check error(s)`);
  process.exit(1);
}
console.log(`catalog check ok: ${parts.length} slots, ${slots.size} on disk`);
