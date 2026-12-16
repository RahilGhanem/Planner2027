import { surahDates } from "./model";
import React from "react";
import { dateOf, iso, stats, groups } from "./model";
import { sections } from "./Firsts";

export default function Progress({ db, today, open, showFirsts }) {
  const { done, total } = stats(db, today);
  const dates = Array.from(
    new Set(
      Object.keys(db).flatMap((key) => {
        const d = key.match(/^(?:optional|extra|ayah:)?(\d{4}-\d\d-\d\d)/)?.[1];
        return d && d <= today ? [d] : [];
      }),
    ),
  );
  const monday = dateOf(today);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const week = iso(monday),
    month = today.slice(0, 7);
  const count = (prefix, n) =>
    Array.from({ length: n }, (_, i) => db[prefix + i]).filter(Boolean).length;
  const sum = (f) => dates.reduce((s, d) => s + Number(f(d) || 0), 0);
  const weekly = count(week + "life", 5) + count(week + "work", 4);
  const monthly =
    count(month + "git", 2) +
    count(month + "adventure", 1) +
    count(month + "paper", 4);
  const firsts = sections.reduce(
    (n, [key, , list]) => n + count(key, list.length),
    0,
  );
  const completed = surahDates(db).filter(Boolean).length;
  const writing = sum((d) => db[d + "d34"]);
  const all = sum((d) => stats(db, d).done);
  const extras = dates.flatMap((d) => db["extra" + d] || []);
  const photos =
    (db.album || []).reduce((s, x) => s + x.photos.length, 0) +
    Object.entries(db).reduce(
      (s, [k, v]) => s + (k.startsWith("pictures:") ? v.length : 0),
      0,
    );
  const metrics = [
    ["Today", done, total, 0],
    ["Quran · surahs", completed, 19, 1],
    ["Study today", count(today + "eng", 4) + count(today + "talk", 2), 6, 2],
    ["This week", weekly, 9, 3],
    ["This month", monthly, 7, 4],
    ["Firsts", firsts, 18, 5],
  ];
  return (
    <section className="overview">
      <div className="row">
        <h2>Look how far you’ve come</h2>
        <small>
          {all} daily tasks checked · {writing} days of writing
        </small>
      </div>
      <div className="meters">
        {metrics.map(([name, value, max, tab]) => (
          <button
            key={name}
            onClick={() => (tab === 5 ? showFirsts() : open(today, tab))}
          >
            <span>{name} ↗</span>
            <strong>
              {value} / {max}
            </strong>
            <progress aria-label={name} value={value} max={max} />
          </button>
        ))}
      </div>

      <details>
        <summary>
          All my achievements · {(db.album || []).length} memories · {photos}{" "}
          photos
        </summary>
        <div className="breakdown">
          {groups({}, "").map(([tag, title, list], i) => (
            <div key={tag}>
              <h3>{title}</h3>
              {list.map((item, j) => (
                <p key={j}>
                  {item} <strong>{sum((d) => db[d + "d" + i + j])} days</strong>
                </p>
              ))}
            </div>
          ))}
          <div>
            <h3>My own rhythm</h3>
            <p>Gym · {sum((d) => db[d + "d24"])} sessions</p>
            <p>Qiyam · {sum((d) => db["optional" + d + "0"])} nights</p>
            <p>Quran review · {sum((d) => count(d + "review", 2))} checks</p>
            <p>
              Custom tasks · {extras.filter((x) => x.done).length} /{" "}
              {extras.length}
            </p>
            <p>
              Words written ·{" "}
              {sum(
                (d) =>
                  db[d + "writing"]?.trim().split(/\s+/).filter(Boolean).length,
              )}
            </p>
          </div>
          <div>
            <h3>Beyond the daily routine</h3>
            {[
              ["Sadaqah", "life0"],
              ["Plant care", "life1"],
              ["Cooking", "life2"],
              ["Driving", "life3"],
              ["Weekly reviews", "life4"],
              ["Interviews", "work0"],
              ["Application sessions", "work1"],
              ["Follow-ups", "work2"],
              ["Opportunities abroad", "work3"],
              ["GitHub baselines", "git0"],
              ["GitHub releases", "git1"],
              ["Adventures", "adventure0"],
              ["Conference calls", "paper0"],
              ["Conferences", "paper1"],
              ["Research drafts", "paper2"],
              ["Published work", "paper3"],
            ].map(([name, end]) => (
              <p key={end}>
                {name}{" "}
                <strong>
                  {
                    Object.keys(db).filter(
                      (k) =>
                        k.endsWith(end) && db[k] && k.slice(0, 10) <= today,
                    ).length
                  }
                </strong>
              </p>
            ))}
          </div>
        </div>
      </details>
    </section>
  );
}
