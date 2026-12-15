import React, { createContext, useContext } from "react";
export const Store = createContext();
export function Check({ id, text }) {
  const { db, change } = useContext(Store);
  return (
    <label>
      <input
        type="checkbox"
        checked={!!db[id]}
        onChange={(e) => change({ [id]: e.target.checked })}
      />
      <span>{text}</span>
    </label>
  );
}
export function Checks({ prefix, list }) {
  return list.map((text, i) => <Check key={i} id={prefix + i} text={text} />);
}
export function Note({ id, hint }) {
  const { db, change } = useContext(Store);
  return (
    <textarea
      placeholder={hint}
      aria-label={hint}
      value={db[id] || ""}
      onChange={(e) => change({ [id]: e.target.value })}
    />
  );
}
