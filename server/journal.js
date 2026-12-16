import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";
import { createHash } from "node:crypto";

export function journalApi(
  folder = process.env.RAHIL_DATA_DIR || join(homedir(), ".rahil-diaries"),
) {
  mkdirSync(folder, { recursive: true, mode: 0o700 });
  const sql = new DatabaseSync(join(folder, "diary.sqlite"));
  sql.exec(`PRAGMA busy_timeout=5000;
 CREATE TABLE IF NOT EXISTS journals(owner TEXT PRIMARY KEY,revision INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS entries(owner TEXT NOT NULL,name TEXT NOT NULL,value TEXT NOT NULL,PRIMARY KEY(owner,name));`);
  const rev = sql.prepare("SELECT revision FROM journals WHERE owner=?");
  const list = sql.prepare("SELECT name,value FROM entries WHERE owner=?");
  const add = sql.prepare("INSERT OR REPLACE INTO entries VALUES(?,?,?)");
  const update = sql.prepare("INSERT OR REPLACE INTO journals VALUES(?,?)");
  const clear = sql.prepare("DELETE FROM entries WHERE owner=?");
  async function api(req, res) {
    const send = (status, data = {}) => {
      res.writeHead(status, {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      });
      res.end(JSON.stringify(data));
    };
    const host = req.headers.host || "",
      token = req.headers["x-diary-key"];
    if (
      !["::1", "127.0.0.1", "::ffff:127.0.0.1"].includes(
        req.socket.remoteAddress,
      ) ||
      !/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host) ||
      !/^[a-f0-9]{64}$/.test(token || "") ||
      (req.headers.origin && req.headers.origin !== "http://" + host)
    )
      return send(403);
    const owner = createHash("sha256").update(token).digest("hex");
    const read = () => rev.get(owner)?.revision || 0;
    try {
      if (req.method === "GET") {
        sql.exec("BEGIN");
        const revision = read(),
          rows = list.all(owner);
        sql.exec("COMMIT");
        return send(200, {
          revision,
          db: Object.fromEntries(
            rows.map((r) => [r.name, JSON.parse(r.value)]),
          ),
        });
      }
      if (
        !["PATCH", "PUT"].includes(req.method) ||
        req.headers["content-type"] !== "application/json"
      )
        return send(400);
      let size = 0;
      const chunks = [];
      for await (const part of req) {
        size += part.length;
        if (size > 128 * 1024 * 1024) return send(413);
        chunks.push(part);
      }
      const { revision, db } = JSON.parse(Buffer.concat(chunks).toString());
      if (!db || db.constructor !== Object || Object.hasOwn(db, "__proto__"))
        return send(400);
      sql.exec("BEGIN IMMEDIATE");
      if (read() !== revision) {
        sql.exec("ROLLBACK");
        return send(409);
      }
      if (req.method === "PUT") clear.run(owner);
      for (const [k, v] of Object.entries(db))
        add.run(owner, k, JSON.stringify(v));
      update.run(owner, revision + 1);
      sql.exec("COMMIT");
      return send(200, { revision: revision + 1 });
    } catch {
      if (sql.isTransaction) sql.exec("ROLLBACK");
      send(400);
    }
  }
  api.close = () => sql.close();
  return api;
}
