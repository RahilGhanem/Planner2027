import React from "react";
export default function Icon({ index }) {
  const cell = index % 9;
  return (
    <span
      className="wishIcon charm"
      aria-hidden="true"
      style={{
        backgroundImage:
          "url(./" + (index < 9 ? "experiences" : "milestones") + ".webp)",
        backgroundPosition:
          (cell % 3) * 50 + "% " + Math.floor(cell / 3) * 50 + "%",
      }}
    />
  );
}
