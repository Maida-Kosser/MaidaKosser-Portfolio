import Link from "next/link";
import { site } from "@/content/portfolio";

export function TopBar() {
  return (
    <header className="top">
      <Link href="/">{site.name}</Link>
      <nav aria-label="Main">
        <Link href="/#projects">Work</Link>
        <Link href="/#about">About</Link>
        <a href={site.resume}>Résumé</a>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
  );
}
