"use client";

import { useState } from "react";

type Layer = { label: string; title: string; detail: string };

export function ProjectLayers({ layers }: { layers: Layer[] }) {
  const [active, setActive] = useState(0);
  return <section className="layers-section" aria-labelledby="layers-title"><div className="layers-heading"><p className="kicker">BEHIND THE SCREEN / EXPLORE THE LAYERS</p><h2 id="layers-title">A closer look at <em>the thinking.</em></h2><p>Choose a layer to explore the project from the problem to the technology.</p></div><div className="layers-board"><div className="layer-buttons" aria-label="Project layers">{layers.map((layer, i) => <button type="button" key={layer.label} aria-pressed={active === i} onClick={() => setActive(i)}><span>0{i + 1}</span>{layer.label}<span aria-hidden="true">↗</span></button>)}</div><div className="layer-paper" aria-live="polite" key={active}><span className="layer-number">0{active + 1} / 0{layers.length}</span><h3>{layers[active].title}</h3><p>{layers[active].detail}</p><span className="layer-stamp" aria-hidden="true">MK ✳</span></div></div></section>;
}
