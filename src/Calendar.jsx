import { Landscape, Keepsake } from "./Garden";
import React from "react";
import { months, label, dateOf, stats } from "./model";
export default function Calendar({ db, today, open }) {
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
        <button className="gold" onClick={() => open(today)}>
          Open today →
        </button>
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
      <div className="months">
        {months.map((month, i) => (
          <article key={i}>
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
                const info =
                  label(day) +
                  ", " +
                  done +
                  " of " +
                  total +
                  (memories.has(day) ? ", memory" : "");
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
                  </button>
                );
              })}
            </div>
          </article>
        ))}
      </div>
      <p>
        Crossed dates have passed. Pale jade shows a start, dark jade a complete
        day and a rose dot a memory.
      </p>
    </>
  );
}
