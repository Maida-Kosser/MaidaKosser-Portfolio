"use client";

import Image from "next/image";
import { useState } from "react";
import { ScreenshotViewer } from "@/components/ScreenshotViewer";
import { projects } from "@/content/portfolio";

const screens = projects.find((project) => project.slug === "solariq")!.screens!;
const modules = [
  { name: "Solar monitoring & reports", description: "Select a reporting period and compare solar production with consumption in the chart. The mobile interface brings the readings into a single view.", shots: [0] },
  { name: "Battery analytics", description: "Review battery health, cycles and operating readings. The interface presents the analytics returned by the shared backend.", shots: [1] },
  { name: "NEPRA Time-of-Use billing", description: "Review estimated Time-of-Use charges and meter-reading history; the mobile UI presents billing information driven by tariff configuration.", shots: [2] },
  { name: "Installer Analyzer", description: "Choose a sizing approach: enter desired system capacity directly or provide load details to explore a recommendation.", shots: [3, 4, 5] },
  { name: "Satellite roof analysis", description: "Define roof boundaries for installation recommendations.", shots: [6] },
  { name: "Chatbot", description: "Conversational support through a pre-trained model.", shots: [7] },
  { name: "Notifications", description: "Alerts and system updates.", shots: [8] },
  { name: "Optimization tips", description: "Guidance on improving solar energy use.", shots: [9] },
  { name: "Device management", description: "Review connected inverters, batteries and synchronization status.", shots: [10] },
  { name: "App launch", description: "The SolarIQ mobile application entry screen.", shots: [11] },
];

export function SolarScreenExplorer() {
  const [selected, setSelected] = useState(0);
  const [activeShot, setActiveShot] = useState(0);
  const selectedModule = modules[selected];
  const screen = screens[selectedModule.shots[activeShot]];
  return (
    <section className="screen-explorer module-explorer" aria-labelledby="explorer-title">
      <div className="explorer-intro"><h2 id="explorer-title">Explore the modules.</h2><p>Choose a module to see its purpose and actual application screenshots.</p>
        <div className="explorer-controls" aria-label="SolarIQ modules">{modules.map((item, i) => <button key={item.name} type="button" aria-pressed={selected === i} onClick={() => { setSelected(i); setActiveShot(0); }}><span>{String(i + 1).padStart(2, "0")}</span>{item.name}<span aria-hidden="true">→</span></button>)}</div>
      </div>
      <div className="module-detail" aria-live="polite">
        <h3>{selectedModule.name}</h3><p>{selectedModule.description}</p>
        {selectedModule.shots.length > 1 && <div className="capture-tabs" aria-label="Choose a screen">{selectedModule.shots.map((index, i) => <button key={index} type="button" aria-pressed={activeShot === i} onClick={() => setActiveShot(i)}>{screens[index].caption}</button>)}</div>}
        <figure className="explorer-display"><Image key={screen.alt} src={screen.src} alt={screen.alt} sizes="(max-width: 60rem) 70vw, 24rem" /><figcaption>{screen.caption} · Application screenshot</figcaption><ScreenshotViewer shots={screens} index={selectedModule.shots[activeShot]} /></figure>
      </div>
    </section>
  );
}
