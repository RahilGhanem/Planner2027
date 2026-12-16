import React, { useContext } from "react";
import { Store, Checks, Check, Note } from "./Fields";
import { gym, groups, surahDates, names, prompts, dateOf } from "./model";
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
          {i === 2 && (
            <p className="gymPlan">
              {gym(day) ? "Before dinner · " + gym(day) : "Gym rest day"}
            </p>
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
export function Quran({ day }) {
  const { db, change } = useContext(Store),
    dates = surahDates(db),
    n = dates.filter(Boolean).length;
  return (
    <>
      <article>
        <small>Ya-Sin to Al-Kahf</small>
        <h2>{n} / 19 surahs memorized</h2>
        <progress max="19" value={n} />
        <p>
          Check each surah when you finish it. The selected day is saved as its
          completion date.
        </p>
        {names.map((name, i) => (
          <div className="row" key={name}>
            <label>
              <input
                type="checkbox"
                checked={!!dates[i]}
                onChange={(e) =>
                  change({
                    ["surah:" + (36 - i)]: e.target.checked ? day : "",
                    ...(e.target.checked ? { [day + "d02"]: true } : {}),
                  })
                }
              />
              {36 - i} · {name} {dates[i]}
            </label>
            <a
              target="_blank"
              rel="noreferrer"
              href={"https://quran.com/" + (36 - i)}
            >
              Read
            </a>
          </div>
        ))}
      </article>
      <article>
        <small>Daily practice</small>
        <h2>Learn, connect, recall</h2>
        <p>
          Read a short passage aloud, recite it from memory and check the text.
          Mark your daily practice even if you are still learning the surah.
        </p>
        <Check id={day + "d02"} text="Memorize Quran or revise from memory" />
        <Checks
          prefix={day + "review"}
          list={["Recall yesterday’s passage", "Review last week’s passage"]}
        />
        <Note id={day + "recall"} hint="Where did I stop today?" />
      </article>
    </>
  );
}
