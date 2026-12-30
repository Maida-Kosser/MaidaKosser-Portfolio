/* All site copy lives here. To add a project, append to `projects`:
   its question joins the opening list and its panel joins the work section. */
import type { StaticImageData } from "next/image";
import solarSplash from "@/assets/splash screen.jpg";
import solarAnalyzer from "@/assets/solar analyzer.png";
import solarBattery from "@/assets/battery health.png";
import solarBill from "@/assets/billing.png";
import store from "@/assets/bss-customer-public.webp";
import scanner from "@/assets/scanner.webp";
import solarDevice from "@/assets/device manage.png";
import solarInstaller from "@/assets/installer analyzer.png";
import solarDirect from "@/assets/direct kw recommendation.png";
import solarLoad from "@/assets/load base recommendation.png";
import solarRoof from "@/assets/roof image.png";
import solarChat from "@/assets/chatbot.png";
import solarNotifications from "@/assets/notifications.png";
import solarOptimization from "@/assets/optimization.png";
import labHome from "@/assets/user app page.jpg";
import labTests from "@/assets/patient test page.jpg";
import labCheckout from "@/assets/checkout page.jpg";
import labAdmin from "@/assets/lablinkadmin.jpg";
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
  live?: string;
  prototype?: string;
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
    short: "Final-year project · Mobile frontend",
    color: "#1d4fe0",
    on: white,
    phone: true,
    shot: { src: solarAnalyzer, alt: "SolarIQ solar analyzer with production and consumption chart", caption: "Solar analyzer" },
    heading: "SolarIQ puts the roof, the battery and the bill in one app",
    text: [
      "Homes with solar in Pakistan tend to check the inverter in one app, the bill in another and the tariff somewhere else. SolarIQ brings them into one platform, and I focused on the React Native mobile frontend, assisting with API integration, documentation and testing.",
      "Between January and June 2026 I implemented mobile screens including sign-up, inverter pairing, the home dashboard, battery, billing and notifications. The platform connects to shared backend and IoT services.",
    ],
    facts: [
      ["Project", "Final-year project at GIFT University"],
      ["App", "React Native, Expo, TypeScript, React Query, Zustand"],
      ["Behind it", "One Express and MongoDB API, shared with two web portals"],
    ],
    screens: [
      { src: solarAnalyzer, alt: "Solar analyzer chart", caption: "Solar production and consumption reports" },
      { src: solarBattery, alt: "Battery health dashboard", caption: "Battery health and cycles" },
      { src: solarBill, alt: "Billing dashboard with meter reading history", caption: "Estimated bill and meter readings" },
      { src: solarInstaller, alt: "Installer analyzer options", caption: "Installer Analyzer" },
      { src: solarDirect, alt: "kW-based system recommendation form", caption: "Direct kW recommendation" },
      { src: solarLoad, alt: "Load-based solar sizing form", caption: "Load-based recommendation" },
      { src: solarRoof, alt: "Satellite roof boundary interface", caption: "Roof image analysis" },
      { src: solarChat, alt: "SolarIQ AI Chat interface", caption: "AI chatbot" },
      { src: solarNotifications, alt: "SolarIQ notification list", caption: "Notifications" },
      { src: solarOptimization, alt: "Solar optimization recommendations", caption: "Optimization" },
      { src: solarDevice, alt: "Connected inverter and battery devices", caption: "Device management" },
      { src: solarSplash, alt: "SolarIQ app splash screen", caption: "App launch" },
    ],
    study: "/work/solariq",
    anchor: "project-solar",
  },
  {
    slug: "matchmaking",
    name: "Matchmaking by PrimeX",
    status: "Deployed web application",
    question: "How can I discover and connect with the right people?",
    short: "Full-stack web application · PHP & MySQL",
    color: "#8b2649",
    on: white,
    steps: ["Create a profile", "Discover matches", "Start a conversation", "Manage membership"],
    text: [
      "A matchmaking platform with separate member and administrator experiences. Members can create profiles, discover matches and exchange messages, while administrators manage accounts, activity and membership records.",
      "I built the PHP and MySQL application around role-based access, account validation, profile discovery and membership rules. The premium checkout demonstrates the subscription lifecycle without processing real payments.",
    ],
    facts: [
      ["Frontend", "HTML, CSS and JavaScript"],
      ["Backend", "PHP and MySQL"],
      ["Hosting", "InfinityFree"],
      ["Payment flow", "Simulated subscription; no real charge"],
    ],
    live: "https://matchmaking-by-primex.free.nf/home.php",
  },
  {
    slug: "555-management-system",
    name: "555 Management System",
    question: "How many of these are left?",
    short: "Stock and orders for auto parts.",
    color: "#ff5a1f",
    on: ink,
    shot: { src: inventory, alt: "555 Management System sign-in screen", caption: "Actual public sign-in screen; internal records are not shown", focus: "50% 40%" },
    text: ["Stock, orders, payments, returns and ledgers for an auto parts business. I build the interface with one other developer: the order and payment flows, printable receipts, and making it work on a phone. React, TypeScript, Tailwind CSS and NestJS."],
    repo: "https://github.com/moazam-attiq/555-Management-System",
    live: "https://555-management-system.vercel.app/login",
  },
  {
    slug: "store",
    live: "https://butt-sanitary-store.vercel.app/login",
    name: "Butt Sanitary & Electric Store",
    status: "In development",
    question: "What’s running low in the shop?",
    short: "In development.",
    color: "#b3202e",
    on: white,
    shot: { src: store, alt: "Customer management page, totals and search filters", caption: "Customer management interface (customer records omitted)" },
    text: [
      "I started by asking what the person behind the counter needs to see at a glance. For this store it’s what’s running low, and which payments are still due.",
    ],
    facts: [
      ["Status", "In development"],
      ["Built with", "React, TypeScript, React Query, Zustand and IndexedDB browser-local data"],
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
    steps: ["Product search", "Inventory", "Checkout", "Payment", "Receipt"],
    text: ["I prepared requirements, Figma wireframes, system diagrams and final documentation, and implemented a POS application using HTML, CSS, JavaScript, PHP and MySQL."],
    repo: "https://github.com/Maida-Kosser/Point-of-Sale-System",
    prototype: "https://www.figma.com/proto/mswVXeA0to7vIUZU5QXc6B/SCD-Project?node-id=0-1&t=Z9OHn7tnISFLZxhS-1",
  },
  {
    slug: "lablink",
    name: "LabLink",
    status: "Academic mobile application",
    question: "How can I book a laboratory test?",
    short: "A phone app for patients.",
    color: "#0f6b62",
    on: white,
    shot: { src: labHome, alt: "LabLink patient home screen with test categories", caption: "Patient home screen" },
    phone: true,
    screens: [
      { src: labTests, alt: "LabLink patient test catalogue", caption: "Browse available tests" },
      { src: labCheckout, alt: "LabLink checkout with booking summary and confirmation", caption: "Confirm the booking" },
      { src: labAdmin, alt: "LabLink administration screen with test orders", caption: "Administration and test orders" },
    ],
    steps: ["Sign in", "Choose a test", "Book the test", "Track status", "Receive reports"],
    text: ["A React Native mobile application for laboratory test booking, supported by Firebase authentication and Firestore, with documented status tracking and report delivery."],
    repo: "https://github.com/Maida-Kosser/LabLink",
  },

];

