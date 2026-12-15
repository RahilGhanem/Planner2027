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
  assert.deepEqual(stats(db, day), { done: 2, total: 12 });
  assert.deepEqual(stats(db, "2027-01-02"), { done: 0, total: 16 });
});
test("memorization order", () => {
  assert.equal(verses.length, 1648);
  assert.deepEqual(verses[83], ["Fatir", 35, 1]);
  assert.deepEqual(verses.at(-1), ["Al-Kahf", 18, 110]);
});
