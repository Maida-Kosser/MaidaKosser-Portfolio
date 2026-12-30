import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TopBar } from "@/components/TopBar";
import { CaseArchitecture, type ArchitectureLayer } from "@/components/CaseArchitecture";
import { ScreenshotViewer } from "@/components/ScreenshotViewer";
import { FeatureExplorer } from "@/components/FeatureExplorer";
import { featureStories } from "@/content/feature-stories";
import { ProjectWorkflow } from "@/components/ProjectWorkflow";
import { ProjectWalkthrough } from "@/components/ProjectWalkthrough";
import { ReceiptDemo, PhishingDemo } from "@/components/ProjectDemos";
import { RestockDemo } from "@/components/RestockDemo";
import { projects } from "@/content/portfolio";

type Props = { params: Promise<{ slug: string }> };

const stories: Record<string, { context: string; approach: string; details: string[]; role: string; stack: string; team?: string; when?: string }> = {
  matchmaking: {
    context: "Members need a place to manage personal profiles, discover compatible people and communicate. Administrators need to manage accounts and membership activity without using the public member interface.",
    approach: "I developed a PHP application with separate member and admin workflows, backed by a relational MySQL database and hosted on InfinityFree. I kept membership rules in the server-side application and used a simulated checkout to exercise activation and cancellation without accepting real payments.",
    details: ["Registration, sign-in, profile editing and account validation", "Search and profile discovery, viewed-profile history and two-way messages", "Free-plan usage limits, premium activation and cancellation", "Admin member management, account administration, activity and payment records", "Responsive pages, shared navigation, confirmation dialogs and feedback"],
    role: "Full-stack development, UI design and deployment", stack: "PHP, MySQL, HTML, CSS, JavaScript", when: "December 2026",
  },
  store: {
    context: "A store owner needs a clear picture of stock, sales and outstanding payments without searching through separate records.",
    approach: "The dashboard brings the most useful daily information together: stock value, recent sales, low-stock alerts and customer dues. The project is still in development.",
    details: ["Inventory and stock purchase workflows", "Customer orders, payments and balances", "Receipts and price lists as PDF"],
    role: "Design and frontend development", stack: "React, TypeScript, React Query, Zustand and IndexedDB",
  },
  "phishing-detection": {
    context: "A suspicious URL is difficult to judge at a glance. This team project gives people a place to submit a link for a classifier's prediction.",
    approach: "A React interface collects the URL and communicates with a Flask API, which passes it to the machine learning classifier and returns the result.",
    details: ["A focused URL entry screen", "React interface connected to a Flask API", "Machine learning prediction returned to the browser"],
    role: "Team project", stack: "React, Flask and Python", team: "Built with a team",
  },
  "point-of-sale": {
    context: "A cashier needs to find products, build a sale and produce a receipt as part of one practical workflow.",
    approach: "I prepared the software requirements specification, checkout wireframes in Figma, system diagrams and project documentation. The PHP implementation covers product management, inventory, sales, payments and receipts. The linked public repository documents the requirements and Figma prototype, rather than the PHP source.",
    details: ["SRS, Figma wireframes, system diagrams and documentation", "Product catalogue and inventory tracking", "Sales, payments and printed receipts"],
    role: "Requirements, interface design and documentation; PHP application work", stack: "HTML, CSS, JavaScript, PHP, MySQL and Figma", when: "November 2024 to July 2025",
  },
  lablink: {
    context: "Patients need a convenient way to arrange a laboratory test.",
    approach: "LabLink brings the booking journey into a React Native mobile app connected to Firebase. The project documentation describes real-time booking updates, status tracking and report delivery.",
    details: ["Firebase authentication", "Choose and book a laboratory test", "Firestore data management", "Documented tracking and report delivery"],
    role: "Mobile application development", stack: "React Native and Firebase",
  },
  "555-management-system": {
    context: "An auto parts business needs its staff to keep track of stock and orders as day-to-day transactions happen. The spreadsheet-based workflow is designed to accommodate approximately 10,000–15,000 entries.",
    approach: "I work on the interface with another developer, focusing on order and payment flows, printable receipts and layouts that work on a phone.",
    details: ["Stock, orders and payment flows", "Returns and customer ledgers", "Responsive screens and printable receipts"],
    role: "Frontend development with another developer", stack: "React, TypeScript, Tailwind CSS and NestJS", team: "Frontend collaboration with another developer",
  },
};

