import { copyFileSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import {
  TEXT_EXT,
  buildRecord,
  hrefFor,
  planPlacement,
  publicRelFromHref,
  readSlotFiles,
  sha256,
  textStatusFor,
} from "./catalog-archive.mjs";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function main() {
const args = new Map();
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i += 1) {
  if (argv[i].startsWith("--")) args.set(argv[i].slice(2), argv[i + 1]);
}
const zipPath = args.get("zip");
const slotId = args.get("id");
if (!zipPath || !slotId) {
  console.error("usage: node scripts/catalog-place.mjs --zip <file.zip> --id <slot id>");
  process.exit(1);
}

const partsPath = path.join(repo, "src/catalog/parts.json");
const parts = JSON.parse(readFileSync(partsPath, "utf8"));
const part = parts.find((item) => item.id === slotId);
if (!part) {
  console.error(`slot ${slotId} is not in the catalog`);
  process.exit(1);
}
const quantityBefore = `${part.quantity ?? ""}\n${part.quantityNote ?? ""}`;
const extractedDir = mkdtempSync(path.join(tmpdir(), "catalog-place-"));
const unzip = spawnSync("python3", ["-c", UNZIP, zipPath, extractedDir], { encoding: "utf8" });
if (unzip.status !== 0) {
  rmSync(extractedDir, { recursive: true, force: true });
  console.error(unzip.stderr || "unzip failed");
  process.exit(1);
}

try {
  const incoming = stripDuplicateRoot(walk(extractedDir), path.basename(zipPath, path.extname(zipPath)));
  const slotDir = path.join(repo, "public/catalog", slotId);
  const disk = readSlotFiles(slotDir);
  const occupied = new Map([...disk.entries()].map(([rel, file]) => [rel, file.sha256]));
  const archivePaths = new Set(
    (part.payload?.archive ?? []).map((item) => publicRelFromHref(slotId, item.href)).filter(Boolean),
  );
  const plan = planPlacement({
    stem: path.basename(zipPath, path.extname(zipPath)),
    files: incoming,
    occupied,
    archivePaths,
    knownHashes: new Set([...disk.values()].map((file) => file.sha256)),
  });
  const needed = incoming.filter((file) => plan.records.includes(`packages/${plan.pack}/${file.rel}`));
  if (!needed.length) {
    console.log(`place ${slotId}: nothing new`);
  } else {
  const extractedText = extractDocuments(needed.filter((file) => file.ext === ".pdf" || file.ext === ".docx").map((file) => file.abs));
  part.payload = part.payload ?? {};
  const rows = (part.payload.archive ??= []);
  let written = 0;
  for (const file of needed) {
    const rel = `packages/${plan.pack}/${file.rel}`;
    if (plan.writes.some((item) => item.rel === rel)) {
      const target = path.join(slotDir, rel);
      mkdirSync(path.dirname(target), { recursive: true });
      copyFileSync(file.abs, target);
      written += 1;
    }
    const data = readFileSync(file.abs);
    const text = TEXT_EXT.has(file.ext) ? data.toString("utf8") : extractedText[file.abs] || "";
    const textStatus = textStatusFor(file.ext, text);
    if (textStatus === "empty-text") throw new Error(`${rel} is an empty text file`);
    rows.push(buildRecord({ rel, sha256: sha256(data), bytes: data.length, href: hrefFor(slotId, rel), textStatus, text }));
  }
  if (`${part.quantity ?? ""}\n${part.quantityNote ?? ""}` !== quantityBefore) {
    throw new Error("place changed the quantity");
  }
  writeFileSync(partsPath, `${JSON.stringify(parts, null, 2)}\n`);
  console.log(`place ${slotId}: wrote ${written}, indexed ${needed.length}, pack ${plan.pack}`);
  }
} finally {
  rmSync(extractedDir, { recursive: true, force: true });
}
}

function stripDuplicateRoot(files, stem) {
  const tops = new Set(files.map((file) => file.rel.split("/")[0]));
  if (tops.size !== 1 || !tops.has(stem)) return files;
  return files
    .filter((file) => file.rel.startsWith(`${stem}/`))
    .map((file) => ({ ...file, rel: file.rel.slice(stem.length + 1) }))
    .filter((file) => file.rel);
}

function walk(dir, prefix = "") {
  const out = [];
  for (const name of readdirSync(dir)) {
    const abs = path.join(dir, name);
    const rel = prefix ? `${prefix}/${name}` : name;
    if (statSync(abs).isDirectory()) out.push(...walk(abs, rel));
    else out.push({ rel, abs, sha256: sha256(readFileSync(abs)), ext: path.posix.extname(rel).toLowerCase() });
  }
  return out;
}

function extractDocuments(absPaths) {
  if (!absPaths.length) return {};
  const result = spawnSync("python3", ["-c", EXTRACT], {
    input: JSON.stringify(absPaths),
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
  if (result.status !== 0) throw new Error(result.stderr || "document extract failed");
  return JSON.parse(result.stdout);
}

const UNZIP = `
import sys, zipfile
from pathlib import Path
dest = Path(sys.argv[2])
with zipfile.ZipFile(sys.argv[1]) as package:
    for info in package.infolist():
        if info.is_dir():
            continue
        name = info.filename
        if not (info.flag_bits & 0x800):
            try:
                name = name.encode("cp437").decode("utf-8")
            except Exception:
                pass
        if name.startswith("/") or ".." in Path(name).parts:
            raise SystemExit("unsafe path " + name)
        target = dest / name
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(package.read(info))
`;

const EXTRACT = `
import json, sys, zipfile
import xml.etree.ElementTree as ET
from pypdf import PdfReader
W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
out = {}
for raw in json.load(sys.stdin):
    if raw.lower().endswith(".pdf"):
        reader = PdfReader(raw)
        pages = reader.pages if len(reader.pages) <= 40 else reader.pages[:1]
        out[raw] = "\\n".join((page.extract_text() or "") for page in pages)
    elif raw.lower().endswith(".docx"):
        with zipfile.ZipFile(raw) as package:
            root = ET.fromstring(package.read("word/document.xml"))
        lines = []
        for para in root.iter(W + "p"):
            line = "".join((node.text or "") for node in para.iter(W + "t")).strip()
            if line:
                lines.append(line)
        out[raw] = "\\n".join(lines)
print(json.dumps(out))
`;

main();
