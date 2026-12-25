"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { site } from "@/content/portfolio";

const sections = [
  ["Projects", "/#projects"], ["Stories", "/#stories"], ["About", "/#about"],
  ["Experience", "/experience#experience"], ["Skills", "/#skills"],
  ["Education", "/experience#education"], ["Certificates", "/certificates"],
  ["Engineering workflow", "/#approach"], ["Recommendations", "/#recommendations"],
  ["Services", "/#services"], ["Contact", "/contact"],
];

export function TopBar() {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (!(event.target instanceof Node) || header.current?.contains(event.target)) return;
      setOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);
  return (
    <header className="top" ref={header}>
      <Link className="brand" href="/" onClick={() => setOpen(false)}><span className="brand-symbol">mk<span aria-hidden="true">✳</span></span><span>{site.name}<small>MERN STACK DEVELOPER</small></span></Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link href="/#projects">Projects</Link><Link href="/#about">About</Link><Link href="/#skills">Skills</Link><Link className="nav-contact" href="/contact">Let&apos;s talk ↗</Link>
      </nav>
      <div className="header-actions"><ThemeToggle /><button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="section-menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"} <span aria-hidden="true">{open ? "×" : "+"}</span></button></div>
      <nav className="section-menu" id="section-menu" aria-label="All sections" hidden={!open}>{sections.map(([label, href]) => <Link key={label} href={href} onClick={() => setOpen(false)}>{label}<span aria-hidden="true">↗</span></Link>)}<a href={site.resume} download>Download CV <span aria-hidden="true">↓</span></a></nav>
    </header>
  );
}
