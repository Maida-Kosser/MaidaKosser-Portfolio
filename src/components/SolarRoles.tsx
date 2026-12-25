"use client";

import { useState } from "react";

const roles = [
  { name: "Home user", title: "Understand the energy system", description: "The mobile app brings solar production, battery information and estimated billing into one place." },
  { name: "Administrator", title: "Manage the platform", description: "The admin portal provides views for users, equipment makers and tariff information." },
  { name: "Equipment maker", title: "Explore connected users", description: "The OEM portal presents an overview of users and their system variants." },
];

export function SolarRoles() {
  const [active, setActive] = useState(0);
  return <section className="solar-roles" aria-labelledby="roles-heading">
    <p className="kicker">ONE SYSTEM / THREE PERSPECTIVES</p>
    <h2 id="roles-heading">A platform with <em>different users.</em></h2>
    <p>Choose a role to explore the relationship between the mobile app and the web portals.</p>
    <div className="solar-roles-grid">
      <div className="solar-role-buttons" aria-label="SolarIQ roles">{roles.map((role, index) => <button key={role.name} type="button" aria-pressed={active === index} onClick={() => setActive(index)}><span>0{index + 1}</span>{role.name}</button>)}</div>
      <div className="solar-role-detail" aria-live="polite"><span className="kicker">{roles[active].name}</span><h3>{roles[active].title}</h3><p>{roles[active].description}</p><p>Mobile app / web portals → shared API → data</p></div>
    </div>
    <p className="solar-role-credit">My focus was the mobile frontend, with testing, documentation and API integration assistance. Backend and IoT development were collaborative team work.</p>
  </section>;
}
