import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import {
  TEXT_EXT,
  buildRecord,
  hrefFor,
  publicRelFromHref,
  readSlotFiles,
  textStatusFor,
} from "./catalog-archive.mjs";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const partsPath = path.join(repo, "src/catalog/parts.json");
const quantitiesPath = path.join(repo, "src/catalog/quantities.json");
const catalogDir = path.join(repo, "public/catalog");
const parts = JSON.parse(readFileSync(partsPath, "utf8"));
const slots = new Map();
for (const name of readdirSync(catalogDir)) slots.set(name, readSlotFiles(path.join(catalogDir, name)));

const pending = [];
for (const part of parts) {
  const disk = slots.get(part.id) ?? new Map();
  const archive = part.payload?.archive ?? [];
  for (const item of archive) {
    const rel = publicRelFromHref(part.id, item.href);
    const file = rel ? disk.get(rel) : undefined;
    if (!file) continue;
    if ((file.ext === ".pdf" || file.ext === ".docx") && !(item.text && String(item.text).trim())) {
      pending.push(path.join(catalogDir, part.id, rel));
    }
  }
  for (const file of disk.values()) {
    const href = hrefFor(part.id, file.rel);
    const listed = archive.some((item) => item.href === href);
    if (!listed && (file.ext === ".pdf" || file.ext === ".docx")) {
      pending.push(path.join(catalogDir, part.id, file.rel));
    }
  }
}

const extracted = extractDocuments(pending);
let added = 0;
let completed = 0;
let textAligned = 0;

for (const part of parts) {
  const disk = slots.get(part.id) ?? new Map();
  if (!disk.size) continue;
  part.payload = part.payload ?? {};
  const archive = (part.payload.archive ??= []);
  const byHref = new Map(archive.map((item) => [item.href, item]));
  for (const file of disk.values()) {
    const href = hrefFor(part.id, file.rel);
    const abs = path.join(catalogDir, part.id, file.rel);
    let text = file.text;
    if (file.ext === ".pdf" || file.ext === ".docx") text = extracted[abs] ?? byHref.get(href)?.text ?? "";
    const textStatus = textStatusFor(file.ext, text);
    if (textStatus === "empty-text") {
      throw new Error(`${part.id} ${file.rel} is an empty text file`);
    }
    const existing = byHref.get(href);
    if (!existing) {
      const record = buildRecord({
        rel: file.rel,
        sha256: file.sha256,
        bytes: file.bytes,
        href,
        textStatus,
        text,
      });
      archive.push(record);
      byHref.set(href, record);
      added += 1;
      continue;
    }
    const before = JSON.stringify(existing);
    existing.path = existing.path || file.rel;
    existing.sha256 = file.sha256;
    existing.bytes = file.bytes;
    existing.href = href;
    existing.textStatus = textStatus;
    if (textStatus === "text") {
      if (TEXT_EXT.has(file.ext) && existing.text !== file.text) textAligned += 1;
      existing.text = TEXT_EXT.has(file.ext) ? file.text : text;
    } else {
      delete existing.text;
    }
    delete existing.label;
    delete existing.role;
    if (JSON.stringify(existing) !== before) completed += 1;
  }
}

writeFileSync(partsPath, `${JSON.stringify(parts, null, 2)}\n`);
if (!existsSync(quantitiesPath)) {
  const quantities = {};
  for (const part of parts) {
    quantities[part.id] = { quantity: part.quantity ?? null, quantityNote: part.quantityNote ?? "" };
  }
  writeFileSync(quantitiesPath, `${JSON.stringify(quantities, null, 2)}\n`);
}
console.log(`repair added ${added}, updated ${completed}, text aligned ${textAligned}`);

function extractDocuments(absPaths) {
  if (!absPaths.length) return {};
  const script = `
import json, sys, zipfile
import xml.etree.ElementTree as ET
from pathlib import Path
from pypdf import PdfReader
W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
out = {}
for raw in json.load(sys.stdin):
    path = Path(raw)
    try:
        if path.suffix.lower() == ".pdf":
            reader = PdfReader(str(path))
            pages = reader.pages if len(reader.pages) <= 40 else reader.pages[:1]
            out[raw] = "\\n".join((page.extract_text() or "") for page in pages)
        elif path.suffix.lower() == ".docx":
            with zipfile.ZipFile(path) as package:
                root = ET.fromstring(package.read("word/document.xml"))
            lines = []
            for para in root.iter(W + "p"):
                line = "".join((node.text or "") for node in para.iter(W + "t")).strip()
                if line:
                    lines.append(line)
            out[raw] = "\\n".join(lines)
    except Exception:
        out[raw] = ""
print(json.dumps(out))
`;
  const result = spawnSync("python3", ["-c", script], {
    input: JSON.stringify(absPaths),
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
  if (result.status !== 0) {
    throw new Error(result.stderr || "document extract failed");
  }
  return JSON.parse(result.stdout);
}
