import { catalogFacts } from "./arrange";
import { catalogEdition } from "./edition";
import { findPart, parts, searchParts } from "./index";
import { normalizeCatalog } from "./normalize";
import type { PartRecord } from "./types";

const headers = {
  "content-type": "application/json; charset=utf-8",
  "cache-control": "no-store",
  "access-control-allow-origin": "*",
};

export function machineJson(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), { status, headers });
}

function slotHead(part: PartRecord) {
  return {
    id: part.id,
    catalogNumber: part.catalogNumber,
    status: part.status,
    quantity: part.quantity,
    updatedAt: part.updatedAt,
    title: part.title,
  };
}

function stamp() {
  const facts = catalogFacts(parts);
  return {
    edition: catalogEdition.version,
    updatedAt: facts.lastChange,
    actorHeader: "X-DataStock-Actor",
    counts: {
      total: facts.total,
      dossiers: facts.dossiers,
      skeletons: facts.skeletons,
    },
  };
}

export function catalogDocument() {
  return { ...stamp(), slots: parts.map(slotHead) };
}

export function searchDocument(query: string) {
  const slots = searchParts(query).map(slotHead);
  return { ...stamp(), query, count: slots.length, slots };
}

export function slotDocument(rawId: string) {
  const part = findPart(rawId);
  if (!part) {
    return { status: 404 as const, body: { error: "not_found", id: normalizeCatalog(rawId) } };
  }
  return { status: 200 as const, body: { ...stamp(), slot: part } };
}
