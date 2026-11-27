import type { PartRecord } from "./types";
import type { SortKey } from "./search";

export type PartGroup = {
  key: string;
  label: string;
  items: PartRecord[];
};

export function stampDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) return isoDate;
  return `${day}.${month}.${year}`;
}

export function catalogFacts(list: PartRecord[]) {
  const dates = list.map((part) => part.updatedAt).filter(Boolean).sort();
  const dossiers = list.filter((part) => part.status === "dossier");
  const titled = list.filter((part) => part.title.trim().length > 0);
  const newestDossier = [...dossiers].sort((a, b) => {
    if (a.updatedAt !== b.updatedAt) return b.updatedAt.localeCompare(a.updatedAt);
    return a.id.localeCompare(b.id);
  })[0];
  return {
    total: list.length,
    dossiers: dossiers.length,
    skeletons: list.length - dossiers.length,
    titled: titled.length,
    unnamed: list.length - titled.length,
    openedAt: dates[0] ?? "",
    lastChange: dates[dates.length - 1] ?? "",
    lastDossierAt: newestDossier?.updatedAt ?? "",
    lastDossierNumber: newestDossier?.catalogNumber ?? "",
  };
}

export function arrangeParts(list: PartRecord[], sort: SortKey): PartRecord[] {
  const copy = [...list];
  if (sort === "title") {
    copy.sort((a, b) => {
      const aTitle = a.title.trim();
      const bTitle = b.title.trim();
      if (!aTitle && bTitle) return 1;
      if (aTitle && !bTitle) return -1;
      if (aTitle && bTitle) {
        const byTitle = aTitle.localeCompare(bTitle, "ru");
        if (byTitle !== 0) return byTitle;
      }
      return a.id.localeCompare(b.id);
    });
    return copy;
  }
  if (sort === "fresh") {
    copy.sort((a, b) => {
      if (a.status !== b.status) return a.status === "dossier" ? -1 : 1;
      if (a.updatedAt !== b.updatedAt) return b.updatedAt.localeCompare(a.updatedAt);
      return a.id.localeCompare(b.id);
    });
    return copy;
  }
  copy.sort((a, b) => a.id.localeCompare(b.id));
  return copy;
}

export function shelfKey(part: PartRecord): string {
  return part.id[0] ?? "·";
}

export function shelfKeys(list: PartRecord[]): { key: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const part of list) {
    const key = shelfKey(part);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort(([a], [b]) => a.localeCompare(b, "en"))
    .map(([key, count]) => ({ key, count }));
}

export function groupParts(list: PartRecord[], sort: SortKey): PartGroup[] {
  if (sort === "title") {
    const named = list.filter((part) => part.title.trim());
    const bare = list.filter((part) => !part.title.trim());
    const groups: PartGroup[] = [];
    if (named.length) groups.push({ key: "named", label: "С названием", items: named });
    if (bare.length) groups.push({ key: "bare", label: "Ещё без названия", items: bare });
    return groups;
  }
  if (sort === "fresh") {
    const ready = list.filter((part) => part.status === "dossier");
    const waiting = list.filter((part) => part.status === "skeleton");
    const groups: PartGroup[] = [];
    if (ready.length) groups.push({ key: "dossier", label: "Досье уже лежит", items: ready });
    if (waiting.length) groups.push({ key: "skeleton", label: "Ждёт архив", items: waiting });
    return groups;
  }
  const buckets = new Map<string, PartRecord[]>();
  for (const part of list) {
    const key = shelfKey(part);
    const bucket = buckets.get(key);
    if (bucket) bucket.push(part);
    else buckets.set(key, [part]);
  }
  return [...buckets.entries()]
    .sort(([a], [b]) => a.localeCompare(b, "en"))
    .map(([key, items]) => ({ key, label: `Лот ${key}`, items }));
}
