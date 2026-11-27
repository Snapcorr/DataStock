import raw from "./parts.json";
import type { PartRecord } from "./types";
import { normalizeCatalog } from "./normalize";

export const parts = raw as PartRecord[];

const byId = new Map(parts.map((part) => [part.id, part]));

export function findPart(id: string): PartRecord | undefined {
  return byId.get(normalizeCatalog(id));
}

export function searchParts(query: string): PartRecord[] {
  const needle = normalizeCatalog(query);
  if (!needle) return parts;
  return parts.filter(
    (part) =>
      part.id.includes(needle) ||
      normalizeCatalog(part.title).includes(needle) ||
      normalizeCatalog(part.summary).includes(needle),
  );
}

export { catalogEdition } from "./edition";
export { parseCatalogSearch } from "./search";
export type { CatalogSearch, SortKey, StatusFilter } from "./search";
export { arrangeParts, catalogFacts, groupParts, shelfKeys, stampDate } from "./arrange";
