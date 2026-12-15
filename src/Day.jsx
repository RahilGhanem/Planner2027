import React, { useContext } from "react";
import { Store, Checks, Check, Note } from "./Fields";
import { groups, verses, counts, names, prompts, dateOf } from "./model";
export function Day({ day, go }) {
  const { db, change } = useContext(Store),
    key = "extra" + day,
    extra = db[key] || [];
  return (
    <>
      {groups(db, day).map(([tag, title, list], i) => (
        <article key={i}>
          <small>{tag}</small>
          <h2>{title}</h2>
          <Checks prefix={day + "d" + i} list={list} />
          {i === 3 && (
            <>
              <textarea
                aria-label="Daily writing"
                placeholder="A line of poetry, an idea, a moment I noticed…"
                value={db[day + "writing"] || ""}
                onChange={(e) =>
                  change({
                    [day + "writing"]: e.target.value,
                    [day + "d34"]: !!e.target.value.trim(),
                  })
                }
              />
              <small>
                {
                  (db[day + "writing"] || "")
                    .trim()
                    .split(/\s+/)
                    .filter(Boolean).length
                }{" "}
                words · auto-saved
              </small>
            </>
          )}
          {i === 0 && <button onClick={() => go(1)}>My Quran passage →</button>}
          {i === 1 && (
            <>
              <Check
                id={"optional" + day + "0"}
                text="Qiyam al-Layl · optional"
              />
              <Check
                id={"pause" + day}
                text="Prayer break · exclude from progress"
              />
            </>
          )}
          {i === 2 && <p>{prompts[(dateOf(day).getDay() + 6) % 7]}</p>}
        </article>
      ))}
      <article>
        <small>Just for this day</small>
        <h2>My own tasks</h2>
        {extra.map((t, i) => (
          <div className="row" key={i}>
            <label>
              <input
                type="checkbox"
                checked={t.done}
                onChange={() =>
                  change({
                    [key]: extra.map((x, j) =>
                      j === i ? { ...x, done: !x.done } : x,
                    ),
                  })
                }
              />
              {t.text}
            </label>
            <button
              aria-label={"Remove " + t.text}
              onClick={() => change({ [key]: extra.filter((_, j) => j !== i) })}
            >
              ×
            </button>
          </div>
        ))}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const text = e.target.task.value.trim();
            if (text) change({ [key]: [...extra, { text, done: false }] });
            e.target.reset();
          }}
        >
          <input name="task" placeholder="One small thing…" required />
          <button>Add</button>
        </form>
      </article>
      <article>
        <small>Reflection</small>
        <h2>One thing I’m proud of</h2>
        <Note id={day + "win"} hint="Even the smallest win counts" />
      </article>
    </>
  );
}
const link = ([name, s, v]) => (
  <a
    href={"https://quran.com/" + s + "/" + v}
    target="_blank"
    rel="noopener noreferrer"
  >
    {name} {s}:{v}
  </a>
);
export function Quran({ day }) {
  const { db, change } = useContext(Store),
    key = "ayah:" + day;
  const sum = (until) =>
    Object.entries(db).reduce(
      (n, [k, v]) => (k.startsWith("ayah:") && k.slice(5) <= until ? n + v : n),
      0,
    );
  const n = sum(day),
    left = verses.length - n;
  return (
    <>
      <article>
        <small>Ya-Sin to Al-Kahf</small>
        <h2>{n} / 1,648 ayahs</h2>
        {left ? (
          <p>
            Next on your phone · {link(verses[n])} →{" "}
            {link(verses[Math.min(n + 4, 1647)])}
          </p>
        ) : (
          <p>Complete! Keep revising.</p>
        )}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const v = e.target.count.valueAsNumber;
            change({ [key]: v, ...(v ? { [day + "d02"]: true } : {}) });
          }}
        >
          <label>
            New today
            <input
              name="count"
              type="number"
              min="0"
              required
              max={1648 - sum("9999") + (db[key] || 0)}
              defaultValue={db[key] || 0}
            />
          </label>
          <button>Save count</button>
        </form>
        <p>
          Enter today’s total, excluding review. {Math.ceil(left / 5)} more
          sessions at five each.
        </p>
      </article>
      <article>
        <small>Daily practice</small>
        <h2>Learn, connect, recall</h2>
        <p>
          Listen, repeat each ayah and join the passage from memory. Check
          against the text. Five daily leaves 35 flexible days. Take one or two
          for longer verses.
        </p>
        {n > 0 && link(verses[Math.max(0, n - 5)])}
        <Checks
          prefix={day + "review"}
          list={["Recall yesterday’s passage", "Review last week’s passage"]}
        />
      </article>
      <article>
        <h2>My route</h2>
        {names.map((name, i) => (
          <p key={name}>
            {name} ·{" "}
            {Math.max(
              0,
              Math.min(
                counts[i],
                n - counts.slice(0, i).reduce((a, b) => a + b, 0),
              ),
            )}{" "}
            / {counts[i]}
          </p>
        ))}
      </article>
    </>
  );
}
