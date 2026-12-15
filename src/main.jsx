import Events from "./Events";
import Firsts from "./Firsts";

import { Landscape, Focus } from "./Garden";
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Store } from "./Fields";
import { load, write, backup, restore } from "./database";
import { iso, label, stats, dateOf } from "./model";
import Calendar from "./Calendar";
import { Day, Quran } from "./Day";
import Memories from "./Memories";
import Goals from "./Goals";
import "./style.css";
import "./vision.css";
const tabs = [
  "My day",
  "Quran",
  "Study & defence",
  "Week",
  "Month",
  "Firsts",
  "Album",
];
function App({ initial }) {
  const [db, setDb] = useState(initial),
    [today, setToday] = useState(iso(new Date())),
    [selected, select] = useState(null),
    [tab, go] = useState(0),
    [error, fail] = useState(false);
  useEffect(() => {
    const tick = () => setToday(iso(new Date()));
    const id = setInterval(tick, 15000);
    window.addEventListener("focus", tick);
    return () => {
      clearInterval(id);
      window.removeEventListener("focus", tick);
    };
  }, []);
  const day = selected === "today" ? today : selected;
  function open(value, target = 0) {
    select(value === today ? "today" : value);
    go(target);
    scrollTo(0, 0);
  }
  function shift(n) {
    const d = dateOf(day);
    d.setDate(d.getDate() + n);
    open(iso(d));
  }
  function change(patch) {
    setDb((old) => ({ ...old, ...patch }));
    write(patch).catch(() => fail(true));
  }
  function showFirsts() {
    if (!day) open(today);
    go(5);
    window.scrollTo(0, 0);
  }
  const { done, total } = stats(db, day || today);
  return (
    <Store.Provider value={{ db, change }}>
      <main>
        <header>
          <button className="brand" onClick={() => open(null)}>
            ✿ Rahil’s Apothecary
          </button>
          <nav>
            <button className={!day ? "active" : ""} onClick={() => open(null)}>
              Year 2027
            </button>
            <button onClick={() => open(today)}>Today</button>
            <button
              className={tab === 5 ? "active" : "boardButton"}
              onClick={showFirsts}
            >
              ✦ Firsts
            </button>
            <button
              onClick={() => {
                if (!day) open(today);
                go(6);
              }}
            >
              Album
            </button>
          </nav>
        </header>
        {error && (
          <p role="alert">
            Some changes could not be saved. Export a backup before closing.
          </p>
        )}
        {!day ? (
          <Calendar {...{ db, today, open, showFirsts }} />
        ) : (
          <>
            {tab !== 5 && (
              <>
                <div className="row toolbar">
                  <button aria-label="Previous day" onClick={() => shift(-1)}>
                    ‹
                  </button>
                  <input
                    aria-label="Choose date"
                    type="date"
                    value={day}
                    onChange={(e) => e.target.value && open(e.target.value)}
                  />
                  <button aria-label="Next day" onClick={() => shift(1)}>
                    ›
                  </button>
                </div>
                <section className="hero compact">
                  <small>{label(day)}</small>
                  <h1>{done === total ? "Time to rest, Rahil" : tabs[tab]}</h1>
                  <progress value={done} max={total} /> {done} / {total} rituals
                  · {Math.round((done / total) * 100)}%
                  <p>
                    {
                      [
                        "Begin with one small thing.",
                        "Your voice grows stronger with practice.",
                        "You can always start again.",
                        "Make time for something you love.",
                        "Even a small experiment teaches you something.",
                        "Let today be enough.",
                        "Keep a little piece of today.",
                      ][dateOf(day).getDay()]
                    }
                  </p>
                  <Landscape day={day} />
                </section>
              </>
            )}
            {tab !== 5 && (
              <nav>
                {tabs.map((text, i) => (
                  <button
                    key={i}
                    className={tab === i ? "active" : ""}
                    onClick={() => go(i)}
                  >
                    {text}
                  </button>
                ))}
              </nav>
            )}
            <div className="grid" key={day + tab}>
              {tab === 5 ? (
                <Firsts />
              ) : tab === 0 ? (
                <>
                  <Events day={day} />
                  <Focus day={day} />
                  <Memories day={day} />
                  <Day {...{ day, go }} />
                </>
              ) : tab === 1 ? (
                <Quran day={day} />
              ) : tab === 6 ? (
                <Memories day={day} all />
              ) : (
                <Goals {...{ day, tab }} />
              )}
            </div>
          </>
        )}
        <footer>
          Saved in this browser’s database. Export regularly, especially before
          changing devices.
          <div className="row">
            <button onClick={() => backup(db)}>Export backup</button>
            <label>
              Restore backup
              <input
                type="file"
                accept=".json"
                onChange={(e) => {
                  if (e.target.files.length)
                    restore(e.target.files[0], db).catch(() =>
                      alert("Cannot restore this backup."),
                    );
                  e.target.value = "";
                }}
              />
            </label>
          </div>
        </footer>
      </main>
    </Store.Provider>
  );
}
const root = createRoot(document.getElementById("root"));
const intro = document.getElementById("intro");
const entrance = new Promise((resolve) => {
  const timer = setTimeout(
    resolve,
    matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1900,
  );
  intro.querySelector("button").onclick = () => {
    clearTimeout(timer);
    resolve();
  };
});
Promise.all([load(), entrance])
  .then(([initial]) => root.render(<App initial={initial} />))
  .catch(() =>
    root.render(<p>Enable browser storage and reload to open your journal.</p>),
  )
  .finally(() => intro.remove());
