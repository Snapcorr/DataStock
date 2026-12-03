import assert from "node:assert/strict";
import test from "node:test";
import { choosePack, planPlacement, textStatusFor } from "./catalog-archive.mjs";

test("a different file at the same path gets the next pack folder", () => {
  const files = [{ rel: "data.json", sha256: "bbb" }];
  const occupied = new Map([["packages/dossier-v1/data.json", "aaa"]]);
  assert.equal(choosePack("dossier-v1", files, occupied), "dossier-v1-2");
});

test("the same bytes are not written again and are not indexed twice", () => {
  const files = [{ rel: "data.json", sha256: "aaa" }];
  const occupied = new Map([["packages/dossier-v1/data.json", "aaa"]]);
  const plan = planPlacement({
    stem: "dossier-v1",
    files,
    occupied,
    archivePaths: new Set(["packages/dossier-v1/data.json"]),
  });
  assert.equal(plan.pack, "dossier-v1");
  assert.deepEqual(plan.writes, []);
  assert.deepEqual(plan.records, []);
});

test("a file already on disk but missing from the index is indexed without a second copy", () => {
  const files = [{ rel: "note.md", sha256: "aaa" }];
  const occupied = new Map([["packages/dossier-v1/note.md", "aaa"]]);
  const plan = planPlacement({
    stem: "dossier-v1",
    files,
    occupied,
    archivePaths: new Set(),
  });
  assert.deepEqual(plan.writes, []);
  assert.deepEqual(plan.records, ["packages/dossier-v1/note.md"]);
});

test("bytes already stored under another path are not copied again", () => {
  const files = [{ rel: "again/data.json", sha256: "aaa" }];
  const plan = planPlacement({
    stem: "dossier-v1-2",
    files,
    occupied: new Map([["packages/dossier-v1/data.json", "aaa"]]),
    archivePaths: new Set(["packages/dossier-v1/data.json"]),
    knownHashes: new Set(["aaa"]),
  });
  assert.deepEqual(plan.writes, []);
  assert.deepEqual(plan.records, []);
});
test("text status follows the file, not a guess", () => {
  assert.equal(textStatusFor(".pdf", ""), "no-text-layer");
  assert.equal(textStatusFor(".pdf", "shaft"), "text");
  assert.equal(textStatusFor(".md", ""), "empty-text");
  assert.equal(textStatusFor(".jpg", ""), "binary");
});
