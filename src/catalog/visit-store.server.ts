import { readFile, writeFile } from "node:fs/promises";
import { getCache, waitUntil } from "@vercel/functions";
import { actorFrom, isVisit, pushVisit, type Visit } from "./visit-log";

const KEY = "datastock-visits-v1";
const FILE = "/tmp/datastock-visits.json";
const LIMIT = 80;
const TTL_SECONDS = 60 * 60 * 24 * 30;

function onVercel(): boolean {
  return Boolean(process.env.VERCEL);
}

function normalize(raw: unknown): Visit[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(isVisit).slice(0, LIMIT);
}

export async function readVisits(): Promise<Visit[]> {
  try {
    if (onVercel()) return normalize(await getCache().get(KEY));
    return normalize(JSON.parse(await readFile(FILE, "utf8")));
  } catch {
    return [];
  }
}

export async function appendVisit(visit: Visit): Promise<void> {
  const next = pushVisit(await readVisits(), visit, LIMIT);
  if (onVercel()) {
    await getCache().set(KEY, next, { ttl: TTL_SECONDS, name: KEY });
    return;
  }
  await writeFile(FILE, JSON.stringify(next));
}

export function noteVisit(request: Request, detail: Omit<Visit, "at" | "actor" | "client">): void {
  const visit: Visit = {
    ...detail,
    at: new Date().toISOString(),
    ...actorFrom(request.headers),
  };
  const work = appendVisit(visit).catch(() => undefined);
  try {
    waitUntil(work);
  } catch {
    // Off Vercel the call still finishes on its own.
  }
}
