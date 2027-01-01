import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/portrait.webp";
import { EngineeringBlueprint } from "@/components/EngineeringBlueprint";
import { SkillsExplorer } from "@/components/SkillsExplorer";
import { TopBar } from "@/components/TopBar";
import { ProjectWorkflow } from "@/components/ProjectWorkflow";
import { ProjectPreview } from "@/components/ProjectPreview";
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
  knowsAbout: ["React", "React Native", "TypeScript", "Node.js", "PHP", "MySQL"],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <a className="skip" href="#stories">
        Skip to work
      </a>
      <main>
      <div className="project-opening" id="home">
        <div className="autumn-leaves" aria-hidden="true">
          {Array.from({ length: 8 }, (_, index) => <span key={index}><svg viewBox="0 0 48 56"><path d="M24 3 28 16 35 10 34 21 44 20 38 28 44 32 32 35 29 45 24 41 19 45 16 35 4 32 10 28 4 20 14 21 13 10 20 16Z" fill="currentColor"/><path d="M24 53V14M24 34 13 25M24 29 34 21" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg></span>)}
        </div>
        <svg className="autumn-tree" viewBox="0 0 500 420" aria-hidden="true"><g fill="none" stroke="currentColor" strokeLinecap="round"><path d="M450 0 C410 70 407 139 345 197 S210 268 165 360 M355 186 C290 171 241 128 215 66 M338 203 C274 215 217 208 145 173 M286 228 C255 263 238 305 230 350 M399 111 C354 98 336 65 328 22" strokeWidth="8"/><path d="M234 116 188 92 M190 184 145 134 M256 269 205 271 M340 61 295 43" strokeWidth="3"/></g><g fill="currentColor"><ellipse cx="194" cy="79" rx="34" ry="15" transform="rotate(25 194 79)"/><ellipse cx="159" cy="130" rx="34" ry="16" transform="rotate(45 159 130)"/><ellipse cx="132" cy="177" rx="34" ry="15" transform="rotate(-10 132 177)"/><ellipse cx="215" cy="269" rx="31" ry="14" transform="rotate(-18 215 269)"/><ellipse cx="279" cy="43" rx="35" ry="16" transform="rotate(20 279 43)"/><ellipse cx="313" cy="100" rx="38" ry="17" transform="rotate(42 313 100)"/><ellipse cx="248" cy="170" rx="30" ry="14" transform="rotate(20 248 170)"/></g></svg>
        <TopBar />
        <section className="project-lead">
          <div className="lead-copy">
            <div className="hero-identity"><div className="hero-role"><span className="hero-role-dot" aria-hidden="true"/>FULL-STACK SOFTWARE DEVELOPER <span className="hero-role-separator" aria-hidden="true"/><span className="hero-location">Gujranwala, Pakistan</span></div><span className="hero-name">Maida <em>Kosser</em><span className="hero-signature-star" aria-hidden="true">✳</span></span></div>
            <h1>I build web and mobile software <em>for real workflows.</em></h1>
            <p>I&apos;m Maida Kosser, a software engineer working with MERN, PHP and MySQL. I build responsive web and mobile applications, from interface design and database integration to testing and documentation.</p>
            <div className="hero-actions"><a href="#stories">Explore My Work <span aria-hidden="true">↗</span></a><Link href="/contact">Let&apos;s Connect</Link><a href={site.resume} download>Download CV</a></div>
          </div>
          <EngineeringBlueprint />
        </section>
      </div>


        <StoryShelf />
        <section id="projects" className="work-gallery"><div className="work-intro"><p className="kicker">SELECTED PROJECTS</p><h2>Ideas, made <em>useful.</em></h2><p>Real problems, thoughtful interfaces and the details behind each project. Choose a story to look closer.</p></div><div className="project-grid">{projects.map((p) => <article className="project-card" id={p.slug} key={p.slug}>{p.anchor && <span id={p.anchor} />}<Link href={p.study ?? `/work/${p.slug}`} className="project-image" aria-label={`Explore ${p.name} project`}>{p.shot ? <ProjectPreview shots={p.phone && p.screens ? [p.shot, ...p.screens.filter(shot => shot.src.src !== p.shot?.src.src).slice(0,2)] : [p.shot]} /> : <ProjectWorkflow name={p.name} steps={p.steps ?? []} color={p.color} on={p.on} />}<span className="project-arrow" aria-hidden="true">↗</span></Link><div className="project-card-text"><p className="kicker">{p.short}</p><h3>{p.name}</h3><p>{p.text[0]}</p>{p.live && <a className="project-live" href={p.live}>Live application ↗</a>}<Link href={p.study ?? `/work/${p.slug}`}>Explore the story ↗</Link></div></article>)}</div></section>

        <section className="me" id="about">
          <Image src={portrait} alt="Portrait of Maida Kosser" sizes="(max-width: 60rem) 90vw, 42vw" />
          <div>
            <h2>{about.heading}</h2><dl className="profile-facts"><div><dt>Degree</dt><dd>BS Software Engineering</dd></div><div><dt>University</dt><dd>GIFT University · 2026</dd></div><div><dt>CGPA</dt><dd>3.70/4.00</dd></div></dl>
            <div className="say">
              {about.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <Link className="about-more" href="/experience">More about my journey ↗</Link>
          </div>
        </section>

        <section className="practice" id="approach"><div className="practice-heading"><p className="kicker">FROM IDEA TO DELIVERY / 01–06</p><h2>How I Engineer <em>Digital Products.</em></h2><p>Each step connects the problem to a solution people can use.</p></div><div className="practice-list"><article><span>01 / UNDERSTAND</span><h3>Understand the problem.</h3><p>Listen to users and clarify the work the product needs to support.</p></article><article><span>02 / PLAN</span><h3>Plan the architecture.</h3><p>Consider the interfaces, data and integrations that need to work together.</p></article><article><span>03 / DESIGN</span><h3>Design the experience.</h3><p>Turn requirements into clear and responsive interfaces.</p></article><article><span>04 / DEVELOP</span><h3>Develop the application.</h3><p>Build reusable interfaces and connect them to APIs and data.</p></article><article><span>05 / TEST</span><h3>Test &amp; refine.</h3><p>Check flows, validation and edge cases, then improve what needs attention.</p></article><article><span>06 / DELIVER</span><h3>Deliver the solution.</h3><p>Prepare the product and documentation for its next stage.</p></article></div></section>
        <SkillsExplorer />
        <section className="services-section" id="services"><div className="home-section-head"><div><p className="kicker">HOW I CAN HELP</p><h2>Let’s make it <em>work beautifully.</em></h2></div><p>From an early idea to a useful interface, here are a few ways we can work together.</p></div><div className="service-grid"><article><span>01 / WEB</span><h3>Web applications</h3><p>Responsive React interfaces and practical dashboards for everyday workflows.</p></article><article><span>02 / MOBILE</span><h3>Mobile experiences</h3><p>React Native screens that bring useful information closer to users.</p></article><article><span>03 / CONNECT</span><h3>APIs & data</h3><p>Connecting interfaces to Node.js or PHP backends, REST APIs and databases.</p></article><article><span>04 / REFINE</span><h3>Testing & documentation</h3><p>Clear documentation and attention to the details that help software work well.</p></article></div><a href="/contact">Let’s discuss your idea ↗</a></section>
        <section className="profile-teaser"><div><p className="kicker">MORE ABOUT MAIDA</p><h2>More than <em>the work.</em></h2><p>Explore my experience and education, or browse my learning credentials.</p></div><div className="profile-teaser-links"><Link href="/experience">Experience ↗</Link><Link href="/certificates">Certificates ↗</Link></div></section>
        <RecommendationAlbum />
        <section id="contact" className="home-contact"><div><h2>Let&apos;s build something useful.</h2><p>Get in touch about software engineering roles, full-stack projects or mobile development.</p></div><div className="home-contact-links"><a href={`mailto:${site.email}`}>{site.email}</a><div><a href={site.linkedin}>LinkedIn ↗</a><a href={site.github}>GitHub ↗</a><a href={site.resume} download>Download CV ↓</a></div><Link className="home-contact-button" href="/contact">Send a message ↗</Link></div></section>
      </main>


    </>
  );
}
