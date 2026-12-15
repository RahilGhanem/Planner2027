import React, { useContext } from "react";
import { Store, Note } from "./Fields";
import Icon from "./Icons";
const first = [
  "Try crevettes (shrimp)",
  "Go to the cinema",
  "Spend a day by the sea",
  "Plant something and give it a name",
  "Cook a meal for someone",
  "Try something outside Algeria",
  "Attend a hackathon",
  "Speak at a conference",
  "Visit a place covered in snow",
];
const future = [
  "Prepare a remote-work CV and portfolio",
  "Land an online job",
  "Choose a driving school",
  "Study the highway code",
  "Practice with an instructor",
  "Earn my driving licence",
  "Defend EquiAI",
  "Graduate in July",
  "Publish a peer-reviewed paper",
];
export const sections = [
  ["first", "Experiences", first],
  ["future", "My next chapter", future],
];
import { compress } from "./Memories";
import { iso } from "./model";
function moment() {
  const now = new Date();
  return iso(now) + "T" + now.toTimeString().slice(0, 8);
}
function Achievement({ id, title, close }) {
  const { db, change } = useContext(Store);
  const ref = React.useRef(null);
  const [busy, setBusy] = React.useState(false);
  const pictures = "pictures:" + id,
    images = db[pictures] || [],
    time = "when:" + id;
  React.useEffect(() => {
    ref.current.showModal();
  }, []);
  async function upload(e) {
    const files = Array.from(e.target.files);
    e.target.value = "";
    setBusy(true);
    try {
      const next = [...images];
      for (const file of files) next.push(await compress(file));
      change({ [pictures]: next });
    } catch {
      alert("Could not load the image. Try a PNG or JPEG.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        if (busy) e.preventDefault();
      }}
      onClose={close}
    >
      <small>My achievement · saved automatically</small>
      <h2>{title}</h2>
      <label>
        When it happened
        <input
          type="datetime-local"
          step="1"
          value={db[time] || ""}
          onChange={(e) => change({ [time]: e.target.value })}
        />
      </label>
      <Note
        id={"story:" + id}
        hint="Where was I? Who was there? What made this moment mine?"
      />
      <label>
        {busy ? "Preparing photos…" : "Add achievement photos"}
        <input
          type="file"
          multiple
          accept="image/*"
          disabled={busy}
          onChange={upload}
        />
      </label>
      <div className="snaps">
        {images.map((src, i) => (
          <div key={i}>
            <img src={src} alt={title + " photo " + (i + 1)} />
            <button
              disabled={busy}
              onClick={() => {
                if (confirm("Remove this photo?"))
                  change({ [pictures]: images.filter((_, j) => i !== j) });
              }}
            >
              Remove photo
            </button>
          </div>
        ))}
      </div>
      <div className="row">
        <button
          disabled={busy}
          onClick={() => {
            if (confirm("Undo completion? Your story and photos will stay.")) {
              change({ [id]: false, [time]: "" });
              ref.current.close();
            }
          }}
        >
          Undo completion
        </button>
        <button
          disabled={busy}
          className="primary"
          onClick={() => ref.current.close()}
        >
          Done
        </button>
      </div>
    </dialog>
  );
}
export default function Firsts() {
  const [editing, edit] = React.useState(null);
  const { db, change } = useContext(Store);
  const count = sections.reduce(
    (n, [key, , items]) => n + items.filter((_, i) => db[key + i]).length,
    0,
  );
  return (
    <section className="vision">
      {editing && <Achievement {...editing} close={() => edit(null)} />}
      <div className="cover">
        <small>2027 · Vision board</small>
        <h1>My firsts</h1>
        <p>Tap to celebrate a First. Tap again to revisit your story.</p>
        <strong aria-live="polite">{count} of 18 collected</strong>{" "}
        <progress max="18" value={count} />
      </div>
      {sections.map(([key, title, items]) => (
        <section key={key}>
          <h2>{title}</h2>
          <div className="tiles">
            {items.map((text, i) => {
              const id = key + i,
                index = key === "first" ? (i === 8 ? 17 : i) : i + 8;
              return (
                <button
                  className="wish"
                  key={id}
                  aria-pressed={!!db[id]}
                  onClick={() => {
                    if (!db[id])
                      change({ [id]: true, ["when:" + id]: moment() });
                    edit({ id, title: text });
                  }}
                >
                  <span className="seal" aria-hidden="true">
                    {db[id] ? "✓" : String(index + 1).padStart(2, "0")}
                  </span>
                  <Icon index={index} />
                  <span>{text}</span>
                  {db[id] && (
                    <span className="timestamp">
                      {db["when:" + id]?.replace("T", " · ") ||
                        "Add date & time"}
                      <br />
                      {(db["pictures:" + id] || []).length} photos ·{" "}
                      {db["story:" + id] ? "Read story" : "Add story"}
                    </span>
                  )}
                  {db[id] && (
                    <span className="confetti" aria-hidden="true">
                      ✦　✿　✧
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      ))}
      <div className="grid">
        <article>
          <h2>My plant diary</h2>
          <Note
            id="plant"
            hint="Plant name, light, watering and growth notes"
          />
        </article>
        <article>
          <h2>More dreams</h2>
          <Note id="futureNotes" hint="Dreams I want to add" />
        </article>
      </div>
    </section>
  );
}
