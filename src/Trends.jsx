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
        ["Gym sessions", (d) => !!db[d + "d24"]],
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
  const year = 2027;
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
        <h2>2027 · Monthly progress</h2>{" "}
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
      <div className="chartScroll">
        <svg
          viewBox="0 0 780 310"
          role="img"
          aria-label={title + " January to December " + values.join(", ")}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <line
              key={i}
              x1="25"
              x2="755"
              y1={45 + 54 * i}
              y2={45 + 54 * i}
              stroke="#d7c9b1"
              strokeDasharray="4 4"
            />
          ))}
          <polyline
            points={values
              .map((v, i) => 38 + i * 64 + "," + (261 - (216 * v) / peak))
              .join(" ")}
            fill="none"
            stroke="#277465"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {values.map((v, i) => (
            <g
              key={i}
              transform={"translate(" + (38 + i * 64) + " 0)"}
              textAnchor="middle"
              fill="#173e36"
            >
              <circle
                cy={261 - (216 * v) / peak}
                r="6"
                fill="#b45459"
                stroke="white"
                strokeWidth="2"
              />
              <text y={244 - (216 * v) / peak}>{v}</text>
              <text y="295">
                {
                  "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[
                    i
                  ]
                }
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
