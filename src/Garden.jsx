import React, { useContext, useState } from "react";
import { Store } from "./Fields";
import { months, stats, label, groups } from "./model";
const series = (n) => Array.from({ length: n }, (_, i) => i);
export function Landscape({ day }) {
  const { db } = useContext(Store);
  const { done, total } = stats(db, day || "2027-01-01");
  const plants = day
    ? series(total).map((i) => (i < done ? 1 : 0))
    : months.map((month) => {
        const active = month.filter((d) => stats(db, d).done > 0).length;
        return active ? 0.5 + (active / month.length) * 0.65 : 0;
      });
  return (
    <svg
      className="land"
      aria-hidden="true"
      viewBox="0 0 720 320"
      preserveAspectRatio="xMaxYMax meet"
    >
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#12373e" />
          <stop offset=".52" stopColor="#477f78" />
          <stop offset=".74" stopColor="#e6ac83" />
          <stop offset="1" stopColor="#23565b" />
        </linearGradient>
        <linearGradient id="fog">
          <stop stopColor="#103932" />
          <stop offset="1" stopColor="#103932" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="shine">
          <stop stopColor="#fff8da" />
          <stop offset=".5" stopColor="#ffe0a2" />
          <stop offset=".51" stopColor="#ffdd9c" stopOpacity=".32" />
          <stop offset="1" stopColor="#ffe2b8" stopOpacity="0" />
        </radialGradient>
        <g id="petals">
          {series(5).map((i) => (
            <path
              key={i}
              transform={"rotate(" + i * 72 + ")"}
              d="M0 0 C-16 -7 -11 -24 0 -18 C11 -24 16 -7 0 0"
              fill="currentColor"
              stroke="#ffddb5"
              strokeWidth=".65"
            />
          ))}
          <circle r="6" fill="#b44b55" />
          <circle r="3" fill="#ffda7c" />
        </g>
        <g id="roof">
          <path
            d="M-46 0 Q-18 -1 0 -22 Q18 -1 46 0 L55 -5 Q49 6 33 7 H-33 Q-49 6 -55 -5Z"
            fill="#112f32"
            stroke="#d7a373"
            strokeWidth="1.5"
          />
          <path d="M-28 7H28V26H-28Z" fill="#522f37" />
          {series(5).map((i) => (
            <rect
              key={i}
              x={i * 10 - 23}
              y="10"
              width="6"
              height="12"
              fill="#ffca76"
            />
          ))}
        </g>
      </defs>
      <rect width="720" height="320" fill="url(#sky)" />
      <circle cx="438" cy="120" r="135" fill="url(#shine)" />
      {series(36).map((i) => (
        <circle
          key={i}
          cx={(i * 113) % 720}
          cy={(i * 73) % 139}
          r={(i % 3) * 0.48 + 0.55}
          fill="#ffdc93"
          className="spark"
          style={{ animationDelay: -i * 0.7 + "s" }}
        />
      ))}
      <path
        d="M0 190L226 105L320 163L353 145L430 185L578 92L720 180V220H0"
        fill="#446d69"
      />
      <path
        d="M0 150L110 118L265 184L313 163L450 210L612 145L720 95V220H0"
        fill="#245355"
      />
      <path d="M494 88V60" stroke="#392e31" strokeWidth="3" />
      {[0, 1, 2, 3].map((i) => (
        <use
          href="#roof"
          key={i}
          transform={
            "translate(494 " +
            (96 + i * 29) +
            ") scale(" +
            (0.65 + 0.18 * i) +
            ")"
          }
        />
      ))}
      <path d="M345 221Q477 189 554 201L720 122V223" fill="#102f33" />
      {series(27).map((i) => (
        <path
          key={i}
          d={
            "M" +
            (160 + ((i * 91) % 535)) +
            " " +
            (224 + ((i * 13) % 48)) +
            "h" +
            (10 + ((i * 13) % 85))
          }
          stroke="#f7d390"
          opacity=".46"
        />
      ))}
      <path
        d="M720 0Q650 77 506 25M641 37Q592 65 580 136M580 102L533 71"
        stroke="#272b31"
        fill="none"
        strokeWidth="7"
      />
      {series(50).map((i) => (
        <use
          key={i}
          href="#petals"
          color={["#f39597", "#ffe2d0", "#c95065"][i % 3]}
          transform={
            "translate(" +
            (i < 35 ? 502 + ((i * 73) % 211) : 551 + ((i * 47) % 53)) +
            " " +
            (i < 35 ? (i * 19) % 53 : 51 + ((i * 13) % 78)) +
            ") scale(" +
            (0.24 + (i % 6) * 0.1) +
            ")"
          }
        />
      ))}
      {[646, 691].map((x, i) => (
        <g key={x} transform={"translate(" + x + " " + (110 - i * 30) + ")"}>
          <path d="M0 -85V49" stroke="#f2c17d" />
          <ellipse rx="17" ry="25" fill="#dc5c4d" stroke="#fdc77a" />
          <ellipse rx="8" ry="25" fill="#ffad63" />
          <path d="M-10 -24H10M-10 24H10" stroke="#5c3033" strokeWidth="6" />
        </g>
      ))}
      <path d="M0 265Q195 242 365 292T720 235V320H0" fill="#103932" />
      <rect width="250" height="320" fill="url(#fog)" />
      {plants.map((size, i) => (
        <g
          key={i}
          transform={
            "translate(" +
            (189 + (i * 505) / plants.length) +
            " " +
            (292 - 27 * Math.cos((i * 6) / plants.length)) +
            ")"
          }
        >
          <path
            d="M0 20Q-8 -15 3 -36M-1 -2Q-24 -4 -23 -20Q-9 -19 -1 -2M-1 6Q8 -16 21 -13Q16 0 -1 6"
            fill="#75a582"
            stroke="#a4bc82"
          />
          <g transform={"translate(3 -36) scale(" + (size || 0.26) + ")"}>
            {size ? (
              <use
                className="bloom"
                href="#petals"
                color={["#ff9996", "#ffce88", "#f8d6cc"][i % 3]}
              />
            ) : (
              <ellipse cy="-6" rx="10" ry="18" fill="#ffdea3" />
            )}
          </g>
        </g>
      ))}
      {series(9).map((i) => (
        <ellipse
          key={i}
          className="float"
          cx={280 + i * 53}
          cy="0"
          rx="5"
          ry="2"
          fill="#ffbcb4"
          style={{ animationDelay: -i * 1.7 + "s" }}
        />
      ))}
    </svg>
  );
}
export function Keepsake({ open, today }) {
  const { db } = useContext(Store),
    [index, pick] = useState(-1);
  const album = (db.album || []).filter((item) => item.day <= today);
  const item = album[index];
  const [idea, setIdea] = useState(-1);
  const ideas = [
    "Record a 30-second message for graduation day.",
    "Photograph a colour you love on your walk.",
    "Draw your desk exactly as it looks today.",
    "Tell a friend one thing you admire about them.",
    "Sing a verse of a favourite song.",
    "Write a sentence in English about something you noticed.",
    "Take a picture of the sky and name its colour.",
  ];
  return (
    <>
      <button
        className="draw"
        onClick={() => {
          if (album.length)
            pick(
              (index + 1 + Math.floor(Math.random() * (album.length - 1))) %
                album.length,
            );
          else setIdea((idea + 1) % ideas.length);
        }}
      >
        {album.length ? "✧ Rediscover a memory" : "✧ Draw a little adventure"}
      </button>
      {(item || idea >= 0) && (
        <div className="keepsake">
          {item?.photos[0] && <img alt="A saved memory" src={item.photos[0]} />}
          <div>
            <small>{item ? label(item.day) : "A moment for yourself"}</small>
            <p>{item ? item.story : ideas[idea]}</p>
            <button onClick={() => open(item?.day || today)}>
              {item ? "Revisit this day" : "Capture it today"} →
            </button>{" "}
            <button
              onClick={() => {
                pick(-1);
                setIdea(-1);
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
export function Focus({ day }) {
  const { db, change } = useContext(Store),
    [index, choose] = useState(0);
  const key = "extra" + day,
    extra = db[key] || [];
  const tasks = groups(db, day)
    .flatMap(([, , list], i) =>
      list.map((text, j) => ({ text, id: day + "d" + i + j })),
    )
    .filter((t) => !db[t.id]);
  extra.forEach((t, i) => {
    if (!t.done) tasks.push({ text: t.text, i });
  });
  const current = tasks[index % tasks.length];
  return (
    <article className="focus">
      <small>One thing at a time</small>
      <h2>{current?.text || "All done. Enjoy your evening."}</h2>
      {current && (
        <>
          <button
            className="primary"
            onClick={() =>
              change(
                current.id
                  ? { [current.id]: true }
                  : {
                      [key]: extra.map((x, j) =>
                        j === current.i ? { ...x, done: true } : x,
                      ),
                    },
              )
            }
          >
            Done · grow a flower
          </button>{" "}
          {tasks.length > 1 && (
            <button onClick={() => choose(index + 1)}>Something else</button>
          )}
        </>
      )}
    </article>
  );
}
