import React, { useState } from "react";
import { iso, groups, stats, surahDates } from "./model";
import { sections } from "./Firsts";

const periodic = [
  [
    "Weekly habits",
    "life",
    ["Sadaqah", "Plant care", "Cooking", "Driving", "Weekly review"],
  ],
  [
    "Career",
    "work",
    [
      "Interview practice",
      "Applications",
      "Follow-ups",
      "Opportunities abroad",
    ],
  ],
  ["Portfolio", "git", ["Build a baseline", "GitHub release"]],
  ["Adventure", "adventure", ["New experience"]],
  [
    "Research",
    "paper",
    [
      "Conference calls",
      "Conference attendance",
      "Research draft",
      "Publication",
    ],
  ],
];
export default function Trends({ db }) {
  const [selected, set] = useState("Tasks checked");
  const records = Object.entries(db);
  const surahs = surahDates(db);
  const album = db.album || [];
  const ids = sections.flatMap(([key, , list]) => list.map((_, i) => key + i));
  const options = [
    [
      "Daily progress",
      [
        ["Tasks checked", (day) => stats(db, day).done],
        ["Active days", (day) => stats(db, day).done > 0],
        [
          "Complete days",
          (day) => {
            const s = stats(db, day);
            return s.done === s.total;
          },
        ],
        [
          "Personal tasks",
          (day) => (db["extra" + day] || []).filter((t) => t.done).length,
        ],
        [
          "Words written",
          (day) =>
            db[day + "writing"]?.trim().split(/\s+/).filter(Boolean).length ||
            0,
        ],
        ["Qiyam", (day) => !!db["optional" + day + "0"]],
        ["Surahs completed", (day) => surahs.filter((d) => d === day).length],
        [
          "Quran review checks",
          (day) => [0, 1].filter((i) => db[day + "review" + i]).length,
        ],
        [
          "Firsts achieved",
          (day) =>
            ids.filter((id) => db[id] && db["when:" + id]?.startsWith(day))
              .length,
        ],
        ["Memories", (day) => album.filter((x) => x.day === day).length],
        [
          "Photos",
          (day) =>
            album
              .filter((x) => x.day === day)
              .reduce((n, x) => n + x.photos.length, 0) +
            ids.reduce(
              (n, id) =>
                n +
                (db["when:" + id]?.startsWith(day)
                  ? db["pictures:" + id]?.length || 0
                  : 0),
              0,
            ),
        ],
        ["Events planned", (day) => db["events:" + day]?.length || 0],
      ],
    ],
    ...groups({}, "").map(([, title, list], i) => [
      title,
      list.map((name, j) => [name, (d) => !!db[d + "d" + i + j]]),
    ]),
    [
      "Study exercises",
      [
        ...["Shadowing", "Reading", "Writing critique", "Corrections"].map(
          (name, i) => [name, (d) => !!db[d + "eng" + i]],
        ),
        ...["Recording review", "Speech repetition"].map((name, i) => [
          name,
          (d) => !!db[d + "talk" + i],
        ]),
      ],
    ],
    ...periodic.map(([title, key, list]) => [
      title,
      list.map((name, i) => [name, null, key + i]),
    ]),
  ];
  const flat = options.flatMap(([title, items]) =>
    items.map(([name, ...rest]) => [title + " · " + name, ...rest]),
  );
  const [title, fn, suffix] = flat.find((x) => x[0] === selected) || flat[0];
  const [year, setYear] = useState(2027);
  const years = [
    ...new Set([
      2027,
      new Date().getFullYear(),
      ...[
        ...Object.keys(db),
        ...surahs,
        ...album.map((x) => x.day),
        ...ids.map((id) => db["when:" + id]),
      ]
        .map((s) => Number(s?.match(/(\d{4})-\d\d/)?.[1]))
        .filter(Boolean),
    ]),
  ].sort();
  const months = Array.from({ length: 12 }, (_, i) =>
    Array.from({ length: new Date(year, i + 1, 0).getDate() }, (_, j) =>
      iso(new Date(year, i, j + 1)),
    ),
  );
  const values = months.map((days) =>
    fn
      ? days.reduce((n, d) => n + Number(fn(d)), 0)
      : records.filter(
          ([key, v]) =>
            v && key.startsWith(days[0].slice(0, 7)) && key.endsWith(suffix),
        ).length,
  );
  const peak = Math.max(1, ...values);
  return (
    <div className="trend">
      <div className="row">
        <strong>Monthly progress</strong>
        <select
          aria-label="Chart year"
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
        >
          {years.map((y) => (
            <option key={y}>{y}</option>
          ))}
        </select>
        <select
          value={title}
          aria-label="Chart metric"
          onChange={(e) => set(e.target.value)}
        >
          {options.map(([group, items]) => (
            <optgroup label={group} key={group}>
              {items.map(([name]) => (
                <option key={name} value={group + " · " + name}>
                  {group} · {name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>
      <div
        className="columns"
        role="img"
        aria-label={
          title + " by month from January to December: " + values.join(", ")
        }
      >
        {values.map((value, i) => (
          <div key={i}>
            <span>{value}</span>
            <i
              style={{
                height: Math.max(2, (82 * value) / peak) + "px",
                opacity: value ? 1 : 0.28,
              }}
            />
            <span>
              {"Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[i]}
            </span>
          </div>
        ))}
      </div>
      <div className="row">
        <strong>
          {title.split(" · ").slice(1).join(" · ")} ·{" "}
          {values.reduce((a, b) => a + b, 0)}
        </strong>
        <span>
          {suffix
            ? "Weekly checks use the Monday of each week."
            : "Monthly totals from dated entries"}
        </span>
      </div>
    </div>
  );
}
