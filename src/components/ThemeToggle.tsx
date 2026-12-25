"use client";

import { useSyncExternalStore } from "react";

const subscribe = (callback: () => void) => {
  window.addEventListener("portfolio-theme", callback);
  return () => window.removeEventListener("portfolio-theme", callback);
};
const currentTheme = () => document.documentElement.dataset.theme === "dark";
const serverTheme = () => false;

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, currentTheme, serverTheme);
  function toggle() {
    const next = currentTheme() ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("portfolio-theme", next); } catch { /* The toggle still works without storage. */ }
    window.dispatchEvent(new Event("portfolio-theme"));
  }
  return <button className="theme-toggle" type="button" onClick={toggle} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} title={dark ? "Light theme" : "Dark theme"}><span aria-hidden="true">{dark ? "☀" : "☾"}</span><span className="theme-name">{dark ? "Light" : "Dark"}</span></button>;
}
