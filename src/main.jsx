import Cycle from "./Cycle";
import Prayers from "./Prayers";
import Trends from "./Trends";
import Progress from "./Progress";
import { dailyQuote } from "./quotes";
import Events from "./Events";
import Firsts from "./Firsts";

import { Landscape, Focus } from "./Garden";
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Store } from "./Fields";
import { phone, load, write, backup, restore } from "./database";
import { iso, label, stats, dateOf } from "./model";
import Calendar from "./Calendar";
import { Day, Quran } from "./Day";
import Memories from "./Memories";
import Goals from "./Goals";
import "./style.css";
import "./vision.css";
import "./pages.css";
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
    for (const k of Object.keys(patch))
      if (
        /^(optional\d{4}-\d\d-\d\d0|\d{4}-\d\d-\d\dd1[0-4])$/.test(k) &&
        !("miss:" + k in patch)
      )
        patch["miss:" + k] = false;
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
            <img src="./diary.webp" alt="" />
            Rahil Diaries
          </button>
          <nav>
            {[
              ["Calendar", 0],
              ["My goals", 7],
              ["Today", 1],
              ["Firsts", 5],
              ["Charts", 8],
              ["Prayers", 9],
              ["Cycle & Ramadan", 10],
              ["Album", 6],
            ].map(([name, id]) => (
              <button
                key={id}
                className={
                  (id === 0 ? !day : id === 1 ? day && tab < 5 : tab === id)
                    ? "active"
                    : ""
                }
                onClick={() => open(id ? today : null, id === 1 ? 0 : id)}
              >
                {name}
              </button>
            ))}
          </nav>
        </header>
        {error && (
          <p role="alert">
            Some changes could not be saved. Export a backup before closing.
          </p>
        )}
        {tab === 10 ? (
          <Cycle {...{ db, change, today }} />
        ) : tab === 9 ? (
          <Prayers {...{ db, change, today }} />
        ) : tab === 8 ? (
          <Trends db={db} />
        ) : tab === 7 ? (
          <>
            <article className="goalsHead">
              <small>2027 · My goals</small>
              <h2>June defence · July graduation</h2>
              <button onClick={showFirsts}>My Firsts →</button>
            </article>
            <Progress {...{ db, today, open, showFirsts }} />
          </>
        ) : !day ? (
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
          {phone?"On this device only":"Local SQLite journal"} · Export before clearing browser data or changing
          devices.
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
if(phone&&"serviceWorker" in navigator){
 navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(reg=>{
 document.addEventListener("visibilitychange",()=>{
 if(!document.hidden)reg.update().catch(()=>{})
 })
 }).catch(()=>console.warn("Offline mode unavailable"))
}
const root = createRoot(document.getElementById("root"));
const intro = document.getElementById("intro");
intro.querySelector("p").textContent = "“" + dailyQuote(new Date()) + "”";
const entrance = new Promise((resolve) => {
  const timer = setTimeout(
    resolve,
    matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 4200,
  );
  intro.querySelector("button").onclick = () => {
    clearTimeout(timer);
    resolve();
  };
});
Promise.all([load(), entrance])
  .then(([initial]) => root.render(<App initial={initial} />))
  .catch(() =>
    root.render(
      <p>
        {phone?"Allow storage for this site, then":"Start the local server with npm start and enable browser storage, then"}
        reload.
      </p>,
    ),
  )
  .finally(() => intro.remove());
