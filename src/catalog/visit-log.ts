export type VisitKind = "catalog" | "search" | "slot" | "export";

export type Visit = {
  at: string;
  actor: string;
  client: string;
  kind: VisitKind;
  catalogNumber?: string;
  query?: string;
  took: string;
};

const KINDS = new Set<VisitKind>(["catalog", "search", "slot", "export"]);

export function isVisit(value: unknown): value is Visit {
  if (!value || typeof value !== "object") return false;
  const visit = value as Visit;
  return typeof visit.at === "string" && typeof visit.actor === "string" && typeof visit.took === "string" && KINDS.has(visit.kind);
}

export function clientLabel(userAgent: string): string {
  const ua = userAgent.trim();
  if (!ua) return "программа не назвалась";
  const token = ua.split(/[\s/]/)[0] ?? ua;
  if (/^mozilla$/i.test(token)) return "браузер";
  return token.slice(0, 48);
}

function repairHeader(value: string): string {
  if (![...value].every((char) => char.charCodeAt(0) < 256)) return value;
  try {
    const bytes = Uint8Array.from(value, (char) => char.charCodeAt(0));
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return value;
  }
}

export function actorFrom(headers: { get(name: string): string | null }): { actor: string; client: string } {
  const named = repairHeader(headers.get("x-datastock-actor") ?? "").trim().replace(/\s+/g, " ").slice(0, 80);
  return {
    actor: named || "имя не передано",
    client: clientLabel(headers.get("user-agent") ?? ""),
  };
}

export function pushVisit(list: Visit[], visit: Visit, limit = 80): Visit[] {
  return [visit, ...list.filter(isVisit)].slice(0, limit);
}

export function visitResource(visit: Visit): string {
  if (visit.kind === "catalog") return "опись";
  if (visit.kind === "search") return visit.query ? `поиск «${visit.query}»` : "поиск";
  if (visit.kind === "export") return "выгрузка описи";
  return visit.catalogNumber ? `лот ${visit.catalogNumber}` : "лот";
}

export function visitWho(visit: Visit): string {
  if (visit.actor === "имя не передано") return `${visit.actor}, ${visit.client}`;
  return `${visit.actor} · ${visit.client}`;
}
