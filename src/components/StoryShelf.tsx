"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ReceiptDemo, PhishingDemo } from "@/components/ProjectDemos";
import { ProjectWorkflow } from "@/components/ProjectWorkflow";
import { projects } from "@/content/portfolio";

const narratives = [
  { slug: "solariq", label: "Solar at home", scene: "A home with solar has a lot to keep track of.", story: "SolarIQ brings energy flow, battery health and the bill into one mobile experience. I implemented the mobile frontend, building screens that help people read their system at a glance.", role: "MOBILE FRONTEND", detail: "React Native · Expo · TypeScript" },
  { slug: "matchmaking", label: "Connect with people", scene: "Discovery and communication should work together.", story: "I built a PHP and MySQL platform with member profiles, search, messaging, membership rules and an admin workspace. The subscription lifecycle is simulated, with no real charges.", role: "FULL-STACK DEVELOPMENT", detail: "PHP · MySQL · JavaScript" },
  { slug: "555-management-system", label: "Keeping track", scene: "A parts business needs a clearer view of stock.", story: "Working with another developer, I build interfaces for orders, payments and printable receipts, with layouts that work on a phone.", role: "FRONTEND DEVELOPMENT", detail: "React · TypeScript · Tailwind CSS" },
  { slug: "store", label: "A day at the shop", scene: "A shop owner starts the day with questions.", story: "What is running low? Which payments are still due? I’m building a store dashboard that brings stock, sales and customer balances together in one place.", role: "DESIGN & DEVELOPMENT · IN PROGRESS", detail: "React · TypeScript · IndexedDB" },
  { slug: "phishing-detection", label: "Check a link", scene: "A suspicious link needs a clear answer.", story: "The phishing detection project connects a React interface to a Flask classifier API. Try a small local-only demonstration of the URL input and feedback flow.", role: "WEB INTERFACE & API", detail: "React · Flask · Python" },
  { slug: "point-of-sale", label: "At the checkout", scene: "A sale should feel simple from start to receipt.", story: "I began with requirements and Figma wireframes, then built a checkout flow with product search, inventory and receipts for a retail point-of-sale project.", role: "REQUIREMENTS, DESIGN & DEVELOPMENT", detail: "JavaScript · PHP · MySQL" },
];

export function StoryShelf() {
  const [current, setCurrent] = useState(0);
  const story = narratives[current];
  const project = projects.find((item) => item.slug === story.slug)!;
  return <section className="story-shelf" id="stories" aria-labelledby="stories-title"><div className="story-heading"><div><p className="kicker">INSIDE THE STUDIO / CHOOSE A PROJECT</p><h2 id="stories-title">Every screen has<br /><em>a story.</em></h2></div><p>Pick a story to see what I built, who it helps and the thinking behind the interface.</p></div><div className="story-selector" aria-label="Choose a project story">{narratives.map((item, index) => <button key={item.slug} type="button" aria-pressed={current === index} onClick={() => setCurrent(index)}><span>0{index + 1}</span>{item.label}</button>)}</div><article className="story-stage" aria-live="polite"><div className="story-copy" key={story.slug}><p className="kicker">{story.role}</p><h3>{story.scene}</h3><p>{story.story}</p><p className="story-tools">{story.detail}</p><Link href={project.study ?? `/work/${project.slug}`}>Read the project story ↗</Link></div>{project.slug === "point-of-sale" ? <div className="story-interactive"><ReceiptDemo /></div> : project.slug === "phishing-detection" ? <div className="story-interactive"><PhishingDemo /></div> : <Link className="story-visual" href={project.study ?? `/work/${project.slug}`} aria-label={`Read ${project.name} story`}>{project.shot ? <Image key={project.slug} src={project.shot.src} alt={project.shot.alt} sizes="(max-width: 60rem) 90vw, 45vw" /> : <ProjectWorkflow name={project.name} steps={project.steps ?? []} color={project.color} on={project.on} />}<span>{project.name}{project.shot?.caption ? ` · ${project.shot.caption}` : ""} ↗</span></Link>}</article></section>;
}
