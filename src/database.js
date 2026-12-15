import { createStore, entries, setMany, delMany } from "idb-keyval";
const store = createStore("rahil-2027", "journal");
export async function load() {
  return Object.fromEntries(await entries(store));
}
export const write = (patch) => setMany(Object.entries(patch), store);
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
  await write(db);
  await delMany(
    Object.keys(current).filter((k) => !Object.hasOwn(db, k)),
    store,
  );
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
