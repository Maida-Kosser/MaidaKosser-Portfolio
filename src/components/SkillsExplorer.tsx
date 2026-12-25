"use client";

import { useState } from "react";
const entries = [
  ["HTML", "Frontend", "Semantic structure and forms"], ["CSS", "Frontend", "Responsive layouts and motion"], ["JavaScript", "Frontend", "Interactive interfaces"], ["TypeScript", "Frontend", "Typed application code"], ["React", "Frontend", "Reusable web interfaces"], ["React Native", "Frontend", "Mobile screens and navigation"], ["Tailwind CSS", "Frontend", "Responsive interface styling"], ["Bootstrap", "Frontend", "Responsive components"],
  ["Node.js", "Backend & data", "Server-side JavaScript"], ["Express", "Backend & data", "API routes and middleware"], ["GraphQL", "Backend & data", "Queries and APIs"], ["MongoDB", "Backend & data", "Document data"], ["MySQL", "Backend & data", "Relational data"], ["SQLite", "Backend & data", "Local application data"], ["Firebase", "Backend & data", "App data and services"], ["Python", "Backend & data", "Data and classification projects"], ["PHP", "Backend & data", "Server-side development"], ["Java", "Backend & data", "Programming"],
  ["SourceTree", "Tools & design", "Git workflow"], ["Canva", "Tools & design", "Visual design"], ["Zephyr", "Tools & design", "Test management"], ["Manual testing", "Tools & design", "Test cases and bug reporting"], ["SRS & UML", "Tools & design", "Requirements and diagrams"], ["Agile, SDLC & STLC", "Tools & design", "Software development and testing workflows"], ["Figma", "Tools & design", "Wireframes and interface design"], ["Git", "Tools & design", "Version control"], ["GitHub", "Tools & design", "Code collaboration"], ["Postman", "Tools & design", "API testing"], ["Vercel", "Tools & design", "Preview and deployment"], ["VS Code", "Tools & design", "Development workspace"], ["Jira", "Tools & design", "Project tracking"], ["WordPress", "Tools & design", "Website building"], ["GitHub Actions", "Tools & design", "Automated workflows"], ["Streamlit", "Tools & design", "Interactive data apps"],
];
const categoryByName: Record<string, string> = {
  "React Native": "Mobile", "Node.js": "Backend", Express: "Backend", PHP: "Backend", GraphQL: "Backend",
  MongoDB: "Database", MySQL: "Database", SQLite: "Database", Firebase: "Database", Java: "Programming", Python: "Programming",
  "Manual testing": "Software engineering", "SRS & UML": "Software engineering", "Agile, SDLC & STLC": "Software engineering",
};
const skills = entries.map(([name, category, description]) => [name, categoryByName[name] ?? (category === "Tools & design" ? "Tools" : category), description]);
const filters = ["All", "Frontend", "Backend", "Database", "Mobile", "Programming", "Tools", "Software engineering"];
export function SkillsExplorer() {
  const [active, setActive] = useState("All");
  const [paused, setPaused] = useState(false);
  const visible = skills.filter((item) => active === "All" || item[1] === active);
  return <section className="skill-explorer" id="skills"><div className="skill-heading"><div><p className="kicker">MY TOOLKIT</p><h2>Skills & <em>technologies.</em></h2><p>From interfaces to APIs, data and the tools around the work.</p></div><button className="rail-toggle" type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? "Play tools animation" : "Pause tools animation"}</button></div><div className={`skill-rail ${paused ? "is-paused" : ""}`} aria-hidden="true"><div>{[...entries.slice(0, 12), ...entries.slice(0, 12)].map((item, i) => <span key={`${item[0]}-${i}`}>✳ {item[0]}</span>)}</div></div><div className="skill-filters" aria-label="Filter skills">{filters.map((filter) => <button type="button" key={filter} aria-pressed={active === filter} onClick={() => setActive(filter)}>{filter}<span>{filter === "All" ? skills.length : skills.filter((item) => item[1] === filter).length}</span></button>)}</div><div className="skill-results" aria-live="polite"><span className="sr">{visible.length} skills shown</span>{visible.map(([name, category, description]) => <article key={name}><span className="skill-symbol" aria-hidden="true">{name.slice(0, 2)}</span><div><small>{category}</small><h3>{name}</h3><p>{description}</p></div></article>)}</div></section>;
}
