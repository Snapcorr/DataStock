import raw from "./parts.json";
import type { PartRecord } from "./types";
import { normalizeCatalog } from "./normalize";

export const parts = raw as PartRecord[];

const byId = new Map(parts.map((part) => [part.id, part]));

function foldText(input: string): string {
  return input.toLowerCase().replaceAll("ё", "е").replace(/\s+/g, " ").trim();
}

function cardText(part: PartRecord): string {
  return foldText(
    [
      part.catalogNumber,
      part.title,
      part.summary,
      part.body,
      part.quantityNote,
      ...part.photos.map((photo) => photo.alt),
      ...part.links.flatMap((link) => [link.label, link.href]),
    ].join("\n"),
  );
}

function cardNumbers(part: PartRecord): string {
  return normalizeCatalog(
    [part.id, part.catalogNumber, part.title, part.summary, part.body, ...part.links.map((link) => link.label)].join(
      " ",
    ),
  );
}

const textOf = new Map(parts.map((part) => [part.id, cardText(part)]));
const numbersOf = new Map(parts.map((part) => [part.id, cardNumbers(part)]));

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
    if (text.includes(textQuery)) return true;
    return words.length > 1 && words.every((word) => text.includes(word));
  });
}

export { catalogEdition } from "./edition";
export { parseCatalogSearch } from "./search";
export type { CatalogSearch, SortKey, StatusFilter } from "./search";
export { arrangeParts, catalogFacts, groupParts, shelfKeys, stampDate } from "./arrange";
