export const iso = (d) =>
  [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
export const counts = [
  83, 45, 54, 73, 30, 34, 60, 69, 88, 93, 227, 77, 64, 118, 78, 112, 135, 98,
  110,
];
export const names =
  "Ya-Sin|Fatir|Saba|Al-Ahzab|As-Sajdah|Luqman|Ar-Rum|Al-Ankabut|Al-Qasas|An-Naml|Ash-Shu‘ara|Al-Furqan|An-Nur|Al-Mu’minun|Al-Hajj|Al-Anbiya|Ta-Ha|Maryam|Al-Kahf".split(
    "|",
  );
export const verses = counts.flatMap((n, i) =>
  Array.from({ length: n }, (_, j) => [names[i], 36 - i, j + 1]),
);
export const prompts = [
  "Explain one EquiAI result to a horse owner.",
  "Open with a real care question. Why does it matter?",
  "Draw your pipeline and explain each arrow.",
  "Compare two retrieval methods with one example.",
  "Defend your sample size and explain uncertainty.",
  "Answer a difficult question without slides.",
  "Give your closing argument in 60 seconds.",
];
export const questions = [
  "Tell me about a time you led a team under pressure.",
  "How would you detect data leakage?",
  "Why might a higher retrieval score hurt answer quality?",
  "How would you monitor a deployed model?",
  "Describe a failed experiment and your next step.",
  "When would you prefer precision over recall?",
  "How would you evaluate Arabic and English fairly?",
  "What trade-off did you make in your last hackathon?",
];
export const ideas = [
  "Explore a garden and draw a leaf",
  "Cook a new regional dish",
  "Take a photo walk by the sea",
  "Try a pottery class",
  "Visit a museum with a friend",
  "Celebrate your defence with a picnic",
  "Take a graduation day trip",
  "Explore a new town by train",
  "Join a language exchange",
  "Attend a science talk",
  "Try a creative workshop",
  "Make a yearbook of your favourite firsts",
];
export const projects = [
  "Arabic search demo",
  "Horse pose visualizer",
  "Citation checker",
  "Forecast explorer",
  "Speech pace coach",
  "Flashcard generator",
  "Image similarity search",
  "Study recommender",
  "Plant photo journal",
  "Multilingual FAQ search",
  "Paper topic mapper",
  "Recipe matcher",
];
export function gym(day) {
  const offset = (Date.parse(day) - Date.UTC(2027, 0, 1)) / 86400000;
  if (!Number.isInteger(offset) || offset % 2) return null;
  return ["Legs · quads", "Legs · glutes", "Back", "Legs · hamstrings"][
    (((offset / 2) % 4) + 4) % 4
  ];
}
export function groups(db, day) {
  return [
    [
      "01 · Morning",
      "Begin gently",
      [
        "Brush my hair after waking",
        "Morning adhkar",
        "Memorize Quran or revise from memory",
      ],
    ],
    [
      "02 · Prayer",
      "Five prayers",
      db["pause" + day] ? [] : ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"],
    ],
    [
      "03 · Focus",
      "Build my future",
      [
        "EquiAI · 4 hours 30 minutes",
        "English · 2 hours of active practice",
        "Present in English · record 3 minutes",
        "PhD preparation · 20 minutes",
        ...(gym(day) ? ["Gym before dinner · " + gym(day)] : []),
      ],
    ],
    [
      "04 · Night",
      "Before sleep",
      [
        "Evening adhkar",
        "Read two pages of the Quran",
        "Brush my hair",
        "Brush my teeth",
        "Write something today",
      ],
    ],
  ];
}
export const months = Array.from({ length: 12 }, (_, i) =>
  Array.from({ length: new Date(2027, i + 1, 0).getDate() }, (_, j) =>
    iso(new Date(2027, i, j + 1)),
  ),
);
export const dateOf = (day) => new Date(day + "T12:00:00");
export const label = (day) =>
  dateOf(day).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
export function stats(db, day) {
  const keys = groups(db, day).flatMap(([, , list], j) =>
    list.map((_, k) => day + "d" + j + k),
  );
  const extra = db["extra" + day] || [];
  const done =
    keys.filter((k) => db[k]).length + extra.filter((t) => t.done).length;
  return { done, total: keys.length + extra.length };
}

// Explicit checks override the completed passages inferred from older backups.
export function surahDates(db) {
  const logs = Object.entries(db)
    .filter(([k]) => k.startsWith("ayah:"))
    .sort(([a], [b]) => a.localeCompare(b));
  let end = 0;
  return counts.map((n, i) => {
    end += n;
    const key = "surah:" + (36 - i);
    if (Object.hasOwn(db, key)) return db[key];
    let read = 0;
    return (
      logs.find(([, amount]) => (read += amount) >= end)?.[0].slice(5) || ""
    );
  });
}
