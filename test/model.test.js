import test from "node:test";
import assert from "node:assert/strict";
import { months, stats, dateOf, verses } from "../src/model.js";
test("2027 dates in local time", () => {
  assert.equal(new Set(months.flat()).size, 365);
  assert.equal(dateOf(months[0][0]).getDay(), 5);
  assert.equal(months[1].at(-1), "2027-02-28");
  assert.equal(months[11].at(-1), "2027-12-31");
});
test("optional prayers, daily boundaries and personal tasks", () => {
  const day = "2027-01-01";
  const db = {
    ["optional" + day + "0"]: true,
    ["pause" + day]: true,
    [day + "d00"]: true,
    ["extra" + day]: [{ text: "Read", done: true }],
  };
  assert.deepEqual(stats(db, day), { done: 2, total: 14 });
  assert.deepEqual(stats(db, "2027-01-02"), { done: 0, total: 17 });
});
test("memorization order", () => {
  assert.equal(verses.length, 1648);
  assert.deepEqual(verses[83], ["Fatir", 35, 1]);
  assert.deepEqual(verses.at(-1), ["Al-Kahf", 18, 110]);
});
import { surahDates } from "../src/model.js";
test("legacy passages and explicit surah edits", () => {
  const db = { "ayah:2027-01-01": 82, "ayah:2027-01-02": 2 };
  assert.deepEqual(surahDates(db).filter(Boolean), ["2027-01-02"]);
  db["surah:36"] = "";
  db["surah:18"] = "2027-02-01";
  assert.deepEqual(surahDates(db).filter(Boolean), ["2027-02-01"]);
});
import { quotes, dailyQuote } from "../src/quotes.js";
test("one distinct quote for each local day of 2027", () => {
  assert.equal(quotes.length, 365);
  assert.equal(
    new Set(months.flat().map((d) => dailyQuote(dateOf(d)))).size,
    365,
  );
});
import { gym } from "../src/model.js";
test("three leg days and one back session every eight days", () => {
  const days = months.flat();
  assert.equal(days.filter(gym).length, 183);
  for (let i = 0; i < days.length; i++)
    assert.equal(!!gym(days[i]), i % 2 === 0);
  for (let i = 0; i + 8 <= days.length; i += 8) {
    const sessions = days
      .slice(i, i + 8)
      .map(gym)
      .filter(Boolean);
    assert.equal(sessions.filter((x) => x.startsWith("Legs")).length, 3);
    assert.equal(sessions.filter((x) => x === "Back").length, 1);
  }
});