export const site = {
  name: "Maida Kosser",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://maidakosser-portfolio.vercel.app").replace(/\/$/, ""),
  title: "Maida Kosser | Full-Stack Software Developer",
  description: "Maida Kosser is a Software Engineer in Gujranwala, Pakistan, building MERN and PHP/MySQL web applications, React Native mobile experiences, and supporting testing and documentation.",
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
    "I graduated from GIFT University in 2026 with a BS in Software Engineering and a CGPA of 3.70/4.00. I started with frontend internships at CodeAlpha and Elevvo Pathways, then worked across React, Express and MongoDB at U Devs.",
    "From implementing the mobile frontend for SolarIQ to building software for a local store, I enjoy bringing design, development, testing and documentation together around the people who will use the result.",
  ],
  quote: {
    text: "She consistently demonstrated strong analytical skills and a solid understanding of core concepts.",
    by: "Moazam Attiq, classmate",
    href: "https://www.linkedin.com/in/maida-kosser/details/recommendations/",
  },
};

export const jobs = [
  { role: "MERN Stack Developer Intern", at: "U Devs", when: "October 2025 to January 2026", did: "React components, Express routes and MongoDB queries. Designed a responsive school website using HTML, CSS, Bootstrap and JavaScript, then translated layouts into reusable React components." },
  { role: "Frontend Developer Intern", at: "CodeAlpha", when: "September to October 2025", did: "Built responsive frontend internship projects including an interactive image gallery, calculator and portfolio, using HTML, CSS and JavaScript with input validation, event handling and keyboard navigation." },
  { role: "Frontend Web Development Intern", at: "Elevvo Pathways", when: "September to October 2025", did: "Completed a frontend web development internship and received the completion certificate." },
];

