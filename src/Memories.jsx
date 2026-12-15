import React, { useContext, useState } from "react";
import { Store, Note } from "./Fields";
import { label } from "./model";
export async function compress(file) {
  const image = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  const scale = Math.min(1, 1400 / Math.max(image.width, image.height));
  canvas.width = image.width * scale;
  canvas.height = image.height * scale;
  canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close();
  return canvas.toDataURL("image/jpeg", 0.8);
}
export default function Memories({ day, all = false }) {
  const { db, change } = useContext(Store),
    album = db.album || [],
    [busy, setBusy] = useState(false);
  const draft = "draft" + day;
  async function add(e) {
    e.preventDefault();
    const form = e.currentTarget,
      files = [...form.photos.files],
      story = db[draft] || "";
    if (!story.trim() && !files.length) return;
    setBusy(true);
    try {
      const photos = [];
      for (const file of files) photos.push(await compress(file));
      change({ album: [{ day, story, photos }, ...album], [draft]: "" });
      form.reset();
    } catch {
      alert("Could not read this photo. Try a JPEG or PNG.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      {!all && (
        <article className="journal">
          <small>My keepsakes · {day}</small>
          <h2>Remember this day</h2>
          <form onSubmit={add}>
            <fieldset disabled={busy}>
              <Note id={draft} hint="What would I love to remember?" />
              <label>
                Add photos
                <input name="photos" type="file" multiple accept="image/*" />
              </label>
              <button className="primary">
                {busy ? "Preparing photos…" : "Save memory"}
              </button>
            </fieldset>
          </form>
        </article>
      )}
      {all && !album.length && (
        <article>Choose a date to save your first memory.</article>
      )}
      {album.map(
        (entry, i) =>
          (all || entry.day === day) && (
            <article key={i}>
              <small>{label(entry.day)}</small>
              <p style={{ whiteSpace: "pre-wrap" }}>{entry.story}</p>
              {entry.photos.map((src, j) => (
                <img
                  key={j}
                  loading="lazy"
                  className="photo"
                  src={src}
                  alt={"Memory from " + entry.day}
                />
              ))}
              <button
                onClick={() => {
                  if (confirm("Remove this memory and its photos?"))
                    change({ album: album.filter((_, j) => i !== j) });
                }}
              >
                Remove memory
              </button>
            </article>
          ),
      )}
    </>
  );
}
