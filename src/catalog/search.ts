export const sortKeys = ["number", "title", "fresh"] as const;

export type SortKey = (typeof sortKeys)[number];

export type StatusFilter = "all" | "dossier" | "skeleton";

export type CatalogSearch = {
  q: string;
  f: StatusFilter;
  id: string;
  s: SortKey;
  k: string;
};

export function parseCatalogSearch(search: Record<string, unknown>): CatalogSearch {
  const f = search.f;
  const s = search.s;
  const kRaw = typeof search.k === "string" ? search.k.toUpperCase() : "";
  return {
    q: typeof search.q === "string" ? search.q : "",
    f: f === "dossier" || f === "skeleton" ? f : "all",
    id: typeof search.id === "string" ? search.id : "",
    s: s === "title" || s === "fresh" ? s : "number",
    k: /^[0-9A-Z]$/.test(kRaw) ? kRaw : "",
  };
}