export function generateStaticParams() { return projects.filter((p) => p.slug !== "solariq").map(({ slug }) => ({ slug })); }
const architecture: Record<string, string> = {
  matchmaking: "Browser forms and interactive pages connect to PHP request handlers, which manage session access, validation, membership rules and relational MySQL data.",
  store: "React presents store workflows, with shared business data and browser-local IndexedDB persistence in the current frontend demo.",
  "phishing-detection": "A React client sends a URL to a Flask API that returns a classifier prediction.",
  "point-of-sale": "A browser interface supports checkout, with PHP and MySQL handling application data.",
  lablink: "A React Native mobile interface uses Firebase for authentication and application data.",
  "555-management-system": "A React interface presents inventory and transactions, supported by a NestJS backend.",
};

const layers: Record<string, ArchitectureLayer[]> = {
  matchmaking: [
    { name: "Interface", technology: "HTML, CSS and JavaScript", detail: "Member profiles, discovery, messaging and administration" },
    { name: "Application layer", technology: "PHP", detail: "Session-based access, form validation and membership rules" },
    { name: "Data layer", technology: "MySQL", detail: "Accounts, profiles, messages, views, subscriptions and payment history" },
  ],
  store: [
    { name: "Interface", technology: "React", detail: "Stock, sales and customer workflows" },
    { name: "Application layer", technology: "React Query and Zustand", detail: "Business data and interface state" },
    { name: "Data layer", technology: "IndexedDB", detail: "Browser-local demo records" },
  ],
  "555-management-system": [
    { name: "Interface", technology: "React", detail: "Spreadsheet-based management and transaction views" },
    { name: "Application layer", technology: "NestJS", detail: "Backend application services" },
    { name: "Data", technology: "Business records", detail: "Stock, orders, returns and balances" },
  ],
  "point-of-sale": [
    { name: "Interface", technology: "HTML · CSS · JS", detail: "Product search, sales and receipts" },
    { name: "Application layer", technology: "PHP", detail: "Application and transaction logic" },
    { name: "Data layer", technology: "MySQL", detail: "Product and transaction records" },
  ],
  lablink: [
    { name: "Mobile interface", technology: "React Native", detail: "Authentication and test booking" },
    { name: "Authentication", technology: "Firebase Auth", detail: "User access" },
    { name: "Backend data", technology: "Firestore", detail: "Application data and booking updates" },
  ],
  "phishing-detection": [
    { name: "Interface", technology: "React", detail: "URL input and prediction feedback" },
    { name: "API", technology: "Flask", detail: "Requests and responses" },
    { name: "Classification", technology: "Python", detail: "Model prediction" },
  ],
};
const quality: Record<string, string> = {
  matchmaking: "The local implementation uses prepared database statements, guarded membership updates and duplicate-email checks. Important verification areas include role access, free-plan limits, repeat activation, cancellation and responsive layout. Checkout is a simulation, not a live payment integration.",
  store: "Review stock changes, sales, customer balances, and receipt totals against expected values. The interactive example below illustrates a restock rule; it is not production behavior.",
  "phishing-detection": "Check URL input handling, API error states, and intelligible prediction feedback. No accuracy claim is made here.",
  "point-of-sale": "Important checks include product quantities, payment amounts, inventory changes, and whether receipt totals agree with the sale.",
  lablink: "Important checks include authentication, booking input validation, status updates, report access and how the mobile interface responds to failed data requests.",
  "555-management-system": "At approximately 10,000–15,000 intended entries, data fetching, search, filtering, pagination and rendering efficiency are key considerations. This is a design target, not a measured performance benchmark.",
};
const lessons: Record<string, string> = {
  matchmaking: "Keep access limits and membership state on the server, so the interface cannot be the only place that decides which actions are allowed. Record subscription changes alongside the relevant history.",
  store: "Make the daily questions of a shop owner visible before adding complexity.",
  "phishing-detection": "Communicate a classifier result clearly without presenting it as certainty.",
  "point-of-sale": "Translate requirements into a practical checkout sequence with consistent calculations.",
  lablink: "Keep access, booking, and data management connected through a clear mobile workflow.",
  "555-management-system": "Separate data concerns from the interface; large record sets need deliberate loading and navigation decisions.",
};
function CaseStudyDetails({ slug }: { slug: string }) {
  return <section className="detail-story"><div><p className="kicker">03 / UNDER THE SURFACE</p><h2>How the pieces connect.</h2></div><div className="case-notes"><article><h3>Architecture</h3><p>{architecture[slug]}</p><CaseArchitecture layers={layers[slug]} /></article><article><h3>Design focus</h3><p>{stories[slug].approach}</p></article><article><h3>Quality considerations</h3><p>{quality[slug]}</p></article><article><h3>Engineering considerations</h3><p>{lessons[slug]}</p></article></div></section>;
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
  return <><main className="project-page"><div className="detail-header"><TopBar /></div><section className="detail-hero"><Link className="detail-back" href="/#projects">← All projects</Link><p className="kicker">PROJECT STORY / {project.short}</p><h1>{project.name}</h1><p className="detail-question">{project.question}</p><dl className="detail-meta"><div><dt>My part</dt><dd>{story.role}</dd></div><div><dt>Tools</dt><dd>{story.stack}</dd></div>{story.when && <div><dt>Period</dt><dd>{story.when}</dd></div>}{project.status && <div><dt>Status</dt><dd>{project.status}</dd></div>}{story.team && <div><dt>Collaboration</dt><dd>{story.team}</dd></div>}</dl></section><div className={`detail-capture${project.phone ? " detail-phone" : ""}`}>{project.shot ? <figure><Image src={project.shot.src} alt={project.shot.alt} sizes="(max-width: 60rem) 95vw, 80vw" priority /><figcaption>{project.shot.caption ?? project.shot.alt}</figcaption><ScreenshotViewer shots={[project.shot, ...(project.screens ?? [])]} /></figure> : <ProjectWorkflow name={project.name} steps={project.steps ?? []} color={project.color} on={project.on} />}</div><section className="detail-story"><div><p className="kicker">01 / THE CONTEXT</p><h2>The question behind the work.</h2></div><p>{story.context}</p></section><section className="detail-story"><div><p className="kicker">02 / THE APPROACH</p><h2>Making the idea useful.</h2></div><div><p>{story.approach}</p><ul>{story.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>{project.live && <p><a className="detail-link" href={project.live}>Open live application ↗</a> {slug === "matchmaking" ? " (public landing page; member features require sign-in)" : " (sign-in required)"}</p>}{project.prototype && <p><a className="detail-link" href={project.prototype}>Explore the Figma prototype</a></p>}{project.repo && <a className="detail-link" href={project.repo}>View repository ↗</a>}</div></section>{featureStories[slug] && <FeatureExplorer name={project.name} features={featureStories[slug]} />}{slug === "555-management-system" && <ProjectWalkthrough name={project.name} src="/walkthroughs/555-management-system.webm" workflow steps={["Catalogue and inventory", "Sales and purchase order workflow", "Cash and bank payments", "Customer/vendor ledgers and alerts"]} />}{slug === "store" && <ProjectWalkthrough name={project.name} src="/walkthroughs/store.webm" workflow steps={["Dashboard and financial insights", "Product inventory and purchase workflows", "Sales, payment and customer ledgers", "Reports and browser-local data"]} />}{slug === "point-of-sale" && <section className="detail-demo project-demo-section"><div><p className="kicker">TRY THE WORKFLOW</p><h2>From product to receipt.</h2><p>Change the quantities and see the sample checkout total update immediately.</p></div><ReceiptDemo /></section>}{slug === "phishing-detection" && <section className="detail-demo project-demo-section"><div><p className="kicker">TRY THE WORKFLOW</p><h2>Explore the input and feedback.</h2><p>This interactive format check demonstrates the interface. It does not access or classify live websites.</p></div><PhishingDemo /></section>}<CaseStudyDetails slug={slug} />{slug === "lablink" && project.shot && <ProjectWalkthrough name="LabLink" src="/walkthroughs/lablink.webm" steps={["Browse test categories", "Select laboratory tests", "Review booking checkout", "Administration and test orders"]} />}{project.screens?.length ? <section className="project-evidence"><h2>Application screens.</h2><div className="evidence-grid">{project.screens.map((shot, index) => <figure key={shot.alt}><Image src={shot.src} alt={shot.alt} sizes="(max-width: 44rem) 85vw, 22rem" /><figcaption>{shot.caption ?? shot.alt}</figcaption><ScreenshotViewer shots={project.screens!} index={index} /></figure>)}</div></section> : null}{slug === "store" && <section className="detail-demo"><RestockDemo /></section>}<section className="detail-next" aria-label="Continue exploring"><span>NEXT STORY</span><Link href={next.study ?? `/work/${next.slug}`}>{next.name} ↗</Link><Link href="/contact">Have a project in mind? Let’s talk.</Link></section></main></>;
}
