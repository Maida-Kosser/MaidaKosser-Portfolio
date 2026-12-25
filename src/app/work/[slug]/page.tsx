import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TopBar } from "@/components/TopBar";
import { RestockDemo } from "@/components/RestockDemo";
import { projects } from "@/content/portfolio";

type Props = { params: Promise<{ slug: string }> };

const stories: Record<string, { context: string; approach: string; details: string[]; role: string; stack: string; team?: string }> = {
  store: {
    context: "A store owner needs a clear picture of stock, sales and outstanding payments without searching through separate records.",
    approach: "The dashboard brings the most useful daily information together: stock value, recent sales, low-stock alerts and customer dues. The project is still in development.",
    details: ["Inventory and stock purchase workflows", "Customer orders, payments and balances", "Receipts and price lists as PDF"],
    role: "Design and development", stack: "React, TypeScript, Node.js, SQLite, React Query and Zustand",
  },
  "phishing-detection": {
    context: "A suspicious URL is difficult to judge at a glance. This team project gives people a place to submit a link for a classifier's prediction.",
    approach: "A React interface collects the URL and communicates with a Flask API, which passes it to the machine learning classifier and returns the result.",
    details: ["A focused URL entry screen", "React interface connected to a Flask API", "Machine learning prediction returned to the browser"],
    role: "Team project", stack: "React, Flask and Python", team: "Built with a team",
  },
  "point-of-sale": {
    context: "A cashier needs to find products, build a sale and produce a receipt as part of one practical workflow.",
    approach: "I started by writing requirements and drawing the checkout flow in Figma, then built the application with product management, inventory and checkout.",
    details: ["Requirements and checkout wireframes", "Product catalogue and inventory tracking", "Checkout and printed receipts"],
    role: "Requirements, design and development", stack: "JavaScript, PHP, MySQL and Figma",
  },
  lablink: {
    context: "Patients need a convenient way to arrange a lab test and return to the same place for its result.",
    approach: "LabLink brings the booking journey into a React Native mobile app connected to Firebase.",
    details: ["Choose and book a lab test", "Follow the booking", "Return to view the report"],
    role: "Mobile application project", stack: "React Native and Firebase",
  },
  "555-management-system": {
    context: "An auto parts business needs its staff to keep track of stock and orders as day-to-day transactions happen. The spreadsheet-based workflow is designed to accommodate approximately 10,000–15,000 entries.",
    approach: "I build the interface with another developer, focusing on order and payment flows, printable receipts and layouts that work on a phone.",
    details: ["Stock, orders and payment flows", "Returns and customer ledgers", "Responsive screens and printable receipts"],
    role: "Frontend development with another developer", stack: "React, TypeScript, Tailwind CSS and NestJS", team: "Frontend collaboration with another developer",
  },
};

export function generateStaticParams() { return projects.filter((p) => p.slug !== "solariq").map(({ slug }) => ({ slug })); }
const architecture: Record<string, string> = {
  store: "React presents the store workflows, with a Node.js service and local SQLite data storage.",
  "phishing-detection": "A React client sends a URL to a Flask API that returns a classifier prediction.",
  "point-of-sale": "A browser interface supports checkout, with PHP and MySQL handling application data.",
  lablink: "A React Native mobile interface uses Firebase for authentication and application data.",
  "555-management-system": "A React interface presents inventory and transactions, supported by a NestJS backend.",
};

function CaseStudyDetails({ slug }: { slug: string }) {
  return <section className="detail-story"><div><p className="kicker">03 / UNDER THE SURFACE</p><h2>How the pieces connect.</h2></div><div className="case-notes"><article><h3>Architecture</h3><p>{architecture[slug]}</p></article><article><h3>Design focus</h3><p>{stories[slug].approach}</p></article><article><h3>Quality considerations</h3><p>Key workflows, input validation and clear feedback are important areas to check as the project evolves.</p></article>{slug === "555-management-system" && <article><h3>Live application</h3><p><a href="https://555-management-system.vercel.app/login">Open the live application</a> (sign-in required).</p></article>}</div></section>;
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: `${project.name} project`, description: project.text[0], alternates: { canonical: `/work/${slug}` } } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  const story = stories[slug];
  if (!project || !story) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return <><main className="project-page"><div className="detail-header"><TopBar /></div><section className="detail-hero"><Link className="detail-back" href="/#projects">← All projects</Link><p className="kicker">PROJECT STORY / {project.short}</p><h1>{project.name}</h1><p className="detail-question">{project.question}</p><dl className="detail-meta"><div><dt>My part</dt><dd>{story.role}</dd></div><div><dt>Tools</dt><dd>{story.stack}</dd></div>{project.status && <div><dt>Status</dt><dd>{project.status}</dd></div>}{story.team && <div><dt>Collaboration</dt><dd>{story.team}</dd></div>}</dl></section><div className="detail-capture">{project.shot ? <figure><Image src={project.shot.src} alt={project.shot.alt} sizes="(max-width: 60rem) 95vw, 80vw" priority /><figcaption>{project.shot.caption ?? project.shot.alt}</figcaption></figure> : <div className="detail-no-image"><span>LABLINK / PATIENT WORKFLOW</span><ol>{project.steps?.map((step) => <li key={step}>{step}</li>)}</ol></div>}</div><section className="detail-story"><div><p className="kicker">01 / THE CONTEXT</p><h2>The question behind the work.</h2></div><p>{story.context}</p></section><section className="detail-story"><div><p className="kicker">02 / THE APPROACH</p><h2>Making the idea useful.</h2></div><div><p>{story.approach}</p><ul>{story.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>{project.repo && <a className="detail-link" href={project.repo}>View repository ↗</a>}</div></section><CaseStudyDetails slug={slug} />{slug === "store" && <section className="detail-demo"><RestockDemo /></section>}<footer className="detail-next"><span>NEXT STORY</span><Link href={next.study ?? `/work/${next.slug}`}>{next.name} ↗</Link><Link href="/contact">Have a project in mind? Let’s talk.</Link></footer></main></>;
}
