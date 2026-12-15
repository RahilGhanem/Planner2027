import { eventLabel } from "./Events";
import Progress from "./Progress";
import { Landscape, Keepsake } from "./Garden";
import React from "react";
import { months, label, dateOf, stats } from "./model";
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
        <h1>A year in bloom</h1>
        <p>One day at a time. Choose a date to begin.</p>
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
      <Progress {...{ db, today, open, showFirsts }} />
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
            {monthName(selected)}{" "}
            <span>
              · {active} active {active === 1 ? "day" : "days"}
            </span>
          </h2>
        </div>
        <div className="row">
          <select
            aria-label="Featured month"
            value={selected}
            onChange={(e) => select(Number(e.target.value))}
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
          .map((_, idx) => (selected + idx) % 12)
          .map((i) => {
            const month = months[i];
            return (
              <article
                hidden={solo && i !== selected}
                className={selected === i ? "featured" : ""}
                key={i}
              >
                <h2>
                  {dateOf(month[0]).toLocaleString("en", { month: "long" })}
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
                              : "◆"}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
                {month.flatMap((d) =>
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
