import { useState } from "react";
import { Check, Copy, Download, ExternalLink, ImageOff } from "lucide-react";
import type { PartRecord } from "@/catalog/types";

function archiveFiles(payload: unknown): { path: string; href: string }[] {
  if (!payload || typeof payload !== "object") return [];
  const archive = (payload as { archive?: unknown }).archive;
  if (!Array.isArray(archive)) return [];
  const files: { path: string; href: string }[] = [];
  for (const item of archive) {
    if (!item || typeof item !== "object") continue;
    const path = (item as { path?: unknown }).path;
    const href = (item as { href?: unknown }).href;
    if (typeof path === "string" && typeof href === "string") files.push({ path, href });
  }
  return files;
}

function PhotoFrame({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="flex aspect-video items-center justify-center gap-2 rounded-card border border-line bg-raised px-4 text-center text-sm text-muted">
        <ImageOff className="size-4 shrink-0" aria-hidden="true" />
        Источник фото не отдал файл
      </div>
    );
  }
  return (
    <a href={src} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-card border border-line bg-raised">
      <img
        src={src}
        alt={alt}
        className="aspect-video w-full object-cover"
        onError={() => setFailed(true)}
      />
    </a>
  );
}

export function PartView({
  part,
  onCopied,
  onExported,
}: {
  part: PartRecord;
  onCopied: () => void;
  onExported: () => void;
}) {
  const files = archiveFiles(part.payload);
  const [copied, setCopied] = useState(false);

  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(part.catalogNumber);
      setCopied(true);
      onCopied();
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <article className="sheet corner-plate flex flex-col gap-8 px-5 py-6 sm:px-7">
      <header className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={
              part.status === "dossier"
                ? "term-mark text-xs font-medium text-ok"
                : "term-mark text-xs font-medium text-wait"
            }
          >
            {part.status === "dossier" ? "Досье загружено" : "Номер есть, досье ещё нет"}
          </span>
          <span className="font-mono text-xs text-muted">правка {part.updatedAt}</span>
        </div>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs tracking-widest text-ok uppercase">Лот</p>
            <h1 className={part.status === "dossier" ? "font-mono text-3xl font-medium tracking-tight text-balance text-terra" : "font-mono text-3xl font-medium tracking-tight text-balance text-wait"}>
              {part.catalogNumber}
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={copyNumber} className="term-btn">
              {copied ? <Check className="size-4 text-ok" /> : <Copy className="size-4 text-terra" />}
              {copied ? "Скопирован" : "Копировать номер"}
            </button>
            <button type="button" onClick={onExported} className="term-btn">
              <Download className="size-4 text-terra" aria-hidden="true" />
              Скачать карточку
            </button>
          </div>
        </div>
        <p className="text-xl font-medium text-balance text-fg">
          {part.title || "Название появится из досье"}
        </p>
        <p className="border border-line bg-raised px-3 py-2 text-sm text-fg">
          Количество: <span className="font-mono text-ok">{part.quantityNote}</span>
          {part.quantity != null ? ` · ${part.quantity}` : ""}
        </p>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="sheet-title">Описание</h2>
        {part.body ? (
          <div className="flex flex-col gap-3 text-pretty text-base leading-7 text-fg">
            {part.body.split("\n").map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
        ) : (
          <p className="text-pretty text-base leading-7 text-muted">
            Текстового описания ещё нет. Содержимое приедет архивом в этот же слот.
          </p>
        )}
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="sheet-title">Фото</h2>
        {part.photos.length > 0 ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {part.photos.map((photo) => (
              <figure key={photo.src} className="flex flex-col gap-2">
                <PhotoFrame src={photo.src} alt={photo.alt} />
                <figcaption className="text-xs text-muted">
                  {photo.role === "part" ? "Фото позиции" : "Референс"} · {photo.alt}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <p className="border border-dashed border-line px-4 py-6 text-sm text-muted">
            Фото ещё не приложены.
          </p>
        )}
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="sheet-title">Ссылки</h2>
        {part.links.length > 0 ? (
          <ul className="flex flex-col gap-2">
            {part.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="term-link text-sm text-terra"
                >
                  <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted">Ссылок в карточке нет.</p>
        )}
      </section>

      {files.length > 0 ? (
        <section className="flex flex-col gap-2">
          <h2 className="sheet-title">Файлы архива</h2>
          <ul className="flex flex-col gap-2">
            {files.map((file) => (
              <li key={file.href}>
                <a
                  href={file.href}
                  target="_blank"
                  rel="noreferrer"
                  className="term-link font-mono text-sm text-terra"
                >
                  <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
                  {file.path}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
