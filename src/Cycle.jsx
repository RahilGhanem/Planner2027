import React, { useState } from "react";
import { iso, dateOf, label } from "./model";
import { Note } from "./Fields";
export default function Cycle({ db, change, today }) {
  const [day, select] = useState(today);
  const month = day.slice(0, 7),
    d = dateOf(day),
    y = d.getFullYear(),
    m = d.getMonth();
  const days = Array.from({ length: new Date(y, m + 1, 0).getDate() }, (_, i) =>
    iso(new Date(y, m, i + 1)),
  );
  const missed = Object.keys(db)
    .filter((k) => k.startsWith("fast:") && db[k])
    .map((k) => k.slice(5))
    .sort();
  const made = missed.filter((k) => db["qada:" + k]);
  const used = Object.keys(db)
    .filter((k) => k.startsWith("qada:") && db[k])
    .map((k) => db[k]);
  const period = (k) => !!db["cycle:" + k];
  const count = days.filter(period).length;
  const field = "fast:" + day;
  function record(k, v) {
    if (
      v &&
      (v <= k ||
        v > today ||
        db["fast:" + v] ||
        (used.includes(v) && db["qada:" + k] !== v))
    )
      return alert(
        "Choose a later, unused date through today that is not marked as missed.",
      );
    change({ ["qada:" + k]: v });
  }
  return (
    <section className="cycle">
      <div className="jade">
        <small>Personal calendar</small>
        <h1>Cycle & Ramadan</h1>
        <p>Record a day, a thought or a fast you’ve made up.</p>
      </div>
      <div className="grid">
        <article>
          <div className="row">
            <h2>
              {d.toLocaleDateString("en", { month: "long", year: "numeric" })}
            </h2>
            <input
              aria-label="Select month"
              type="month"
              value={month}
              max={today.slice(0, 7)}
              onChange={(e) => {
                if (e.target.value && e.target.validity.valid)
                  select(e.target.value + "-01");
              }}
            />
          </div>
          <div className="dates">
            {"Mo Tu We Th Fr Sa Su".split(" ").map((s) => (
              <b key={s}>{s}</b>
            ))}
            {days.map((k, i) => (
              <button
                key={k}
                disabled={k > today}
                aria-label={label(k) + (period(k) ? ", period" : "")}
                aria-pressed={k === day}
                className={period(k) ? "period" : ""}
                onClick={() => select(k)}
                style={{
                  gridColumnStart: i
                    ? undefined
                    : ((dateOf(k).getDay() + 6) % 7) + 1,
                }}
              >
                {i + 1}
                {db["fast:" + k] && <sup>☾</sup>}
              </button>
            ))}
          </div>
          <p>
            {count} period {count === 1 ? "day" : "days"} in pink · ☾ missed
            fast
          </p>
        </article>
        <article>
          <small>Selected day</small>
          <h2>{label(day)}</h2>
          <label>
            <input
              type="checkbox"
              checked={period(day)}
              onChange={(e) => change({ ["cycle:" + day]: e.target.checked })}
            />
            Period day
          </label>
          <label>
            <input
              type="checkbox"
              checked={!!db["pause" + day]}
              onChange={(e) => change({ ["pause" + day]: e.target.checked })}
            />
            Prayer break
          </label>
          <label>
            <input
              type="checkbox"
              checked={!!db[field]}
              onChange={(e) => {
                const checked = e.target.checked;
                if (checked && used.includes(day))
                  return alert(
                    "This date is already recorded as a make-up fast.",
                  );
                if (
                  !checked &&
                  db["qada:" + day] &&
                  !confirm("Remove this missed fast and its make-up date?")
                )
                  return;
                change({
                  [field]: checked,
                  ...(!checked ? { ["qada:" + day]: "" } : {}),
                });
              }}
            />
            I missed a Ramadan fast because of my period
          </label>
          <Note id={"cycleNote:" + day} hint="Personal notes for this day" />
        </article>
      </div>
      <article className="ledger">
        <small>Ramadan · قضاء الصيام</small>
        <h2>My make-up fasts</h2>
        <div className="balances">
          {[
            ["Missed", missed.length],
            ["Made up", made.length],
            ["Remaining", missed.length - made.length],
          ].map(([text, n]) => (
            <div key={text}>
              <strong>{n}</strong>
              {text}
            </div>
          ))}
        </div>
        <p>
          All years combined. Only fasts you mark as missed are included. Choose
          the actual date of each make-up fast below.
        </p>
        {missed.map((k) => (
          <div className="row" key={k}>
            <button
              onClick={() => {
                select(k);
                scrollTo(0, 0);
              }}
            >
              {label(k)}
            </button>
            <label>
              Made up on
              <input
                type="date"
                aria-label={"Made up for " + k}
                max={today}
                value={db["qada:" + k] || ""}
                onChange={(e) => record(k, e.target.value)}
              />
            </label>
          </div>
        ))}
      </article>
    </section>
  );
}
