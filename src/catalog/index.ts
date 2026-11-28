import raw from "./parts.json";
import type { PartRecord } from "./types";
import { normalizeCatalog } from "./normalize";

export const parts = raw as PartRecord[];

const byId = new Map(parts.map((part) => [part.id, part]));

function foldText(input: string): string {
  return input.toLowerCase().replaceAll("ё", "е").replace(/\s+/g, " ").trim();
}

function collectValues(value: unknown, out: string[]): void {
  if (typeof value === "string") {
    out.push(value);
    return;
  }
  if (typeof value === "number") {
    out.push(String(value));
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) collectValues(item, out);
    return;
  }
  if (value && typeof value === "object") {
    for (const [key, nested] of Object.entries(value)) {
      out.push(key);
      collectValues(nested, out);
    }
  }
}

function valuesOf(part: PartRecord): string[] {
  const out: string[] = [];
  collectValues(part, out);
  return out;
}

const textOf = new Map(parts.map((part) => [part.id, foldText(valuesOf(part).join("\n"))]));
const numbersOf = new Map(parts.map((part) => [part.id, normalizeCatalog(valuesOf(part).join(" "))]));

export function findPart(id: string): PartRecord | undefined {
  return byId.get(normalizeCatalog(id));
}

export function searchParts(query: string): PartRecord[] {
  const textQuery = foldText(query);
  if (!textQuery) return parts;
  const needle = normalizeCatalog(query);
  const words = textQuery.split(" ").filter((word) => word.length >= 2);
  return parts.filter((part) => {
    const text = textOf.get(part.id) ?? "";
    const numbers = numbersOf.get(part.id) ?? "";
    if (needle.length >= 3 && numbers.includes(needle)) return true;
    if (textQuery.length >= 2 && text.includes(textQuery)) return true;
    return words.length > 1 && words.every((word) => text.includes(word));
  });
}

export { catalogEdition } from "./edition";
export { parseCatalogSearch } from "./search";
export type { CatalogSearch, SortKey, StatusFilter } from "./search";
export { arrangeParts, catalogFacts, groupParts, shelfKeys, stampDate } from "./arrange";
