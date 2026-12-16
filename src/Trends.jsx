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
    [
      "Cycle & Ramadan",
      [
        ["Period days", (d) => !!db["cycle:" + d]],
        ["Missed fasts", (d) => !!db["fast:" + d]],
        [
          "Made-up fasts",
          (d) => records.some(([k, v]) => k.startsWith("qada:") && v === d),
        ],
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
  const [focus, choose] = useState(null);
  const points = values.map((v, i) => [38 + i * 64, 261 - (216 * v) / peak]);
  const path = points
    .map(([x, y], i) =>
      i
        ? "C" +
          (x - 32) +
          " " +
          points[i - 1][1] +
          " " +
          (x - 32) +
          " " +
          y +
          " " +
          x +
          " " +
          y
        : "M" + x + " " + y,
    )
    .join(" ");
  const best = values.indexOf(Math.max(...values));
  const names = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");

  return (
    <div className="trend">
      <div className="jade">
        <small>2027 · My year in bloom</small>
        <h1>Progress diary</h1>
        <div className="highlights">
          <span>
            Year total <strong>{values.reduce((a, b) => a + b, 0)}</strong>
          </span>
          <span>
            Highest month <strong>{values[best] ? names[best] : "—"}</strong>
          </span>
          <span>
            {names[focus ?? best]} <strong>{values[focus ?? best]}</strong>
          </span>
        </div>
      </div>
      <div className="row">
        <h2>Monthly rhythm</h2>{" "}
        <select
          value={title}
          aria-label="Chart metric"
          onChange={(e) => {
            choose(null);
            set(e.target.value);
          }}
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
          <defs>
            <linearGradient id="area" x2="0" y2="1">
              <stop stopColor="#51a895" stopOpacity=".52" />
              <stop offset="1" stopColor="#51a895" stopOpacity=".03" />
            </linearGradient>
          </defs>
          <path fill="url(#area)" d={path + " L742 261 L38 261 Z"} />
          <path
            key={title}
            className="trace"
            d={path}
            stroke="#247669"
            strokeWidth="4"
            fill="none"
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
                r={focus === i ? 10 : 6}
                fill="#b45459"
                stroke="white"
                strokeWidth="2"
              />
              <text y={244 - (216 * v) / peak}>{v}</text>
              <rect
                x="-30"
                y="0"
                height="310"
                width="60"
                fill="transparent"
                style={{ cursor: "pointer" }}
                onMouseEnter={() => choose(i)}
                onClick={() => choose(i)}
              />
              <text pointerEvents="none" y="295">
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
      <div className="monthStrip">
        {values.map((v, i) => (
          <button key={i} aria-pressed={focus === i} onClick={() => choose(i)}>
            {names[i]}
            <strong>{v}</strong>
          </button>
        ))}
      </div>
    </div>
  );
}
