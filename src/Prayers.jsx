import React, { useState } from "react";
import { iso } from "./model";
const names = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha", "Qiyam"];
const key = (d, i) => (i === 5 ? "optional" + d + "0" : d + "d1" + i);
export default function Prayers({ db, change, today }) {
  const [date, pick] = useState(today);
  const month = date.slice(0, 7);
  const [year, m] = month.split("-").map(Number);
  const days = Array.from({ length: new Date(year, m, 0).getDate() }, (_, i) =>
    iso(new Date(year, m - 1, i + 1)),
  ).filter((d) => d <= today);
  function state(d, i) {
    if (i < 5 && db["pause" + d]) return "Break";
    const k = key(d, i);
    return db[k] ? "Done" : db["miss:" + k] ? "Missed" : "Unlogged";
  }
  return (
    <article className="prayers">
      <small>Prayer diary</small>
      <h1>My prayers</h1>
      <div className="row">
        <label>
          Record for{" "}
          <input
            type="date"
            max={today}
            value={date}
            onChange={(e) => {
              if (e.target.value && e.target.validity.valid)
                pick(e.target.value);
            }}
          />
        </label>
        <label>
          <input
            type="checkbox"
            checked={!!db["pause" + date]}
            onChange={(e) => change({ ["pause" + date]: e.target.checked })}
          />
          Prayer break
        </label>
      </div>
      <div className="prayerInputs">
        {names.map((name, i) => {
          const k = key(date, i),
            v = state(date, i);
          return (
            <label key={name}>
              {name}
              <select
                disabled={v === "Break"}
                value={v}
                onChange={(e) =>
                  change({
                    [k]: e.target.value === "Done",
                    ["miss:" + k]: e.target.value === "Missed",
                  })
                }
              >
                {v === "Break" && <option>Break</option>}
                <option>Unlogged</option>
                <option>Done</option>
                <option value="Missed">{i === 5 ? "Skipped" : "Missed"}</option>
              </select>
            </label>
          );
        })}
      </div>
      <h2>
        {new Date(year, m - 1, 1).toLocaleString("en", {
          month: "long",
          year: "numeric",
        })}
      </h2>
      <div className="tableWrap">
        <table>
          <thead>
            <tr>
              {["Prayer", "Done", "Missed / skipped", "Unlogged", "Break"].map(
                (t) => (
                  <th key={t}>{t}</th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {names.map((name, i) => (
              <tr key={name}>
                <th>{name}</th>
                {["Done", "Missed", "Unlogged", "Break"].map((v) => (
                  <td key={v}>
                    {days.filter((d) => state(d, i) === v).length}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Days with all five completed ·{" "}
        {
          days.filter((d) =>
            [0, 1, 2, 3, 4].every((i) => state(d, i) === "Done"),
          ).length
        }
      </p>
      <p>
        Days with at least one missed prayer ·{" "}
        {
          days.filter((d) =>
            [0, 1, 2, 3, 4].some((i) => state(d, i) === "Missed"),
          ).length
        }
      </p>
      <p>
        Days with all five marked missed ·{" "}
        {
          days.filter((d) =>
            [0, 1, 2, 3, 4].every((i) => state(d, i) === "Missed"),
          ).length
        }
      </p>
      <p>
        Only explicit records count as missed. Future days are excluded. Qiyam
        is optional and tracked separately.
      </p>
    </article>
  );
}
