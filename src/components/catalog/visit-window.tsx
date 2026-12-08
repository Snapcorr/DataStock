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
  const shown = more ? rows.slice(0, 20) : rows.slice(0, 4);

  return (
    <section className="visit-window" aria-label="Журнал обращений">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-medium text-fg">Журнал обращений</h2>
        <button type="button" className="term-btn visit-refresh" onClick={() => void load()}>
          Обновить
        </button>
      </div>
      {visits === null ? (
        <p className="mt-2 text-sm text-muted">Смотрю журнал…</p>
      ) : rows.length === 0 ? (
        <p className="mt-2 text-sm text-pretty text-muted">
          К API ещё никто не подключался. Имя ассистента передают заголовком X-DataStock-Actor. Открытие файла по прямой ссылке сюда не пишется.
        </p>
      ) : (
        <ul className="mt-2 flex flex-col gap-2">
          {shown.map((visit, index) => (
            <li key={`${visit.at}-${visit.kind}-${visit.catalogNumber ?? ""}-${index}`} className="text-sm">
              <span className="font-mono text-xs text-muted">{visitWhen(visit.at)}</span>
              <span className="mt-0.5 block text-fg">{visitWho(visit)}</span>
              <span className="text-terra">{visitResource(visit)}</span>
              <span className="text-muted"> · {visit.took}</span>
            </li>
          ))}
        </ul>
      )}
      {rows.length > 4 ? (
        <button type="button" className="term-btn visit-refresh mt-2" onClick={() => setMore((open) => !open)}>
          {more ? "Свернуть" : `Ещё ${rows.length - 4}`}
        </button>
      ) : null}
    </section>
  );
}
