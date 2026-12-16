import { createStore, entries, update, get } from "idb-keyval";
export const phone=import.meta.env.MODE==='phone'
const local=phone?createStore("rahil-diaries-phone","entries"):null
let revision = 0,
  token,
  queue = Promise.resolve(),
  pending = 0;
async function request(method, db) {
  if(phone){
    if(method==='GET')return (await get("journal",local))||{}
    await update("journal",old=>method==="PUT"?db:{...old,...db},local)
    return
  }
  const result = await fetch("/api/journal", {
    method,
    headers: { "X-Diary-Key": token, "Content-Type": "application/json" },
    body: db ? JSON.stringify({ revision, db }) : undefined,
  });
  if (!result.ok) throw Error("Journal unavailable");
  const data = await result.json();
  if (!Number.isInteger(data.revision)) throw Error();
  revision = data.revision;
  return data.db;
}
export async function load() {
  if(phone)return request("GET")
  token = localStorage.getItem("rahil-key");
  if (!token) {
    token = Array.from(crypto.getRandomValues(new Uint8Array(32)), (v) =>
      v.toString(16).padStart(2, "0"),
    ).join("");
    localStorage.setItem("rahil-key", token);
  }
  const db = await request("GET");
  if (!revision) {
    const old = Object.fromEntries(
      await entries(createStore("rahil-2027", "journal")),
    );
    await request("PUT", old);
    return old;
  }
  return db;
}
window.addEventListener("beforeunload", (e) => {
  if (pending) {
    e.preventDefault();
    e.returnValue = true;
  }
});
export function write(patch, method = "PATCH") {
  pending++;
  queue = queue.then(() => request(method, patch)).finally(() => pending--);
  return queue;
}
export async function restore(file, current) {
  const { planner, db } = JSON.parse(await file.text());
  if (planner !== 1 || !db || db.constructor !== Object) throw Error();
  let n = 0;
  for (const [key, v] of Object.entries(db)) {
    if (key.startsWith("events:")) {
      if (
        !Array.isArray(v) ||
        !v.every(
          (e) =>
            typeof e?.title === "string" &&
            typeof e.time === "string" &&
            ["Birthday", "Conference", "Travel", "Defence", "Other"].includes(
              e.kind,
            ),
        )
      )
        throw Error();
    } else if (key.startsWith("surah:")) {
      if (typeof v !== "string" || (v && !/^\d{4}-\d{2}-\d{2}$/.test(v)))
        throw Error();
    } else if (key.startsWith("pictures:")) {
      if (
        !Array.isArray(v) ||
        !v.every(
          (s) =>
            typeof s === "string" && s.startsWith("data:image/jpeg;base64,"),
        )
      )
        throw Error();
    } else if (key === "album") {
      if (
        !Array.isArray(v) ||
        !v.every(
          (x) =>
            typeof x?.day === "string" &&
            typeof x.story === "string" &&
            Array.isArray(x.photos) &&
            x.photos.every(
              (src) =>
                typeof src === "string" &&
                src.startsWith("data:image/jpeg;base64,"),
            ),
        )
      )
        throw Error();
    } else if (key.startsWith("extra")) {
      if (
        !Array.isArray(v) ||
        !v.every(
          (x) => typeof x?.text === "string" && typeof x.done === "boolean",
        )
      )
        throw Error();
    } else if (key.startsWith("ayah:")) {
      if (!Number.isInteger(v) || v < 0 || (n += v) > 1648) throw Error();
    } else if (!["string", "boolean"].includes(typeof v)) throw Error();
  }
  if (!confirm("Replace your journal with this backup?")) return;
  await write(db, "PUT");
  location.reload();
}
export function backup(db) {
  const a = document.createElement("a");
  a.download = "Rahil-2027.json";
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify({ planner: 1, db })], {
      type: "application/json",
    }),
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
