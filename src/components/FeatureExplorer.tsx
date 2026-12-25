"use client";

import Image from "next/image";
import { useState } from "react";
import { ScreenshotViewer } from "@/components/ScreenshotViewer";
import type { Feature } from "@/content/feature-stories";

export function FeatureExplorer({ name, features }: { name: string; features: Feature[] }) {
  const [selected,setSelected]=useState(0);
  const [shotIndex,setShotIndex]=useState(0);
  const feature=features[selected];
  const shot=feature.shots?.[shotIndex];
  return <section className="feature-explorer" aria-label={`${name} implementation walkthrough`}>
    <div className="feature-heading"><div><p className="kicker">IMPLEMENTATION / PRODUCT EXPERIENCE</p><h2>Explore what the application does.</h2></div><p>Choose a feature to see the user workflow and the engineering behind it.</p></div>
    <div className="feature-layout"><div className="feature-selector" aria-label="Application features">{features.map((item,index)=><button key={item.title} type="button" aria-pressed={selected===index} onClick={()=>{setSelected(index);setShotIndex(0);}}><span>{String(index+1).padStart(2,"0")}</span>{item.title}<span aria-hidden="true">↗</span></button>)}</div>
      <article className="feature-panel" key={feature.title} aria-live="polite"><div className="feature-content"><h3>{feature.title}</h3><p>{feature.description}</p><h4>How it works</h4><ol className="feature-flow">{feature.flow.map((step,i)=><li key={step}><span>{i+1}</span>{step}</li>)}</ol><h4>Engineering approach</h4><p>{feature.engineering}</p></div>
      {shot && <div className="feature-evidence">{feature.shots!.length>1&&<div className="capture-tabs" aria-label="Select screen">{feature.shots!.map((s,i)=><button key={s.alt} type="button" aria-pressed={shotIndex===i} onClick={()=>setShotIndex(i)}>{s.caption??s.alt}</button>)}</div>}<figure><Image key={shot.alt} src={shot.src} alt={shot.alt} sizes="(max-width: 60rem) 90vw, 55vw"/><figcaption>{shot.caption??shot.alt}</figcaption><ScreenshotViewer shots={feature.shots!} index={shotIndex}/></figure></div>}
      </article>
    </div>
  </section>;
}
