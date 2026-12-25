"use client";

import Image from "next/image";
import { useState } from "react";
import { projects } from "@/content/portfolio";

const screens = projects.find((project) => project.slug === "solariq")!.screens!;
const labels = ["Energy flow", "Insights", "Battery", "Bill estimate"];

export function SolarScreenExplorer() {
  const [selected, setSelected] = useState(0);
  const screen = screens[selected];
  return <section className="screen-explorer" aria-labelledby="explorer-title"><div className="explorer-intro"><p className="kicker">A CLOSER LOOK / REAL APP SCREENS</p><h2 id="explorer-title">Four questions, <em>one app.</em></h2><p>Explore the mobile screens I built for SolarIQ. Select a view to see how the interface brings each part of the system into focus.</p><div className="explorer-controls" aria-label="SolarIQ screens">{labels.map((label, i) => <button key={label} type="button" aria-pressed={selected === i} onClick={() => setSelected(i)}><span>{String(i + 1).padStart(2, "0")}</span>{label}<span aria-hidden="true">↗</span></button>)}</div></div><figure className="explorer-display"><Image key={screen.alt} src={screen.src} alt={screen.alt} sizes="(max-width: 60rem) 70vw, 24rem" /><figcaption><span>0{selected + 1} / 04</span>{screen.caption}</figcaption></figure></section>;
}
