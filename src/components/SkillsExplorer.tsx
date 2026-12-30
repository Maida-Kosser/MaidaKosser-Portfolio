"use client";

import { useState } from "react";

const groups = [
  { name: "Frontend", items: ["React.js", "JavaScript", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS", "TypeScript"] },
  { name: "Backend", items: ["Node.js", "Express.js", "PHP"] },
  { name: "Database", items: ["MongoDB", "MySQL", "Firebase", "SQLite"] },
  { name: "Mobile", items: ["React Native", "Expo"] },
  { name: "Programming", items: ["Java", "Python"] },
  { name: "Tools", items: ["Git", "GitHub", "SourceTree", "Figma", "Canva", "Jira", "Zephyr", "Postman"] },
  { name: "Software Engineering", items: ["REST API integration", "SDLC", "STLC", "Agile methodologies", "Manual testing", "Test case design", "Bug reporting", "SRS documentation", "UML diagrams"] },
];

export function SkillsExplorer() {
  const [active, setActive] = useState("All");
  const visible = groups.filter((group) => active === "All" || group.name === active);
  return <section className="skill-explorer" id="skills">
    <div className="skill-heading"><div><h2>Skills &amp; technologies.</h2><p>From interfaces to APIs, data and software quality.</p></div></div>
    <h3 className="stack-heading">Core stack · MERN</h3>
    <div className="mern-stack" aria-label="Core MERN stack">
      {["MongoDB", "Express.js", "React.js", "Node.js"].map((tech, i) => <div key={tech}><span aria-hidden="true">{"MERN"[i]}</span><strong>{tech}</strong></div>)}
    </div>
    <h3 className="stack-heading">Additional full-stack development</h3>
    <div className="secondary-stack"><div><strong>PHP</strong><span>Server-side application logic</span></div><div><strong>MySQL</strong><span>Relational database</span></div><div><strong>HTML, CSS &amp; JavaScript</strong><span>Responsive web interfaces</span></div></div>
    <div className="skill-filters" aria-label="Filter skill category">{["All", ...groups.map((group) => group.name)].map((name) => <button type="button" key={name} aria-pressed={active === name} onClick={() => setActive(name)}>{name}</button>)}</div>
    <div className="skill-group-grid" aria-live="polite">{visible.map((group) => <article key={group.name}><h3>{group.name}</h3><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>
  </section>;
}
