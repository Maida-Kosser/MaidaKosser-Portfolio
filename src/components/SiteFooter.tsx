import Link from "next/link";
import { CurrentYear } from "@/components/CurrentYear";
import { site } from "@/content/portfolio";

export function SiteFooter() {
  return <footer className="site-footer"><div className="footer-glow" aria-hidden="true">✳</div><div className="site-footer-main"><div><p className="kicker">MAIDA KOSSER / DIGITAL STUDIO</p><h2>Made with <em>care.</em></h2><p>Thoughtful software for real life, built in Gujranwala.</p></div><nav aria-label="Footer navigation"><Link href="/#projects">Projects</Link><Link href="/#about">About</Link><Link href="/#skills">Skills</Link><Link href="/certificates">Certificates</Link><Link href="/contact">Contact</Link></nav><div><p className="kicker">ELSEWHERE</p><div className="footer-social"><a href={site.github}>GitHub ↗</a><a href={site.linkedin}>LinkedIn ↗</a><a href={`mailto:${site.email}`}>Email ↗</a></div></div></div><div className="footer-base"><span>Designed by Maida Kosser</span><span>MaidaKosser &#169; <CurrentYear /></span><a href="#top">Back to top ↑</a></div></footer>;
}
