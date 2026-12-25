"use client";

import Link from "next/link";
import { useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { site } from "@/content/portfolio";

const sections = [
  ["Stories", "/#stories"], ["Work", "/#projects"], ["About", "/#about"],
  ["Experience", "/experience#experience"], ["Skills", "/#skills"],
  ["Education", "/experience#education"], ["Certificates", "/certificates"], ["Tools", "/#skills"],
  ["Recommendations", "/#recommendations"], ["Services", "/#services"], ["Contact", "/contact"],
];

export function TopBar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="top">
      <Link className="brand" href="/" onClick={() => setOpen(false)}><span className="brand-symbol">mk<span>✳</span></span><span>{site.name}<small>SOFTWARE ENGINEER</small></span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link href="/#projects">Projects</Link><Link href="/#about">About</Link><Link href="/#skills">Skills</Link><Link className="nav-contact" href="/contact">Let’s talk ↗</Link>
      </nav>
      <div className="header-actions"><ThemeToggle /><button className="menu-toggle" type="button" aria-expanded={open} aria-controls="section-menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"} <span aria-hidden="true">{open ? "×" : "+"}</span></button></div>
      {open && <nav className="section-menu" id="section-menu" aria-label="All sections">{sections.map(([label, href], i) => <Link key={label} href={href} onClick={() => setOpen(false)}><span>{String(i + 1).padStart(2, "0")}</span>{label}<span aria-hidden="true">↗</span></Link>)}<a href={site.resume}>Resume (PDF) ↗</a></nav>}
    </header>
  );
}
