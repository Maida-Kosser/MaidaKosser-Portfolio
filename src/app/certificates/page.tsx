import type { Metadata } from "next";
import Link from "next/link";
import { TopBar } from "@/components/TopBar";
import { certificates, education } from "@/content/portfolio";

export const metadata: Metadata = { alternates: { canonical: "/certificates" }, title: "Certificates", description: "Maida Kosser’s education and verified professional learning credentials." };
export default function CertificatesPage() {
  return <main className="credentials-page"><div className="detail-header"><TopBar /></div><section className="credentials-intro"><Link href="/">← Back to studio</Link><p className="kicker">LEARNING / CREDENTIALS</p><h1>Always curious.<br /><em>Always learning.</em></h1><p>A collection of the courses and credentials that support my work across development, user experience and technology.</p><span>{String(certificates.length).padStart(2, "0")} CREDENTIALS</span></section><section className="credentials-education"><p className="kicker">EDUCATION & TRAINING</p><h2>{education.degree} · {education.school}</h2><p>{education.grade}</p></section><section className="credentials-gallery" aria-label="Certificates">{certificates.map((c) => <article className="credential-tile" key={c.name}><div className="credential-info"><p className="kicker">{c.by}</p><h2>{c.name}</h2><p>{c.when ? `Issued ${c.when}` : "Issue date not listed"}</p><details className="credential-details"><summary>Certificate details</summary><p><b>Issuer:</b> {c.by}</p><p><b>Date:</b> {c.when ?? "Not listed"}</p><a href={c.href} aria-label={`Verify ${c.name}`}>Verify credential ↗</a></details></div></article>)}</section><footer className="detail-next"><span>KEEP EXPLORING</span><Link href="/experience">Experience & education ↗</Link><Link href="/contact">Let’s work together ↗</Link></footer></main>;
}
