import assert from "node:assert/strict";
import test from "node:test";
import { actorFrom, clientLabel, pushVisit, visitResource, visitWho, type Visit } from "./visit-log.ts";

test("an unnamed caller stays unnamed", () => {
  const actor = actorFrom({
    get(name: string) {
      return name === "user-agent" ? "python-requests/2.32" : null;
    },
  });
  assert.equal(actor.actor, "имя не передано");
  assert.equal(actor.client, "python-requests");
});

test("the actor header is kept and a browser is not called by its engine", () => {
  const actor = actorFrom({
    get(name: string) {
      if (name === "x-datastock-actor") return "  LIRA  ";
      if (name === "user-agent") return "Mozilla/5.0";
      return null;
    },
  });
  assert.equal(actor.actor, "LIRA");
  assert.equal(clientLabel("Mozilla/5.0"), "браузер");
});

test("a utf-8 name that arrived as latin-1 is repaired", () => {
  const mojibake = Buffer.from("проверка журнала", "utf8").toString("latin1");
  const actor = actorFrom({
    get(name: string) {
      return name === "x-datastock-actor" ? mojibake : null;
    },
  });
  assert.equal(actor.actor, "проверка журнала");
});

test("a stored broken name is shown as the real words", () => {
  const who = visitWho({
    at: "2026-12-08T02:45:52.872Z",
    actor: Buffer.from("проверка журнала", "utf8").toString("latin1"),
    client: "datastock-check",
    kind: "slot",
    catalogNumber: "441-1111L-LD-E",
    took: "карточка целиком",
  });
  assert.equal(who, "проверка журнала · datastock-check");
});

test("the journal keeps the newest call and names the lot", () => {
  const older: Visit = { at: "2026-12-08T01:00:00Z", actor: "имя не передано", client: "curl", kind: "catalog", took: "шапки слотов: 1" };
  const newer: Visit = {
    at: "2026-12-08T02:00:00Z",
    actor: "LIRA",
    client: "python-requests",
    kind: "slot",
    catalogNumber: "441-1111L-LD-E",
    took: "карточка целиком",
  };
  const next = pushVisit([older], newer, 80);
  assert.equal(next[0], newer);
  assert.equal(visitResource(newer), "лот 441-1111L-LD-E");
});
