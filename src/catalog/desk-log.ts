export type DeskAction = "open-opis" | "open-card" | "copy" | "export" | "export-card";

export type DeskEvent = {
  at: string;
  action: DeskAction;
  catalogNumber?: string;
};

const KEY = "datastock-desk-log-v1";
const LIMIT = 30;

let lastKey = "";

function isEvent(value: unknown): value is DeskEvent {
  if (!value || typeof value !== "object") return false;
  const event = value as DeskEvent;
  return typeof event.at === "string" && typeof event.action === "string";
}

export function readLog(): DeskEvent[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isEvent).slice(0, LIMIT);
  } catch {
    return [];
  }
}

export function pushLog(event: Omit<DeskEvent, "at">): DeskEvent[] {
  const next = [{ ...event, at: new Date().toISOString() }, ...readLog()].slice(0, LIMIT);
  window.localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

/** Skips a repeat of the same key so a remounted screen does not invent a second visit. */
export function noteOncePerKey(key: string, event: Omit<DeskEvent, "at">): DeskEvent[] {
  if (lastKey === key) return readLog();
  lastKey = key;
  return pushLog(event);
}

export function logSummary(log: DeskEvent[]) {
  let opens = 0;
  let cards = 0;
  let copies = 0;
  let exports = 0;
  let lastExport = "";
  for (const event of log) {
    if (event.action === "open-opis") opens += 1;
    else if (event.action === "open-card") cards += 1;
    else if (event.action === "copy") copies += 1;
    else if (event.action === "export" || event.action === "export-card") {
      exports += 1;
      if (!lastExport) lastExport = event.at;
    }
  }
  return { opens, cards, copies, exports, lastExport };
}

export function formatWhen(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function actionLabel(event: DeskEvent): string {
  if (event.action === "open-opis") return "Открыл опись";
  if (event.action === "open-card") return `Открыл карточку ${event.catalogNumber ?? ""}`.trim();
  if (event.action === "copy") return `Скопировал номер ${event.catalogNumber ?? ""}`.trim();
  if (event.action === "export-card") return `Выгрузил карточку ${event.catalogNumber ?? ""}`.trim();
  return "Выгрузил всю опись";
}
