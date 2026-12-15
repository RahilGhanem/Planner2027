import React, { useContext } from "react";
import { Store, Note } from "./Fields";
import Icon from "./Icons";
const first = [
  "Try crevettes (shrimp)",
  "Go to the cinema",
  "Spend a day by the sea",
  "Plant something and give it a name",
  "Cook a meal for someone",
  "Try something outside Algeria",
  "Attend a hackathon",
  "Speak at a conference",
];
const future = [
  "Prepare a remote-work CV and portfolio",
  "Land an online job",
  "Choose a driving school",
  "Study the highway code",
  "Practice with an instructor",
  "Earn my driving licence",
  "Defend EquiAI",
  "Graduate in July",
  "Publish a peer-reviewed paper",
];
const sections = [
  ["first", "Experiences", first],
  ["future", "My next chapter", future],
];
export default function Firsts() {
  const { db, change } = useContext(Store);
  const count = sections.reduce(
    (n, [key, , items]) => n + items.filter((_, i) => db[key + i]).length,
    0,
  );
  return (
    <section className="vision">
      <div className="cover">
        <small>2027 · Vision board</small>
        <h1>My firsts</h1>
        <p>Choose a picture when you’ve lived that moment.</p>
        <strong aria-live="polite">{count} of 17 collected</strong>{" "}
        <progress max="17" value={count} />
      </div>
      {sections.map(([key, title, items]) => (
        <section key={key}>
          <h2>{title}</h2>
          <div className="tiles">
            {items.map((text, i) => {
              const id = key + i,
                index = i + (key === "first" ? 0 : 8);
              return (
                <button
                  className="wish"
                  key={id}
                  aria-pressed={!!db[id]}
                  onClick={() => change({ [id]: !db[id] })}
                >
                  <span className="seal" aria-hidden="true">
                    {db[id] ? "✓" : String(index + 1).padStart(2, "0")}
                  </span>
                  <Icon index={index} />
                  <span>{text}</span>
                  {db[id] && (
                    <span className="confetti" aria-hidden="true">
                      ✦　✿　✧
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>
      ))}
      <div className="grid">
        <article>
          <h2>My plant diary</h2>
          <Note
            id="plant"
            hint="Plant name, light, watering and growth notes"
          />
        </article>
        <article>
          <h2>More dreams</h2>
          <Note id="futureNotes" hint="Dreams I want to add" />
        </article>
      </div>
    </section>
  );
}
