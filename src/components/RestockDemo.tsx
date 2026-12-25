"use client";
import { useState } from "react";
import { restockItems } from "@/content/portfolio";

export function RestockDemo() {
  const [level, setLevel] = useState(5);
  return (
    <div className="rule">
      <div>
        <h3>When is “low” low enough?</h3>
        <p>A restock alert is only useful if it goes off at the right number. Move the level and see which of the dashboard’s sample items get flagged. This is an illustration, not the store’s own rule.</p>
        <label htmlFor="level">
          Warn me at <output htmlFor="level">{level}</output> left or fewer
        </label>
        <input id="level" type="range" min={0} max={8} value={level} onChange={(e) => setLevel(Number(e.target.value))} />
      </div>
      <ul>
        {restockItems.map(([name, left]) => {
          const state = left === 0 ? "out" : left <= level ? "low" : "fine";
          return (
            <li key={name} className={state}>
              <span>{name}</span>
              <b>{left}</b>
              <span>{{ out: "Out of stock", low: "Low stock", fine: "Fine for now" }[state]}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
