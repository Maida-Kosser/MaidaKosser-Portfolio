/* All site copy lives here. To add a project, append to `projects`:
   its question joins the opening list and its panel joins the work section. */
import type { StaticImageData } from "next/image";
import solarHome from "@/assets/solar-home.webp";
import solarAnalyzer from "@/assets/solar-analyzer.webp";
import solarBattery from "@/assets/solar-battery.webp";
import solarBill from "@/assets/solar-bill.webp";
import store from "@/assets/store.webp";
import scanner from "@/assets/scanner.webp";
import posCrop from "@/assets/pos-crop.webp";
import inventory from "@/assets/inventory.webp";

export type Shot = { src: StaticImageData; alt: string; caption?: string; focus?: string };

export type Project = {
  slug: string;
  name: string;
  /** What someone using it wants to know. */
  question: string;
  /** One line under the opening image. */
  short: string;
  status?: string;
  /** Field colour from the product's own interface, and the text colour that reads on it. */
  color: string;
  on: string;
  shot?: Shot;
  phone?: boolean;
  /** Shown when there is no screenshot yet. */
  steps?: string[];
  heading?: string;
  text: string[];
  facts?: [string, string][];
  screens?: Shot[];
  repo?: string;
  /** Path of a dedicated case study page. */
  study?: string;
  /** Section id used by the previous site, kept so old links still land. */
  anchor?: string;
};

const white = "#fff";
const ink = "#17120f";

export const projects: Project[] = [
  {
    slug: "solariq",
    name: "SolarIQ",
    status: "Academic · Final-year project",
    question: "How much did my panels make?",
    short: "I led the mobile frontend.",
    color: "#1d4fe0",
    on: white,
    phone: true,
    shot: { src: solarHome, alt: "SolarIQ home screen with live energy flow and daily totals" },
    heading: "SolarIQ puts the roof, the battery and the bill in one app",
    text: [
      "Homes with solar in Pakistan tend to check the inverter in one app, the bill in another and the tariff somewhere else. Four of us joined them into one, and I led the frontend of the mobile app.",
      "Between January and June 2026 I built the first version of most of its screens: sign-up, pairing an inverter, the home dashboard, battery, billing and notifications. My teammates connected them to live data.",
    ],
    facts: [
      ["Team", "Four people, final-year project at GIFT University"],
      ["App", "React Native, Expo, TypeScript, React Query, Zustand"],
      ["Behind it", "One Express and MongoDB API, shared with two web portals"],
    ],
    screens: [
      { src: solarHome, alt: "Home screen with energy flow between panels, battery, house and grid", caption: "Home, with live energy flow" },
      { src: solarAnalyzer, alt: "Solar analyzer with a chart of one day’s production and consumption", caption: "Production and consumption by day, month or year" },
      { src: solarBattery, alt: "Battery screen with weekly cycles, temperature, voltage and state of health", caption: "Battery cycles and health" },
      { src: solarBill, alt: "Bill estimate listing unit slabs, fees and tax", caption: "The bill estimate, broken down by slab, fees and tax" },
    ],
    study: "/work/solariq",
    anchor: "project-solar",
  },
  {
    slug: "store",
    name: "Butt Sanitary & Electric Store",
    status: "In development",
    question: "What’s running low in the shop?",
    short: "In development.",
    color: "#b3202e",
    on: white,
    shot: { src: store, alt: "Store dashboard with stock value, totals and a restock list", caption: "The dashboard with sample records" },
    text: [
      "I started by asking what the person behind the counter needs to see at a glance. For this store it’s what’s running low, and which payments are still due.",
    ],
    facts: [
      ["Status", "In development"],
      ["Built with", "React, TypeScript, React Query and Zustand, with Node.js and a local SQLite database"],
      ["Exports", "Receipts and price lists as PDF"],
    ],
  },
  {
    slug: "phishing-detection",
    name: "Phishing Detection",
    question: "Is this link safe to open?",
    short: "Team project.",
    color: "#17306f",
    on: white,
    shot: { src: scanner, alt: "Phishing detection page with a field for the URL to scan" },
    text: ["Paste a link into a React page. A Flask API runs it through a trained classifier and sends back a prediction. I built this with a team."],
    repo: "https://github.com/Maida-Kosser/Phishing_Detection_System",
  },
  {
    slug: "point-of-sale",
    name: "Point of Sale",
    question: "What does this sale come to?",
    short: "From requirements to receipt.",
    color: "#ffc107",
    on: ink,
    shot: { src: posCrop, alt: "Point of sale menu and product search" },
    text: ["I wrote the requirements, drew the checkout in Figma, then built it in PHP, JavaScript and MySQL, down to the printed receipt."],
    repo: "https://github.com/Maida-Kosser/Point-of-Sale-System",
  },
  {
    slug: "lablink",
    name: "LabLink",
    status: "Academic project",
    question: "Is my lab report ready?",
    short: "A phone app for patients.",
    color: "#0f6b62",
    on: white,
    steps: ["Book a test", "Track it", "Read the report"],
    text: ["Patients arrange a lab test from their phone and come back to the same app for the result. Built with React Native and Firebase."],
    repo: "https://github.com/Maida-Kosser/LabLink",
  },
  {
    slug: "555-management-system",
    name: "555 Management System",
    question: "How many of these are left?",
    short: "Stock and orders for auto parts.",
    color: "#ff5a1f",
    on: ink,
    shot: { src: inventory, alt: "555 Management System sign-in screen", focus: "50% 40%" },
    text: ["Stock, orders, payments, returns and ledgers for an auto parts business. I build the interface with one other developer: the order and payment flows, printable receipts, and making it work on a phone. React, TypeScript and Tailwind CSS."],
    repo: "https://github.com/moazam-attiq/555-Management-System",
  },
];

