import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { journalApi } from "../server/journal.js";
test("SQLite journal survives restart, isolates keys and rejects stale writes", async (t) => {
  const folder = mkdtempSync(join(tmpdir(), "diary-"));
  let api = journalApi(folder);
  const server = createServer((req, res) => api(req, res));
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => {
    server.close();
    api.close();
    rmSync(folder, { recursive: true });
  });
  const send = (method = "GET", revision, db, key = "a") =>
    fetch("http://127.0.0.1:" + server.address().port + "/api/journal", {
      method,
      headers: {
        "Content-Type": "application/json",
        "X-Diary-Key": key.repeat(64),
      },
      body: db ? JSON.stringify({ db, revision }) : undefined,
    });
  const data = { "cycle:2027-02-12": true, album: [{ photos: ["sample"] }] };
  assert.equal((await send("PUT", 0, data)).status, 200);
  api.close();
  api = journalApi(folder);
  assert.deepEqual((await (await send()).json()).db, data);
  assert.deepEqual((await (await send("GET", null, null, "b")).json()).db, {});
  assert.equal((await send("PATCH", 0, {})).status, 409);
  assert.equal(
    (await send("PATCH", 1, { "fast:2027-02-12": true })).status,
    200,
  );
  assert.equal((await send("PUT", 2, {})).status, 200);
  assert.deepEqual((await (await send()).json()).db, {});
});
