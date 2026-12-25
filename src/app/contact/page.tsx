import type { Metadata } from "next";
import Link from "next/link";
import { TopBar } from "@/components/TopBar";
import { ContactForm } from "@/components/ContactForm";
import { SiteFooter } from "@/components/SiteFooter";
import { site } from "@/content/portfolio";

export const metadata: Metadata = { alternates: { canonical: "/contact" }, title: "Contact", description: "Get in touch with Maida Kosser about web and mobile development." };
export default function ContactPage() {
  return <><div className="detail-header"><TopBar /></div><main className="contact-page" id="contact"><div className="contact-intro"><p className="kicker">A LITTLE HELLO GOES A LONG WAY</p><h1>Let’s make something <em>meaningful.</em></h1><p>Have a project in mind or a role to discuss? Tell me a little about it—I’d love to hear from you.</p><div className="contact-links"><a href={`mailto:${site.email}`}><span className="contact-icon" aria-hidden="true">✉</span><span><small>EMAIL ME</small>{site.email}</span><b aria-hidden="true">↗</b></a><a href={site.linkedin}><span className="contact-icon" aria-hidden="true">in</span><span><small>LET’S CONNECT</small>LinkedIn</span><b aria-hidden="true">↗</b></a><a href={site.github}><span className="contact-icon" aria-hidden="true">⌘</span><span><small>EXPLORE MY WORK</small>GitHub</span><b aria-hidden="true">↗</b></a></div><a href={site.resume} download>Download CV (PDF)</a><Link href="/">← Back to studio</Link></div><ContactForm /></main><SiteFooter /></>;
}
