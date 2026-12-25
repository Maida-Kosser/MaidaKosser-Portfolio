import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/portrait.webp";
import solarHome from "@/assets/solar-home.webp";
import solarBill from "@/assets/solar-bill.webp";
import { SiteFooter } from "@/components/SiteFooter";
import { SkillsExplorer } from "@/components/SkillsExplorer";
import { TopBar } from "@/components/TopBar";
import { StoryShelf } from "@/components/StoryShelf";
import { RecommendationAlbum } from "@/components/RecommendationAlbum";
import { about, education, projects, site } from "@/content/portfolio";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: "Software Engineer",
  address: { "@type": "PostalAddress", addressLocality: "Gujranwala", addressCountry: "PK" },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  sameAs: [site.github, site.linkedin],
  knowsAbout: ["React", "React Native", "TypeScript", "Node.js"],
};

export default function Home() {
  return (
    <>
      <div className="opening-loader" aria-hidden="true"><div className="loader-orbit"><span className="loader-star">✳</span><span className="loader-initials">mk</span></div><p>MAIDA KOSSER</p><small>Thoughtfully made, from the first line.</small><span className="loader-line" /></div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <a className="skip" href="#projects">
        Skip to work
      </a>
      <main>
      <div className="project-opening" id="home"><TopBar /><section className="project-lead"><div className="lead-copy"><p className="kicker">WELCOME TO MAIDA’S DIGITAL STUDIO</p><h1>Real problems.<br /><em>Thoughtful interfaces.</em></h1><p>Step inside my digital studio, where real projects become stories. Explore the screens, decisions and code behind the work I build for web and mobile.</p><div className="lead-tags"><span>React Native</span><span>TypeScript</span><span>Expo</span></div><div className="hero-actions"><a href="#stories">Step into the studio <span aria-hidden="true">↗</span></a><a href="#projects">More projects ↓</a></div><div className="lead-signature"><Image src={portrait} alt="Maida Kosser" sizes="56px" /><span><b>MAIDA KOSSER</b><br />FRONTEND & MERN DEVELOPER</span></div></div><Link className="solar-stage" href="/work/solariq" aria-label="Explore SolarIQ project"><span className="solar-stage-caption">ON THE DESK / SOLARIQ MOBILE</span><span className="solar-orbit solar-orbit-one" aria-hidden="true"/><span className="solar-orbit solar-orbit-two" aria-hidden="true"/><Image className="solar-screen solar-screen-home" src={solarHome} alt="SolarIQ home dashboard showing energy flow" priority sizes="(max-width: 44rem) 45vw, 20vw" /><Image className="solar-screen solar-screen-bill" src={solarBill} alt="SolarIQ estimated electricity bill" sizes="(max-width: 44rem) 36vw, 17vw" /><span className="solar-stamp">A REAL PROJECT<br/><b>01 ↗</b></span></Link></section></div>

        <StoryShelf />
        <span id="project-solar" /><span id="solariq" /><section id="projects" className="work-gallery"><div className="work-intro"><p className="kicker">MORE WORK / 02—06</p><h2>Ideas, made <em>useful.</em></h2><p>Real problems, thoughtful interfaces and the details behind each project. Choose a story to look closer.</p></div><div className="project-grid">{projects.slice(1).map((p, i) => <article className="project-card" id={p.slug} key={p.slug}><span id={p.anchor} /><Link href={p.study ?? `/work/${p.slug}`} className="project-image" aria-label={`Explore ${p.name} project`}>{p.shot ? <Image src={p.shot.src} alt={p.shot.alt} sizes="(max-width: 44rem) 90vw, 45vw" style={{objectPosition:p.shot.focus}} /> : <div className="project-placeholder"><span>LABLINK / PATIENT WORKFLOW</span><strong>Book a test.<br />Track it.<br /><em>Read the report.</em></strong></div>}<span className="project-arrow" aria-hidden="true">↗</span></Link><div className="project-card-text"><p className="kicker">{String(i + 2).padStart(2, "0")} / {p.short}</p><h3>{p.name}</h3><p>{p.text[0]}</p><Link href={p.study ?? `/work/${p.slug}`}>Explore the story ↗</Link></div></article>)}</div></section>

        <section className="me" id="about">
          <Image src={portrait} alt="Portrait of Maida Kosser" sizes="(max-width: 60rem) 90vw, 42vw" />
          <div>
            <h2>{about.heading}</h2>
            <div className="say">
              {about.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <Link className="about-more" href="/experience">More about my journey ↗</Link>
          </div>
        </section>

        <section className="practice" id="approach"><div className="practice-heading"><p className="kicker">WHAT GOES INTO THE WORK / 01—04</p><h2>Good software is a collection of <em>small, thoughtful decisions.</em></h2><p>From the first sketch to the details that make an interface feel right, here is how I bring an idea to life.</p></div><div className="practice-list"><article><span>01 / DISCOVER</span><h3>Start with people.</h3><p>Understand the task, the context and the question someone needs answered.</p></article><article><span>02 / DESIGN</span><h3>Make the path clear.</h3><p>Turn requirements and wireframes into responsive, usable interfaces.</p></article><article><span>03 / BUILD</span><h3>Connect the pieces.</h3><p>Build with React and React Native, with APIs and data where the project needs them.</p></article><article><span>04 / REFINE</span><h3>Care about the edges.</h3><p>Check empty states, validation and the small details that support everyday use.</p></article></div></section>
        <SkillsExplorer />
        <section className="services-section" id="services"><div className="home-section-head"><div><p className="kicker">HOW I CAN HELP</p><h2>Let’s make it <em>work beautifully.</em></h2></div><p>From an early idea to a useful interface, here are a few ways we can work together.</p></div><div className="service-grid"><article><span>01 / WEB</span><h3>Web applications</h3><p>Responsive React interfaces and practical dashboards for everyday workflows.</p></article><article><span>02 / MOBILE</span><h3>Mobile experiences</h3><p>React Native screens that bring useful information closer to users.</p></article><article><span>03 / CONNECT</span><h3>APIs & data</h3><p>Connecting interfaces to Node.js, REST APIs and databases.</p></article><article><span>04 / REFINE</span><h3>Testing & documentation</h3><p>Clear documentation and attention to the details that help software work well.</p></article></div><a href="/contact">Let’s discuss your idea ↗</a></section>
        <section className="profile-teaser"><div><p className="kicker">MORE ABOUT MAIDA</p><h2>More than <em>the work.</em></h2><p>Explore my experience and education, or browse my learning credentials.</p></div><div className="profile-teaser-links"><Link href="/experience">Experience ↗</Link><Link href="/certificates">Certificates ↗</Link></div></section>
        <RecommendationAlbum />
      </main>

      <SiteFooter />
    </>
  );
}

