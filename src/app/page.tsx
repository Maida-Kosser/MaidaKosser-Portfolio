import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/portrait.webp";
import { ContactForm } from "@/components/ContactForm";
import { RestockDemo } from "@/components/RestockDemo";
import { TopBar } from "@/components/TopBar";
import { about, certificates, education, intro, jobs, projects, site, skills, type Project } from "@/content/portfolio";

const featured = projects.filter((p) => p.facts);
const more = projects.filter((p) => !p.facts);

const field = (p: Project) => ({ "--field": p.color, "--on": p.on }) as CSSProperties;

/* Choosing a question is a native radio button. These rules recolour the page to match, with no script. */
const recolour = projects.map((p) => `:root:has(#q-${p.slug}:checked){--field:${p.color};--on:${p.on}}`).join("");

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

function Answer({ project: p, first }: { project: Project; first: boolean }) {
  return (
    <div className="answer">
      {p.shot ? (
        <Image
          src={p.shot.src}
          alt={p.shot.alt}
          quality={90}
          sizes={p.phone ? "384px" : "(max-width: 60rem) 95vw, 38vw"}
          className={p.phone ? "phone" : "screen"}
          style={{ objectPosition: p.shot.focus }}
          loading="eager"
          fetchPriority={first ? "high" : "low"}
        />
      ) : (
        <Steps project={p} />
      )}
      <p>
        <b>{p.name}.</b> {p.short} <a href={`#${p.slug}`}>See the project</a>
      </p>
    </div>
  );
}

const Steps = ({ project }: { project: Project }) => (
  <ol className="steps">
    {project.steps?.map((step) => (
      <li key={step}>{step}</li>
    ))}
  </ol>
);

const Code = ({ project: p }: { project: Project }) =>
  p.repo && (
    <p>
      <a href={p.repo}>
        Code on GitHub<span className="sr"> for {p.name}</span>
      </a>
    </p>
  );

export default function Home() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: recolour }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <a className="skip" href="#projects">
        Skip to work
      </a>
      <main>
      <div className="stage" id="home">
        <TopBar />
        <h1>{intro}</h1>
        <fieldset className="ask">
          <legend className="sr">Pick a question to see the project that answers it</legend>
          {projects.map((p, i) => (
            <div key={p.slug}>
              <input className="sr" type="radio" name="question" id={`q-${p.slug}`} defaultChecked={i === 0} autoComplete="off" />
              <label htmlFor={`q-${p.slug}`}>{p.question}</label>
              <Answer project={p} first={i === 0} />
            </div>
          ))}
        </fieldset>
      </div>

        <div id="projects">
          {featured.map((p) => (
            <article key={p.slug} id={p.slug} className={p.screens ? "case with-strip" : "case with-desk"} style={field(p)}>
              <h2 id={p.anchor}>{p.heading ?? p.name}</h2>
              <div className="say">
                {p.text.map((t) => (
                  <p key={t}>{t}</p>
                ))}
                {p.study && (
                  <p>
                    <Link href={p.study}>Read the {p.name} case study</Link>
                  </p>
                )}
              </div>
              <dl className="facts">
                {p.facts?.map(([term, detail]) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>{detail}</dd>
                  </div>
                ))}
              </dl>
              {p.screens ? (
                <div className="strip" tabIndex={0} role="group" aria-label={`${p.name} screens`}>
                  {p.screens.map((s) => (
                    <figure key={s.caption}>
                      <Image src={s.src} alt={s.alt} quality={90} sizes="384px" />
                      <figcaption>{s.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              ) : (
                p.shot && (
                  <figure className="desk">
                    <Image src={p.shot.src} alt={p.shot.alt} quality={90} sizes="(max-width: 60rem) 100vw, 60vw" />
                    <figcaption>{p.shot.caption}</figcaption>
                  </figure>
                )
              )}
              {p.slug === "store" && <RestockDemo />}
            </article>
          ))}
          <div className="more">
            {more.map((p) => (
              <article key={p.slug} id={p.slug} style={field(p)}>
                <h2>{p.name}</h2>
                {p.text.map((t) => (
                  <p key={t}>{t}</p>
                ))}
                <Code project={p} />
                {p.shot ? <Image src={p.shot.src} alt={p.shot.alt} quality={90} sizes="(max-width: 60rem) 100vw, 58vw" className={p.shot.src.width < 600 ? "crop" : "bleed"} /> : <Steps project={p} />}
              </article>
            ))}
          </div>
        </div>

        <section className="me" id="about">
          <Image src={portrait} alt="Portrait of Maida Kosser" sizes="(max-width: 60rem) 90vw, 42vw" />
          <div>
            <h2>{about.heading}</h2>
            <div className="say">
              {about.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <figure id="recommendations">
              <blockquote>“{about.quote.text}”</blockquote>
              <figcaption>
                {about.quote.by}, <a href={about.quote.href}>on LinkedIn</a>
              </figcaption>
            </figure>
          </div>
        </section>

        <div className="plain">
          <section className="jobs" id="experience">
            <h2>Experience</h2>
            <ol>
              {jobs.map((j) => (
                <li key={j.at}>
                  <h3>
                    {j.role}, {j.at}
                  </h3>
                  <p>
                    {j.when}
                    {j.did && `. ${j.did}`}
                  </p>
                </li>
              ))}
            </ol>
          </section>
          <section className="can" id="skills">
            <h2 id="services">What I use</h2>
            <dl>
              {skills.map(([where, what]) => (
                <div key={where}>
                  <dt>{where}</dt>
                  <dd>{what}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="learn" id="education">
            <h2>Education and training</h2>
            <div>
              <h3>
                {education.degree}, {education.school}
              </h3>
              <p>{education.grade}</p>
            </div>
            <div id="achievements">
              <ul>
                {certificates.filter((c) => c.main).map((c) => <Certificate key={c.name} {...c} />)}
              </ul>
              <details>
                <summary>{certificates.filter((c) => !c.main).length} shorter courses</summary>
                <ul>
                  {certificates.filter((c) => !c.main).map((c) => <Certificate key={c.name} {...c} />)}
                </ul>
              </details>
            </div>
          </section>
        </div>
      </main>

      <footer className="reply" id="contact">
        <div>
          <h2>What do you need to ask?</h2>
          <p className="say">If you’re hiring for a React or React Native role, I’d love to hear about the team and what you’re building.</p>
          <a className="mail" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <p className="links">
            <a href={site.github} id="activity">
              GitHub
            </a>
            <a href={site.linkedin}>LinkedIn</a>
            <a href={site.resume}>Résumé (PDF)</a>
          </p>
        </div>
        <ContactForm />
        <p className="end">Maida Kosser, Gujranwala, 2026</p>
      </footer>
    </>
  );
}

function Certificate({ name, by, when, href }: (typeof certificates)[number]) {
  return (
    <li>
      <b>{name}</b>
      <span>
        {by}
        {when && `, ${when}`}
      </span>
      <a href={href}>
        Verify<span className="sr"> {name}</span>
      </a>
    </li>
  );
}