export const site = {
  name: "Maida Kosser",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://maidakosser-portfolio.vercel.app").replace(/\/$/, ""),
  title: "Maida Kosser, software engineer (React and React Native)",
  description: "Maida Kosser builds React and React Native apps in Gujranwala, Pakistan, from a solar monitoring app to stock and checkout software for shops.",
  email: "maidakosser01@gmail.com",
  github: "https://github.com/Maida-Kosser",
  linkedin: "https://www.linkedin.com/in/maida-kosser/",
  resume: "/Maida-Kosser.pdf",
};

export const intro =
  "I’m Maida Kosser, a software engineer in Gujranwala, Pakistan. I build React and React Native apps that answer the questions people ask in the middle of a working day.";

export const about = {
  heading: "I check the empty screen first",
  text: [
    "What does it show when there’s no data, when the connection drops, or when someone typed the wrong number? On a checkout, a cashier should be able to change a quantity without restarting the sale.",
    "I studied software engineering at GIFT University, graduating with a 3.7 CGPA. I started with frontend internships at CodeAlpha and Elevvo Pathways, then worked across React, Express and MongoDB at U Devs.",
    "From leading the mobile frontend for SolarIQ to building software for a local store, I enjoy bringing design, development, testing and documentation together around the people who will use the result.",
  ],
  quote: {
    text: "She consistently demonstrated strong analytical skills and a solid understanding of core concepts.",
    by: "Moazam Attiq, classmate",
    href: "https://www.linkedin.com/in/maida-kosser/details/recommendations/",
  },
};

export const jobs = [
  { role: "MERN Stack Developer Intern", at: "U Devs", when: "October 2025 to January 2026", did: "React components, Express routes and MongoDB queries." },
  { role: "Frontend Developer Intern", at: "CodeAlpha", when: "September to October 2025" },
  { role: "Frontend Web Development Intern", at: "Elevvo Pathways", when: "September to October 2025" },
];

export const skills: [string, string][] = [
  ["For screens", "React, React Native, Expo, TypeScript, Tailwind CSS."],
  ["For servers", "Node.js, Express, REST APIs and GraphQL."],
  ["For data", "MongoDB, MySQL, SQLite, Firebase."],
  ["Around the work", "Figma, Git, Postman, GitHub Actions, Vercel."],
];

export const education = { school: "GIFT University", degree: "Software Engineering", grade: "CGPA 3.7 of 4.0" };

export const certificates = [
  { name: "HEC Generative AI Training", by: "Top Performer, cohort 2, Pak Angels", when: "March 2026", href: "https://quiz.ideagist.com/ideagist-certificate?cert_hash=bc04b253634b7547", main: true },
  { name: "Google AI Essentials", by: "Google on Coursera", when: "August 2025", href: "https://www.coursera.org/account/accomplishments/verify/BPJ7XKWL1JUZ", main: true },
  { name: "Foundations of User Experience Design", by: "Google on Coursera", when: "January 2024", href: "https://coursera.org/share/bea06b8444a2558fc9672c05ec4ef234", main: true },
  { name: "Python for Beginners", by: "Udemy", when: "October 2024", href: "https://www.udemy.com/certificate/UC-cba4c3d0-a5c8-4b35-a702-689c00405111/" },
  { name: "Google AI Fundamentals", by: "Google on Credly", href: "https://www.credly.com/badges/97d33dd8-e63c-422d-8266-06e8044122d5/linked_in_profile" },
  { name: "Build a Free Website with WordPress", by: "Coursera", when: "March 2025", href: "https://coursera.org/share/48295418d1b1d604a8ec1d7f294daab8" },
  { name: "Use WordPress to Create a Blog for Your Business", by: "Coursera", href: "https://www.coursera.org/account/accomplishments/records/ZHNBX0ZNTC00" },
  { name: "Best Online Video Editor InVideo", by: "Udemy", when: "October 2023", href: "https://www.udemy.com/certificate/UC-b7232883-f0a9-4ef9-ab7a-554dc93280f9/" },
];

/** Items visible in the real dashboard capture. */
export const restockItems: [string, number][] = [
  ["PVC elbow, 1 inch", 0],
  ["Wall-mounted mixer", 3],
  ["Basin waste fitting", 4],
  ["LED panel, 24W", 5],
  ["Double socket", 6],
];

export const toolsUsed = ["Git", "GitHub", "VS Code", "Figma", "Postman", "GitHub Actions", "Vercel", "Jira", "WordPress", "Streamlit"];
