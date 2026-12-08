import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Download, Search } from "lucide-react";
import {
  arrangeParts,
  catalogEdition,
  catalogFacts,
  groupParts,
  parts,
  searchParts,
  shelfKeys,
  stampDate,
} from "@/catalog";
import type { CatalogSearch, SortKey, StatusFilter } from "@/catalog";
import type { PartRecord } from "@/catalog/types";
import {
  actionLabel,
  formatWhen,
  logSummary,
  noteOncePerKey,
  pushLog,
  readLog,
  type DeskEvent,
} from "@/catalog/desk-log";
import { VisitWindow } from "./visit-window";
import { PartView } from "./part-view";

const facts = catalogFacts(parts);

export function CatalogDesk({
  search,
  selected,
}: {
  search: CatalogSearch;
  selected: PartRecord | undefined;
}) {
  const navigate = useNavigate();
  const [log, setLog] = useState<DeskEvent[]>([]);
  const [bar, setBar] = useState<"show" | "sort" | null>(null);

  useEffect(() => {
    setLog(noteOncePerKey("opis", { action: "open-opis" }));
  }, []);

  useEffect(() => {
    if (!selected) return;
    setLog(noteOncePerKey(`card:${selected.id}`, { action: "open-card", catalogNumber: selected.catalogNumber }));
  }, [selected]);

  const matched = searchParts(search.q).filter((part) =>
    search.f === "all" ? true : part.status === search.f,
  );
  const shelves = shelfKeys(matched);
  const visible = search.k ? matched.filter((part) => part.id.startsWith(search.k)) : matched;
  const ordered = arrangeParts(visible, search.s);
  const groups = groupParts(ordered, search.s);
  const flatNumberShelf = search.s === "number" && Boolean(search.k);
  const summary = logSummary(log);

  function go(next: Partial<CatalogSearch>) {
    void navigate({
      to: "/",
      search: { ...search, ...next },
      replace: true,
    });
  }

  function exportOpis() {
    downloadJson(parts, `datastock-opis-${catalogEdition.version}.json`);
    setLog(pushLog({ action: "export" }));
    void fetch("/api/visits", { method: "POST" });
  }

  function onCopied(part: PartRecord) {
    setLog(pushLog({ action: "copy", catalogNumber: part.catalogNumber }));
  }

  function onExportedCard(part: PartRecord) {
    downloadJson(part, `datastock-${part.id}.json`);
    setLog(pushLog({ action: "export-card", catalogNumber: part.catalogNumber }));
  }

  const showLabel = search.f === "dossier" ? "С досье" : search.f === "skeleton" ? "Только каркас" : "Все";
  const sortLabel = search.s === "title" ? "По названию" : search.s === "fresh" ? "Сначала досье" : "По номеру";

  return (
    <div className="desk-ground min-h-screen text-fg lg:flex lg:h-screen lg:flex-col lg:overflow-hidden">
      <span className="pointer-events-none fixed top-2 right-2 z-30 size-4 border-t-2 border-r-2 border-ok" aria-hidden="true" />
      <span className="pointer-events-none fixed bottom-2 left-2 z-30 size-4 border-b-2 border-l-2 border-terra" aria-hidden="true" />
      <header className="min-w-0 shrink-0 border-b border-line bg-surface">
        <VisitWindow />
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-xs tracking-widest text-ok uppercase">PairParts</p>
              <h1 className="text-2xl font-semibold text-fg">DataStock</h1>
            </div>
            <p className="font-mono text-sm text-ok">редакция {catalogEdition.version}</p>
          </div>

          <dl className="head-facts">
            <Fact label="Опись заведена" value={stampDate(facts.openedAt)} />
            <Fact label="Последняя правка" value={stampDate(facts.lastChange)} />
            <Fact
              label="Последнее досье"
              value={facts.lastDossierNumber ? facts.lastDossierNumber : "ещё нет"}
              hint={facts.lastDossierAt ? stampDate(facts.lastDossierAt) : undefined}
            />
            <Fact label="Покрытие" value={`${facts.dossiers} из ${facts.total}`} hint={`${facts.titled} с названием`} />
          </dl>

          <form className="flex flex-col gap-3" onSubmit={(event) => event.preventDefault()}>
            <label className="flex items-center gap-3">
              <span className="shrink-0 text-sm text-fg">Найти лот</span>
              <span className="relative block min-w-0 flex-1">
                <span className="sr-only">Поиск по номеру, названию или описанию</span>
                <Search className="pointer-events-none absolute top-3 left-3 size-4 text-terra" aria-hidden="true" />
                <input
                  value={search.q}
                  onChange={(event) => go({ q: event.target.value })}
                  placeholder="Номер, название или слова из карточки"
                  className="term-field min-h-11 w-full border border-line bg-bg py-2 pr-4 pl-10 font-mono text-sm text-fg outline-none placeholder:text-muted"
                />
              </span>
            </label>
            <div className="head-actions">
              <button
                type="button"
                aria-expanded={bar === "show"}
                onClick={() => setBar((current) => (current === "show" ? null : "show"))}
                className={bar === "show" ? "term-btn head-cmd is-open" : "term-btn head-cmd"}
              >
                <span className="head-cmd-k">Отобразить</span>
                <span>{showLabel}</span>
              </button>
              <button
                type="button"
                aria-expanded={bar === "sort"}
                onClick={() => setBar((current) => (current === "sort" ? null : "sort"))}
                className={bar === "sort" ? "term-btn head-cmd is-open" : "term-btn head-cmd"}
              >
                <span className="head-cmd-k">Сортировать</span>
                <span>{sortLabel}</span>
              </button>
              <button type="button" onClick={exportOpis} className="term-btn head-cmd">
                <span className="head-cmd-k">Выгрузить</span>
                <span className="inline-flex items-center gap-2">
                  <Download className="size-4 text-ok" aria-hidden="true" />
                  опись
                </span>
              </button>
            </div>
            {bar === "show" ? (
              <div className="head-choice" role="group" aria-label="Отобразить">
                <FilterChip search={search} value="all" label="Все" />
                <FilterChip search={search} value="dossier" label="С досье" />
                <FilterChip search={search} value="skeleton" label="Только каркас" />
              </div>
            ) : null}
            {bar === "sort" ? (
              <div className="head-choice" role="group" aria-label="Сортировать">
                <SortChip search={search} value="number" label="По номеру" />
                <SortChip search={search} value="title" label="По названию" />
                <SortChip search={search} value="fresh" label="Сначала досье" />
              </div>
            ) : null}
          </form>
        </div>
        <div className="flex max-w-full gap-1 overflow-x-auto border-t border-line px-4 py-2">
          <ShelfButton active={search.k === ""} count={matched.length} label="Все" onClick={() => go({ k: "" })} />
          {shelves.map((shelf) => (
            <ShelfButton
              key={shelf.key}
              active={search.k === shelf.key}
              count={shelf.count}
              label={shelf.key}
              onClick={() => go({ k: shelf.key })}
            />
          ))}
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-6xl lg:min-h-0 lg:flex-1 lg:grid-cols-[22rem_1fr]">
        <div className="border-line lg:overflow-y-auto lg:border-r">
          <details className="border-b border-line bg-bg px-4 py-3">
            <summary className="min-h-11 text-sm text-fg">
              Журнал этого браузера
              <span className="mt-1 block text-xs text-muted">
                открытий описи {summary.opens} · карточек {summary.cards} · копий {summary.copies} · выгрузок{" "}
                {summary.exports}
                {summary.lastExport ? ` · последняя ${formatWhen(summary.lastExport)}` : " · выгрузки ещё не было"}
              </span>
            </summary>
            {log.length === 0 ? (
              <p className="pt-3 text-sm text-muted">Пока пусто. Открытие описи запишется на этом компьютере.</p>
            ) : (
              <ul className="flex flex-col gap-2 pt-3">
                {log.slice(0, 8).map((event) => (
                  <li key={`${event.at}-${event.action}-${event.catalogNumber ?? ""}`} className="text-sm">
                    <span className="font-mono text-xs text-muted">{formatWhen(event.at)}</span>
                    <span className="mt-0.5 block text-fg">{actionLabel(event)}</span>
                  </li>
                ))}
              </ul>
            )}
            <p className="pt-3 text-xs text-pretty text-muted">
              Это не статистика всех ассистентов. Входа нет, поэтому чужие открытия сюда не попадают и не выдумываются.
              Журнал хранится только в этом браузере.
            </p>
          </details>

          {ordered.length === 0 ? (
            <p className="px-4 py-10 text-sm text-muted">В этом лоте ничего нет.</p>
          ) : (
            <ul>
              {(flatNumberShelf ? [{ key: search.k, label: "", items: ordered }] : groups).map((group) => (
                <li key={group.key}>
                  {group.label ? (
                    <h2 className="sticky top-0 border-b border-line bg-raised px-4 py-2 font-mono text-xs tracking-wide text-ok uppercase">
                      {group.label}
                      <span className="ml-2 text-muted">{group.items.length}</span>
                    </h2>
                  ) : null}
                  <ul>
                    {group.items.map((part) => {
                      const active = selected?.id === part.id;
                      return (
                        <li key={part.id} className="border-b border-line">
                          <Link
                            to="/"
                            search={{ ...search, id: part.id }}
                            className={
                              part.status === "dossier"
                                ? active
                                  ? "lot-row is-on flex min-h-14 flex-col gap-1 px-4 py-3"
                                  : "lot-row flex min-h-14 flex-col gap-1 px-4 py-3"
                                : active
                                  ? "lot-row is-wait is-on flex min-h-14 flex-col gap-1 px-4 py-3"
                                  : "lot-row is-wait flex min-h-14 flex-col gap-1 px-4 py-3"
                            }
                          >
                            <span className="flex items-center justify-between gap-3">
                              <span className="flex min-w-0 items-center gap-2">
                                <StatusDot status={part.status} />
                                <span className={part.status === "dossier" ? "truncate font-mono text-sm text-terra" : "truncate font-mono text-sm text-wait"}>{part.catalogNumber}</span>
                              </span>
                              <span className="shrink-0 text-xs text-muted">{part.quantityNote}</span>
                            </span>
                            <span className={part.title ? "truncate text-sm text-fg" : "truncate text-sm text-muted"}>
                              {part.title || "Слот пустой — ждёт досье"}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ul>
          )}
        </div>

        <section className={selected ? "px-4 py-6 lg:overflow-y-auto lg:px-8" : "hidden px-4 py-6 lg:block lg:overflow-y-auto lg:px-8"}>
          {selected ? (
            <PartView part={selected} onCopied={() => onCopied(selected)} onExported={() => onExportedCard(selected)} />
          ) : (
            <div className="sheet corner-plate px-6 py-8">
              <p className="sheet-title">Карточка</p>
              <p className="mt-4 max-w-md text-base leading-7 text-fg">Выберите номер слева. Откроется лот: название, количество, фото и файлы.</p>
              <p className="mt-3 text-sm text-muted">Зелёная метка — досье уже лежит. Жёлтый номер — слот есть, досье ещё нет.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function Fact({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="corner-plate border border-line bg-bg px-3 py-2">
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-1 font-mono text-sm text-fg">{value}</dd>
      {hint ? <p className="mt-1 text-xs text-muted">{hint}</p> : null}
    </div>
  );
}

function FilterChip({
  search,
  value,
  label,
}: {
  search: CatalogSearch;
  value: StatusFilter;
  label: string;
}) {
  const on = search.f === value;
  return (
    <Link
      to="/"
      search={{ ...search, f: value, id: search.id }}
      className={on ? "term-btn head-tab is-on" : "term-btn head-tab"}
    >
      {label}
    </Link>
  );
}

function SortChip({
  search,
  value,
  label,
}: {
  search: CatalogSearch;
  value: SortKey;
  label: string;
}) {
  const on = search.s === value;
  return (
    <Link
      to="/"
      search={{ ...search, s: value }}
      className={on ? "term-btn head-tab is-on" : "term-btn head-tab"}
    >
      {label}
    </Link>
  );
}

function ShelfButton({
  active,
  label,
  count,
  onClick,
}: {
  active: boolean;
  label: string;
  count: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={
        active ? "term-btn is-on shrink-0 font-mono text-sm" : "term-btn shrink-0 font-mono text-sm"
      }
    >
      {label}
      <span className={active ? "text-ink/70" : "text-muted"}>{count}</span>
    </button>
  );
}

function StatusDot({ status }: { status: PartRecord["status"] }) {
  const loaded = status === "dossier";
  return (
    <span
      className={loaded ? "size-2 shrink-0 bg-ok" : "size-2 shrink-0 bg-wait"}
      title={loaded ? "досье уже лежит" : "номер есть, досье ещё нет"}
      aria-hidden="true"
    />
  );
}

function downloadJson(payload: unknown, filename: string) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
