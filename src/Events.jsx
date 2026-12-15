import React, { useState, useContext } from "react";
import { Store } from "./Fields";
export const types = {
  Birthday: "🎂",
  Defence: "🎓",
  Conference: "🎤",
  Travel: "✈️",
  Other: "✦",
};
export const eventLabel = (e) =>
  [types[e.kind], e.time, e.title].filter(Boolean).join(" ");
export default function Events({ day }) {
  const { db, change } = useContext(Store),
    key = "events:" + day,
    events = db[key] || [];
  const [editing, edit] = useState(-1);
  const item = events[editing];
  function save(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const value = Object.fromEntries(new FormData(form));
    value.title = value.title.trim();
    if (!value.title) return;
    const next = [...events];
    next[item ? editing : events.length] = value;
    change({ [key]: next.sort((a, b) => a.time.localeCompare(b.time)) });
    form.reset();
    edit(-1);
  }
  return (
    <article className="events">
      <small>{day}</small>
      <h2>Events</h2>
      {events.map((event, i) => (
        <div className="row appointment" key={i}>
          <strong>{eventLabel(event)}</strong>
          <div>
            <button onClick={() => edit(i)}>Edit</button>{" "}
            <button
              onClick={() => {
                if (confirm("Delete this event?")) {
                  change({ [key]: events.filter((_, j) => j !== i) });
                  edit(-1);
                }
              }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
      <form key={editing} onSubmit={save}>
        <input
          aria-label="Event title"
          name="title"
          required
          maxLength="140"
          placeholder="Birthday, thesis defence…"
          defaultValue={item?.title}
        />
        <select
          aria-label="Event type"
          name="kind"
          defaultValue={item?.kind || "Other"}
        >
          {Object.entries(types).map(([k, v]) => (
            <option key={k} value={k}>
              {v} {k}
            </option>
          ))}
        </select>
        <input
          aria-label="Optional time"
          type="time"
          name="time"
          defaultValue={item?.time}
        />
        <button className="primary">{item ? "Save event" : "Add event"}</button>
        {item && (
          <button type="button" onClick={() => edit(-1)}>
            Cancel
          </button>
        )}
      </form>
    </article>
  );
}