export const skills: [string, string][] = [
  ["For screens", "React, React Native, Expo, TypeScript, Tailwind CSS."],
  ["For servers", "Node.js, Express, PHP and REST APIs."],
  ["For data", "MongoDB, MySQL, SQLite, Firebase."],
  ["Around the work", "Figma, Git, Postman, GitHub Actions, Vercel."],
];

export const education = { school: "GIFT University", degree: "BS Software Engineering", grade: "2026 · CGPA 3.70/4.00" };

export const certificates = [
  { name: "HEC Generative AI Top Performer", by: "HEC Generative AI Training, cohort 2, Pak Angels", when: "March 2026", href: "https://quiz.ideagist.com/ideagist-certificate?cert_hash=bc04b253634b7547", main: true },
  { name: "Google AI Essentials Specialization", by: "Google on Coursera", href: "https://lnkd.in/dgU-UWQ7", main: true },
  { name: "Google AI Essentials", by: "Google on Coursera", when: "August 2025", href: "https://www.coursera.org/account/accomplishments/verify/BPJ7XKWL1JUZ", main: true },
  { name: "Foundations of User Experience Design", by: "Google on Coursera", when: "January 2024", href: "https://coursera.org/share/bea06b8444a2558fc9672c05ec4ef234", main: true },
  { name: "Python for Beginners", by: "Udemy", when: "October 2024", href: "https://www.udemy.com/certificate/UC-cba4c3d0-a5c8-4b35-a702-689c00405111/" },
  { name: "Google AI Fundamentals", by: "Google on Credly", href: "https://www.credly.com/badges/97d33dd8-e63c-422d-8266-06e8044122d5/linked_in_profile" },
  { name: "Build a Free Website with WordPress", by: "Coursera", when: "March 2025", href: "https://coursera.org/share/48295418d1b1d604a8ec1d7f294daab8" },
  { name: "Use WordPress to Create a Blog for Your Business", by: "Coursera", href: "https://www.coursera.org/account/accomplishments/records/ZHNBX0ZNTC00" },
  { name: "Digital Video Editor (DVE)", by: "InVideo (Udemy course)", when: "October 2023", href: "https://www.udemy.com/certificate/UC-b7232883-f0a9-4ef9-ab7a-554dc93280f9/" },
];

/** Illustrative restock items used by the interactive demo. */
export const restockItems: [string, number][] = [
  ["PVC elbow, 1 inch", 0],
  ["Wall-mounted mixer", 3],
  ["Basin waste fitting", 4],
  ["LED panel, 24W", 5],
  ["Double socket", 6],
];

export const toolsUsed = ["Git", "GitHub", "VS Code", "Figma", "Postman", "GitHub Actions", "Vercel", "Jira", "WordPress", "Streamlit"];
