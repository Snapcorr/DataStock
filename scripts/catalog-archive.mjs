import { createHash } from "node:crypto";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

export const TEXT_EXT = new Set([
  ".md",
  ".json",
  ".jsonl",
  ".txt",
  ".yaml",
  ".yml",
  ".csv",
  ".html",
  ".css",
  ".js",
  ".url",
  ".sha256",
  ".ps1",
  ".bat",
]);

const CYRILLIC = {
  А: "A",
  В: "B",
  Е: "E",
  К: "K",
  М: "M",
  Н: "H",
  О: "O",
  Р: "P",
  С: "C",
  Т: "T",
  Х: "X",
  У: "Y",
};

export function normalizeCatalog(input) {
  let out = "";
  for (const ch of String(input).toUpperCase()) {
    if (CYRILLIC[ch]) out += CYRILLIC[ch];
    else if (/[A-Z0-9]/.test(ch)) out += ch;
  }
  return out;
}

export function sha256(buffer) {
  return createHash("sha256").update(buffer).digest("hex");
}

export function hrefFor(id, rel) {
  return `/catalog/${id}/${rel}`;
}

export function choosePack(stem, files, occupied) {
  let name = stem;
  let n = 2;
  for (;;) {
    const conflict = files.some((file) => {
      const dest = `packages/${name}/${file.rel}`;
      const current = occupied.get(dest);
      return current !== undefined && current !== file.sha256;
    });
    if (!conflict) return name;
    name = `${stem}-${n}`;
    n += 1;
  }
}

/** Decide which bytes to write and which archive rows to add. Never overwrites a different file. */
export function planPlacement({ stem, files, occupied, archivePaths, knownHashes = new Set() }) {
  const novel = files.filter((file) => !knownHashes.has(file.sha256));
  const pack = choosePack(stem, novel, occupied);
  const writes = [];
  const records = [];
  for (const file of novel) {
    const rel = `packages/${pack}/${file.rel}`;
    const current = occupied.get(rel);
    if (current === undefined) writes.push({ rel, source: file });
    if (!archivePaths.has(rel)) records.push(rel);
  }
  return { pack, writes, records };
}

export function textStatusFor(ext, text) {
  if (ext === ".pdf" || ext === ".docx") {
    return text && String(text).trim() ? "text" : "no-text-layer";
  }
  if (TEXT_EXT.has(ext)) {
    if (!text || !String(text).trim()) return "empty-text";
    return "text";
  }
  return "binary";
}

export function buildRecord({ rel, sha256: sum, bytes, href, textStatus, text }) {
  const record = { path: rel, sha256: sum, bytes, href, textStatus };
  if (textStatus === "text") record.text = text;
  return record;
}

export function quantityKey(part) {
  return JSON.stringify({ quantity: part.quantity ?? null, quantityNote: part.quantityNote ?? "" });
}

export function readSlotFiles(slotDir) {
  const files = new Map();
  if (!statOrNull(slotDir)) return files;
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const abs = path.join(dir, name);
      const info = statSync(abs);
      if (info.isDirectory()) {
        walk(abs);
        continue;
      }
      const rel = path.relative(slotDir, abs).split(path.sep).join("/");
      const data = readFileSync(abs);
      const ext = path.posix.extname(rel).toLowerCase();
      const file = { rel, sha256: sha256(data), bytes: data.length, ext };
      if (TEXT_EXT.has(ext)) file.text = data.toString("utf8");
      files.set(rel, file);
    }
  };
  walk(slotDir);
  return files;
}

function statOrNull(target) {
  try {
    return statSync(target);
  } catch {
    return null;
  }
}

export function publicRelFromHref(id, href) {
  const prefix = `/catalog/${id}/`;
  if (typeof href !== "string" || !href.startsWith(prefix)) return null;
  return href.slice(prefix.length);
}

/**
 * @returns {string[]} errors. Empty means the catalog may be published.
 */
export function checkCatalog({ parts, quantities, slots }) {
  const errors = [];
  const ids = new Set();
  const quantityIds = new Set(Object.keys(quantities));
  if (quantityIds.size !== parts.length) {
    errors.push(`quantity lock has ${quantityIds.size} ids, catalog has ${parts.length}`);
  }
  for (const part of parts) {
    if (ids.has(part.id)) errors.push(`duplicate id ${part.id}`);
    ids.add(part.id);
    if (normalizeCatalog(part.catalogNumber) !== part.id) {
      errors.push(`${part.id} does not match its catalog number`);
    }
    const locked = quantities[part.id];
    if (!locked) errors.push(`${part.id} is missing from the quantity lock`);
    else if (quantityKey(part) !== quantityKey(locked)) {
      errors.push(`${part.id} quantity changed`);
    }
    const disk = slots.get(part.id) ?? new Map();
    const archive = part.payload?.archive ?? [];
    const seen = new Set();
    for (const item of archive) {
      const rel = publicRelFromHref(part.id, item.href);
      if (!rel) {
        errors.push(`${part.id} href is not inside the slot: ${item.href}`);
        continue;
      }
      if (seen.has(rel)) errors.push(`${part.id} lists ${rel} twice`);
      seen.add(rel);
      const file = disk.get(rel);
      if (!file) {
        errors.push(`${part.id} lists ${rel} but the file is not on disk`);
        continue;
      }
      if (item.sha256 !== file.sha256) errors.push(`${part.id} sha256 mismatch ${rel}`);
      if (item.bytes !== file.bytes) errors.push(`${part.id} size mismatch ${rel}`);
      if (!["text", "binary", "no-text-layer"].includes(item.textStatus)) {
        errors.push(`${part.id} ${rel} has no text status`);
      }
      if (item.textStatus === "text") {
        if (typeof item.text !== "string" || !item.text.trim()) {
          errors.push(`${part.id} ${rel} is marked text but empty`);
        } else if (TEXT_EXT.has(file.ext) && item.text !== file.text) {
          errors.push(`${part.id} ${rel} text is not the file`);
        }
      }
      if (item.textStatus === "no-text-layer" && file.ext !== ".pdf" && file.ext !== ".docx") {
        errors.push(`${part.id} ${rel} cannot be marked without a text layer`);
      }
      if (item.textStatus === "binary" && (TEXT_EXT.has(file.ext) || file.ext === ".pdf" || file.ext === ".docx")) {
        errors.push(`${part.id} ${rel} is a document marked binary`);
      }
      if ((TEXT_EXT.has(file.ext) || file.ext === ".pdf" || file.ext === ".docx") && item.textStatus === "binary") {
        errors.push(`${part.id} ${rel} was not indexed`);
      }
    }
    for (const rel of disk.keys()) {
      if (!seen.has(rel)) errors.push(`${part.id} file is not in the index: ${rel}`);
    }
  }
  for (const id of slots.keys()) {
    if (!ids.has(id)) errors.push(`disk slot ${id} is not in the catalog`);
  }
  return errors;
}
