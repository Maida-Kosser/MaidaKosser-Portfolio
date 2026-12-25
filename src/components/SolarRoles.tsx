"use client";

import { useState } from "react";
import Image from "next/image";
import { ScreenshotViewer } from "@/components/ScreenshotViewer";
import mobile from "@/assets/solar analyzer.png";
import adminDashboard from "@/assets/solar-dashboard-public.webp";
import adminLogin from "@/assets/solar-loginpage-public.webp";
import adminTariffs from "@/assets/solar-tariff-page-public.webp";
import adminAddOem from "@/assets/solar-add-oem-public.webp";
import oemLogin from "@/assets/solar-login-public.webp";
import oemUsers from "@/assets/solar-users-list-public.webp";
import oemDetails from "@/assets/solar-user-list-details-public.webp";

const captures = [
  [{ src: mobile, alt: "Mobile solar analyzer" }],
  [{ src: adminDashboard, alt: "Admin dashboard" }, { src: adminLogin, alt: "Admin sign-in" }, { src: adminTariffs, alt: "Tariff management" }, { src: adminAddOem, alt: "OEM onboarding form" }],
  [{ src: oemUsers, alt: "OEM system variant overview" }, { src: oemDetails, alt: "OEM variant analytics" }, { src: oemLogin, alt: "OEM sign-in" }],
];

const roles = [
  { name: "User", client: "Mobile application", stack: "React Native", detail: "Home users explore their solar production, battery information, billing and notifications.", credit: "My focus: mobile frontend, API integration assistance, testing and documentation." },
  { name: "Admin", client: "Admin portal", stack: "React.js", detail: "Administrators use a dedicated web portal to manage platform activity, configure tariffs and onboard OEM accounts.", credit: "Explore the administration features and their relationship to the shared platform." },
  { name: "OEM", client: "OEM portal", stack: "React.js", detail: "Equipment makers use a dedicated web portal to explore connected users and system variants.", credit: "Collaborative project: this portal is not presented as my personal work." },
];

export function SolarRoles() {
  const [active, setActive] = useState(0);
  const role = roles[active];
  const [capture, setCapture] = useState(0);
  const screen = captures[active][capture];
  return (
    <section className="solar-architecture" aria-labelledby="roles-heading">
      <div className="architecture-intro"><h2 id="roles-heading">Three interfaces. One system.</h2><p>Explore the logical relationship between SolarIQ’s mobile app, web portals and shared services. This is a system overview, not a deployment diagram.</p></div>
      <div className="architecture-board">
        <div className="architecture-clients" aria-label="Explore SolarIQ roles">
          {roles.map((item, i) => <button type="button" aria-pressed={active === i} key={item.name} onClick={() => { setActive(i); setCapture(0); }}><strong>{item.name}</strong><span>{item.client}</span><small>{item.stack}</small></button>)}
        </div>
        <div className="architecture-branches" aria-hidden="true"><span/><span/><span/></div>
        <div className="architecture-api"><strong>Shared REST API</strong><span>Node.js · Express.js</span></div>
        <div className="architecture-trunk" aria-hidden="true"/>
        <div className="architecture-data"><div><strong>MongoDB</strong><span>Application data</span></div><div><strong>Solar / IoT services</strong><span>Energy readings</span></div></div>
        <p className="architecture-note">All three clients connect to shared application and energy-data services.</p>
      </div>
      <div className="architecture-role" aria-live="polite"><h3>{role.client}</h3><p>{role.detail}</p><p className="architecture-credit">{role.credit}</p></div>
      <div className="role-capture">
        {captures[active].length > 1 && <div className="capture-tabs" aria-label="Select portal screenshot">{captures[active].map((shot, i) => <button type="button" key={shot.alt} aria-pressed={capture === i} onClick={() => setCapture(i)}>{shot.alt}</button>)}</div>}
        <figure><Image key={screen.alt} src={screen.src} alt={screen.alt} sizes="(max-width: 60rem) 95vw, 65rem" /><figcaption>{screen.alt} · Application screenshot</figcaption><ScreenshotViewer shots={captures[active]} index={capture} /></figure>
      </div>
    </section>
  );
}
