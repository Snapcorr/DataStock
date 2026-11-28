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
    <article className="flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={
              part.status === "dossier"
                ? "rounded-full bg-ok/15 px-3 py-1 text-xs font-medium text-ok"
                : "rounded-full bg-raised px-3 py-1 text-xs font-medium text-muted"
            }
          >
            {part.status === "dossier" ? "Досье загружено" : "Каркас, ждёт ZIP"}
          </span>
          <span className="font-mono text-xs text-muted">{part.updatedAt}</span>
        </div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="font-mono text-2xl font-medium tracking-tight text-balance text-terra">
            {part.catalogNumber}
          </h1>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={copyNumber}
              className="inline-flex min-h-11 items-center gap-2 rounded-card border border-line bg-raised px-3 text-sm text-fg"
            >
              {copied ? <Check className="size-4 text-ok" /> : <Copy className="size-4 text-terra" />}
              {copied ? "Скопирован" : "Номер"}
            </button>
            <button
              type="button"
              onClick={onExported}
              className="inline-flex min-h-11 items-center gap-2 rounded-card border border-line bg-raised px-3 text-sm text-fg"
            >
              <Download className="size-4 text-terra" aria-hidden="true" />
              Карточка
            </button>
          </div>
        </div>
        <p className="text-lg font-medium text-balance">
          {part.title || "Название появится из досье"}
        </p>
        <p className="text-sm text-muted">
          Количество: <span className="text-fg">{part.quantityNote}</span>
          {part.quantity != null ? ` · ${part.quantity}` : ""}
        </p>
      </header>

      <section className="flex flex-col gap-2">
        <h2 className="text-xs font-medium tracking-wide text-muted uppercase">Описание</h2>
        {part.body ? (
          <div className="flex flex-col gap-3 text-pretty text-sm leading-6">
            {part.body.split("\n").map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
        ) : (
          <p className="text-pretty text-sm leading-6 text-muted">
            Текстового описания ещё нет. Содержимое приедет архивом в этот же слот.
          </p>
        )}
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xs font-medium tracking-wide text-muted uppercase">Фото</h2>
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
          <p className="rounded-card border border-dashed border-line px-4 py-6 text-sm text-muted">
            Фото ещё не приложены.
          </p>
        )}
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-xs font-medium tracking-wide text-muted uppercase">Ссылки</h2>
        {part.links.length > 0 ? (
          <ul className="flex flex-col gap-2">
            {part.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 text-sm text-terra underline-offset-4 hover:underline"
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
          <h2 className="text-xs font-medium tracking-wide text-muted uppercase">Файлы архива</h2>
          <ul className="flex flex-col gap-2">
            {files.map((file) => (
              <li key={file.href}>
                <a
                  href={file.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 font-mono text-sm text-terra underline-offset-4 hover:underline"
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
