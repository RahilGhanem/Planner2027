import React from "react";
const gold = "#ffc367",
  red = "#ed7060",
  jade = "#419486",
  ink = "#263e49",
  paper = "#fff4d3",
  pink = "#f4a09e";
const dot = (x, y, r, fill) => <circle cx={x} cy={y} r={r} fill={fill} />;
const box = (x, y, w, h, fill, r = 4) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} />
);
const lines = (d, stroke = ink) => <path d={d} stroke={stroke} fill="none" />;
const car = (
  <>
    {box(22, 50, 76, 29, red, 10)}
    <path d="M31 50L42 31H76L90 50Z" fill={paper} />
    {lines("M60 32V50")}
    {dot(39, 78, 9, ink)}
    {dot(82, 78, 9, ink)}
    {dot(39, 78, 4, paper)}
    {dot(82, 78, 4, paper)}
    {box(83, 56, 13, 8, gold)}
  </>
);
const book = (
  <>
    <path fill={jade} d="M15 30H105V86H15Z" />
    <path
      fill={paper}
      d="M60 34Q40 23 20 25V78Q40 75 60 85Q80 75 100 78V25Q80 23 60 34Z"
    />
    {lines(
      "M60 34V84M28 42L50 46M28 52L50 56M28 62L48 66M70 46L92 42M70 56L92 52M70 66L88 62",
    )}
  </>
);
const pc = (
  <>
    {box(22, 26, 76, 52, ink)}
    {box(28, 32, 64, 38, "#99d9c8")}
    <path fill={paper} d="M22 76H98L108 85H12Z" />
  </>
);
const drawings = [
  <g className="swim">
    <path
      fill={red}
      d="M30 42Q70 10 94 46Q113 78 69 85L68 68Q95 51 48 60L21 53Z"
    />
    <path d="M69 78Q50 54 39 72L53 79Q35 85 48 94Q66 94 69 78" fill={pink} />
    {lines(
      "M50 34Q20 2 13 29M47 37Q9 16 7 48M56 30L61 57M74 29L71 57M90 39L79 61M97 57L77 65M41 59L31 68M52 60L44 68",
      paper,
    )}
    {dot(39, 44, 4, ink)}
  </g>,
  <>
    {box(21, 39, 78, 48, ink)}
    <g className="clap">
      <path fill={paper} d="M21 39L18 26L94 10L97 23Z" />
      {lines("M29 24L40 35M50 20L61 31M71 16L82 27")}
    </g>
    {lines("M22 49H98M31 39L42 49M53 39L64 49M75 39L86 49", paper)}
    <path fill={gold} d="M54 57L73 67L54 78Z" />
  </>,
  <>
    {dot(78, 32, 18, gold)}
    <path d="M12 77Q60 48 109 79L94 88H22Z" fill="#ebba74" />
    <g className="wave">
      <path
        d="M8 57Q20 68 34 57T60 57T86 57T112 57V73Q88 64 60 74T8 74Z"
        fill="#53b7be"
      />
      {lines("M18 65Q28 70 39 64M71 66Q80 60 90 66", paper)}
    </g>
    {lines("M31 77L43 38")}
    <path d="M16 39Q47 4 72 49Z" fill={red} />
  </>,
  <>
    <g className="grow">
      <path
        fill={jade}
        d="M60 59Q63 19 26 23Q27 55 60 49Q57 12 95 14Q96 42 61 44Z"
      />
      {lines("M60 60L60 42L82 25M60 50L39 33")}
    </g>
    <path fill={red} d="M34 57H86L78 91H42Z" />
    {box(29, 52, 62, 11, gold)}
    {dot(60, 76, 6, paper)}
  </>,
  <>
    <g className="steam">
      {lines("M43 36Q34 29 43 19M60 31Q51 24 60 14M77 36Q68 29 77 19")}
    </g>
    {box(12, 54, 96, 9, gold)}
    {box(26, 48, 68, 39, red, 12)}
    <path fill={paper} d="M22 51Q60 20 98 51Z" />
    {box(51, 32, 18, 7, ink)}
    {lines("M33 62V72Q33 79 43 79", paper)}
  </>,
  <>
    {dot(58, 57, 37, "#7dbfbb")}
    <path
      d="M25 40L50 22L67 30L50 44L56 54L68 66L52 86L43 62L32 60Z"
      fill={jade}
    />
    <path
      className="fly"
      d="M54 54L71 42L54 25L61 20L84 33Q113 12 103 30L91 42L94 64L88 68L78 48L63 58Z"
      fill={paper}
    />
  </>,
  <>
    {pc}
    <g className="blink">
      {lines("M48 42L37 51L48 59M72 42L83 51L72 59M64 39L56 63")}
    </g>
  </>,
  <>
    {box(44, 14, 32, 48, red, 16)}
    {lines(
      "M34 42V48A26 26 0 0 0 86 48V42M60 74V88M43 88H77M45 31H54M45 40H54M66 31H75M66 40H75",
    )}
    <g className="blink">
      {lines("M22 25L31 30M90 31L100 24M92 39H105M15 39H28")}
    </g>
  </>,
  <>
    {box(19, 32, 82, 52, red)}
    {box(45, 21, 30, 12, gold)}
    {box(37, 16, 48, 58, paper)}
    {dot(61, 30, 7, jade)}
    {lines("M48 44H74M48 54H74M48 64H66")}
  </>,
  <>
    {pc}
    <g className="grow">
      {dot(60, 49, 17, gold)}
      {lines("M51 49L58 56L70 42")}
    </g>
  </>,
  <>
    {car}
    {box(49, 14, 22, 18, paper)}
    {lines("M57 18V27H64", red)}
  </>,
  <>
    {book}
    <g className="blink">
      {dot(84, 34, 16, red)}
      {box(73, 30, 22, 7, paper, 1)}
    </g>
  </>,
  <>
    <g className="wave">{car}</g>
    {lines("M12 88H108M10 58H17M4 67H15")}
  </>,
  <>
    {box(14, 25, 92, 58, jade, 8)}
    {box(21, 32, 78, 44, paper)}
    {dot(40, 47, 9, pink)}
    <path fill={jade} d="M26 70Q39 43 54 70Z" />
    {lines("M62 43H91M62 53H91M62 63H77")}
  </>,
  <>
    {box(16, 19, 88, 57, paper)}
    {lines("M60 76V89M41 89H79M27 60L40 43L54 52L68 33", jade)}
    <path fill={gold} d="M78 34L84 23L90 35Q106 42 89 64L74 59L80 48L66 47Z" />
  </>,
  <g className="swim">
    <path fill={ink} d="M29 45V67Q60 89 91 67V45Z" />
    <path fill={jade} d="M7 40L60 17L113 40L60 61Z" />
    {lines("M60 40L97 52V74", gold)}
    {dot(97, 75, 5, gold)}
  </g>,
  <>
    {book}
    <path
      className="grow"
      d="M57 69Q65 16 105 10L92 38L81 40L83 47Z"
      fill={red}
    />
    {lines("M47 80L91 28")}
  </>,
  <g>
    <path fill="#6396a8" d="M6 83L46 23L63 46L80 18L115 83Z" />
    <path
      fill="white"
      d="M26 53L46 23L59 41L48 38L43 47L37 43ZM61 49L80 18L99 53L83 44L77 51L71 45Z"
    />
    <path fill="#fff" d="M5 80Q39 67 66 80T115 79L103 94H18Z" />
    <path fill={jade} d="M32 40L20 60H26L14 76H49L37 60H43Z" />
    <g fill="white" stroke="#90bcca" strokeWidth="1">
      {[12, 31, 57, 70, 95, 107].map((x, i) => (
        <circle
          className="snowflake"
          key={i}
          cx={x}
          cy={10 + (i % 3) * 9}
          r="3"
          style={{ animationDelay: -i * 0.6 + "s" }}
        />
      ))}
    </g>
  </g>,
];
export default function Icon({ index }) {
  return (
    <svg
      aria-hidden="true"
      className="wishIcon"
      viewBox="0 0 120 105"
      fill="none"
      stroke={ink}
      strokeWidth="2.6"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <circle
        cx="60"
        cy="52"
        r="50"
        fill="#fff9e7"
        opacity=".58"
        stroke="none"
      />
      <ellipse
        cx="60"
        cy="91"
        rx="36"
        ry="4"
        fill="#4a3230"
        opacity=".14"
        stroke="none"
      />
      <g className="hoverArt">{drawings[index]}</g>
      <path
        className="glint"
        d="M13 15V27M7 21H19M103 76V88M97 82H109"
        stroke="#ba762d"
      />
    </svg>
  );
}
