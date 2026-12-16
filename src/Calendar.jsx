import { eventLabel } from "./Events";

import { Landscape, Keepsake } from "./Garden";
import React from "react";
import { gym, months, label, dateOf, stats } from "./model";
export default function Calendar({ db, today, open, showFirsts }) {
  const current =
    today < "2027-01-01"
      ? 0
      : today > "2027-12-31"
        ? 11
        : dateOf(today).getMonth();
  const [choice, select] = React.useState(null);
  const selected = choice ?? current;
  const [solo, setSolo] = React.useState(false);
  React.useEffect(() => {
    if (solo) document.querySelector(".monthHead")?.scrollIntoView();
  }, [solo, selected]);
  const monthName = (i) =>
    dateOf(months[i][0]).toLocaleString("en", { month: "long" });
  const active = months[selected].filter((d) => stats(db, d).done).length;
  const memories = new Set((db.album || []).map((x) => x.day));
  const days = months.flat();
  const elapsed = days.filter((day) => day < today).length;
  const finished = days.filter((day) => {
    const { done, total } = stats(db, day);
    return done === total;
  }).length;
  return (
    <>
      <section className="hero">
        <small>Rahil’s personal journal · 2027</small>
        <h1>Calendar · 2027</h1>
        <p>Select a date to add an event. A gold star marks your plans.</p>
        <div className="heroActions">
          <button className="gold" onClick={() => open(today)}>
            Open today →
          </button>
          <button className="boardLink" onClick={showFirsts}>
            ✦ My Firsts →
          </button>
        </div>
        <Landscape />
      </section>

      <div className="collection">
        <span>
          Each month grows a flower with your first check. More active days make
          it bloom.
        </span>
        <Keepsake open={open} today={today} />
      </div>
      <div className="summary">
        <strong>{elapsed} / 365 days passed</strong>
        <progress max="365" value={elapsed} />
        <span>✿ {finished} days complete</span>
        <span className="rose">
          ● {days.filter((d) => memories.has(d)).length} days with memories
        </span>
      </div>
      <div className="row monthHead">
        <div>
          <small>My calendar · 2027</small>
          <h2>
            {solo ? monthName(selected) : "Full year"}{" "}
            <span>
              · {!solo && monthName(selected)} {active} active{" "}
              {active === 1 ? "day" : "days"}
            </span>
          </h2>
        </div>
        <div className="row">
          <select
            aria-label="Featured month"
            value={selected}
            onChange={(e) => {
              select(Number(e.target.value));
              setSolo(true);
            }}
          >
            {months.map((_, i) => (
              <option key={i} value={i}>
                {monthName(i)}
              </option>
            ))}
          </select>
          <button onClick={() => setSolo(!solo)}>
            {solo ? "Show full year" : "Month view"}
          </button>
        </div>
      </div>
      <div className={solo ? "months solo" : "months"}>
        {months
          .map((_, idx) => idx)
          .filter(i => !solo || i === selected)
          .map((i) => {
            const month = months[i];
            return (
              <article
                hidden={solo && i !== selected}
                className={selected === i ? "featured" : ""}
                key={i}
              >
                <h2
                  onClick={() => {
                    select(i);
                    setSolo(true);
                  }}
                >
                  <button className="monthLink">{monthName(i)}</button>
                  <small>{String(i + 1).padStart(2, "0")}</small>
                </h2>
                <div className="dates">
                  {"Mo Tu We Th Fr Sa Su".split(" ").map((t) => (
                    <b key={t}>{t}</b>
                  ))}
                  {month.map((day, j) => {
                    const { done, total } = stats(db, day);
                    const events = db["events:" + day] || [];
                    const info =
                      label(day) +
                      ", " +
                      done +
                      " of " +
                      total +
                      (memories.has(day) ? ", memory" : "") +
                      events.map((e) => ", " + eventLabel(e)).join("");
                    return (
                      <button
                        key={day}
                        title={info}
                        aria-label={info}
                        aria-current={day === today ? "date" : undefined}
                        style={{
                          gridColumnStart: j
                            ? undefined
                            : ((dateOf(day).getDay() + 6) % 7) + 1,
                        }}
                        className={[
                          day < today ? "past" : "",
                          done === total ? "full" : done ? "partial" : "",
                          memories.has(day) ? "memory" : "",
                        ].join(" ")}
                        onClick={() => open(day)}
                      >
                        {j + 1}
                        {events.length > 0 && (
                          <span className="pin">
                            {solo
                              ? eventLabel(events[0]) +
                                (events.length > 1
                                  ? " +" + (events.length - 1)
                                  : "")
                              : "★"}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                {solo &&
                  month.flatMap((d) =>
                    (db["events:" + d] || []).map((e, k) => (
                      <button
                        className="agenda"
                        key={d + k}
                        onClick={() => open(d)}
                      >
                        {d.slice(-2)} · {eventLabel(e)}
                      </button>
                    )),
                  )}
                {solo && (
                  <details>
                    <summary>Gym schedule · before dinner</summary>
                    {month.filter(gym).map((d) => (
                      <button
                        key={d}
                        className="agenda gymPlan"
                        onClick={() => open(d)}
                      >
                        {d.slice(-2)} · {gym(d)} {db[d + "d24"] ? "✓" : ""}
                      </button>
                    ))}
                  </details>
                )}
              </article>
            );
          })}
      </div>
      <p>
        Open any day to add an event. Crossed dates have passed. Pale jade shows
        a start, dark jade a complete day and a rose dot a memory.
      </p>
    </>
  );
}
