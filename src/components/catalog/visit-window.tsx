import { useEffect, useState } from "react";
import { isVisit, visitResource, visitWho, type Visit } from "@/catalog/visit-log";

function visitWhen(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function VisitWindow() {
  const [visits, setVisits] = useState<Visit[] | null>(null);
  const [more, setMore] = useState(false);

  async function load() {
    try {
      const response = await fetch("/api/visits");
      const body: unknown = await response.json();
      const list = body && typeof body === "object" && Array.isArray((body as { visits?: unknown }).visits)
        ? (body as { visits: unknown[] }).visits.filter(isVisit)
        : [];
      setVisits(list);
    } catch {
      setVisits([]);
    }
  }

  useEffect(() => {
    void load();
    const timer = window.setInterval(() => void load(), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const rows = visits ?? [];
  const shown = more ? rows.slice(0, 12) : rows.slice(0, 3);
  return (
    <section className="visit-window" aria-label="Журнал обращений">
      <div className="visit-line">
        <span className="text-fg">Журнал обращений</span>
        <button type="button" className="term-btn visit-refresh" onClick={() => void load()}>
          Обновить
        </button>
      </div>
      {visits === null ? null : rows.length === 0 ? (
        <p className="visit-line text-muted">Пока пусто. Имя приходит в заголовке X-DataStock-Actor.</p>
      ) : (
        <ul>
          {shown.map((visit, index) => (
            <li key={`${visit.at}-${visit.kind}-${visit.catalogNumber ?? ""}-${index}`} className="visit-line">
              <span className="shrink-0 font-mono text-muted">{visitWhen(visit.at)}</span>
              <span className="min-w-0 truncate text-fg">{visitWho(visit)}</span>
              <span className="min-w-0 truncate text-terra">{visitResource(visit)}</span>
              <span className="min-w-0 truncate text-muted">{visit.took}</span>
            </li>
          ))}
        </ul>
      )}
      {rows.length > 3 ? (
        <button type="button" className="term-btn visit-refresh" onClick={() => setMore((open) => !open)}>
          {more ? "Свернуть" : `Ещё ${rows.length - 3}`}
        </button>
      ) : null}
    </section>
  );
}
