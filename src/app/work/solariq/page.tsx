import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import analyzer from "@/assets/solar analyzer.png";
import devices from "@/assets/device manage.png";
import { TopBar } from "@/components/TopBar";
import { SolarScreenExplorer } from "@/components/SolarScreenExplorer";
import { ProjectLayers } from "@/components/ProjectLayers";
import { ProjectWalkthrough } from "@/components/ProjectWalkthrough";
import { SolarRoles } from "@/components/SolarRoles";
import { projects, site } from "@/content/portfolio";

const project = projects.find((p) => p.slug === "solariq")!;
const title = "SolarIQ case study";
const description = "How I built the first version of the screens for SolarIQ, a React Native app for homes with solar panels in Pakistan.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/work/solariq" },
  openGraph: { type: "article", siteName: site.name, url: "/work/solariq", title, description, images: ["/opengraph-image.png"] },
};

const pairing = [
  ["Add the datalogger", "Scan its QR code, or type the number if the label is worn or out of reach."],
  ["Put it on Wi-Fi", "Pick the network and enter the password."],
  ["Confirm the inverter", "Choose from the ones it found and check the details before pairing."],
  ["Describe the system", "Name it, then add the installation and battery type."],
  ["See the first reading", "Setup ends on the home screen."],
];

const parts = [
  ["The inverter", "Reports production, battery and grid readings to the Solarman service."],
  ["The SolarIQ API", "Express and MongoDB. Collects the readings, holds tariffs, estimates the bill and predicts battery health with a Python model."],
  ["Three clients", "The phone app, a portal for equipment makers and one for administrators. All three use the same API. The phone app asks for new readings every five minutes."],
];

export default function SolarIQ() {
  return (
    <>
      <a className="skip" href="#story">
        Skip to the case study
      </a>
      <main>
      <div className="study-top" style={{ "--field": project.color, "--on": project.on } as CSSProperties}>
        <TopBar />
        <h1>SolarIQ</h1>
        <div className="say">
          <p>Solar Energy Monitoring and Management Platform — a final-year team project connecting a mobile app, admin portal and OEM portal.</p>
        </div>
        <dl className="facts">
          <div><dt>Project</dt><dd>{project.status}</dd></div>
          <div>
            <dt>My part</dt>
            <dd>React Native mobile frontend, API integration assistance, testing and technical documentation</dd>
          </div>
          <div>
            <dt>Team</dt>
            <dd>Moazam Attiq, Ammar Qaiser, Ibrahim Iyaz and me</dd>
          </div>
          <div>
            <dt>When</dt>
            <dd>January to June 2026, final-year project at GIFT University</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>React Native, React.js, Node.js, Express.js, MongoDB</dd>
          </div>
        </dl>
        <Image src={analyzer} alt="SolarIQ solar analyzer screen" quality={90} sizes="(max-width: 44rem) 90vw, 25rem" loading="eager" fetchPriority="high" />
      </div>

      <div id="story" className="study">
        <section>
          <h2>Three places to check, and a bill to work out by hand</h2>
          <div className="say">
            <p>A home with solar in Pakistan usually has one app for the inverter, another for the bill, and a tariff that changes with the time of day and the distribution company. Working out the bill means doing the sums yourself.</p>
            <p>SolarIQ brings those together. I started on it in January 2026 with the sign-up and home screens.</p>
          </div>
        </section>

        <section>
          <h2>Pairing comes before anything useful</h2>
          <div className="say">
            <p>The app shows nothing until it can reach the inverter, and that means getting a small box called a datalogger onto the home Wi-Fi. I built it as fifteen short screens. Most of them ask for one thing.</p>
          </div>
          <ol className="stages">
            {pairing.map(([step, detail]) => (
              <li key={step}>
                <h3>{step}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="night">
          <Image src={devices} alt="SolarIQ connected device management screen" quality={90} sizes="(max-width: 44rem) 90vw, 26rem" />
          <div>
            <h2>Connected devices, at a glance</h2>
            <div className="say">
              <p>The panels are at zero, the battery is at 100%, and the house is using 1.0 kW. Listed as numbers, you’d have to join those up yourself.</p>
              <p>So the energy flow comes first. Panels, battery, house and grid sit around the inverter, and a line lights up where power is moving. The day’s totals follow underneath.</p>
            </div>
          </div>
        </section>

        <ProjectWalkthrough name="SolarIQ" src="/walkthroughs/solariq.webm" steps={["Mobile energy monitoring", "Battery & billing analytics", "Installer tools & satellite roof analysis", "Admin and OEM portals"]} />
        <SolarRoles />
        <SolarScreenExplorer />
        <ProjectLayers layers={[{ label: "The need", title: "A clearer view of home energy.", detail: "Solar users need to understand their production, battery and electricity bill together." }, { label: "The interface", title: "Energy flow comes first.", detail: "The mobile dashboard brings the panels, battery, home and grid together before showing the day's totals." }, { label: "My contribution", title: "Leading the mobile frontend.", detail: "I built the first version of most mobile screens, including sign-up, pairing, home, billing and notifications. My teammates were responsible for backend and IoT development." }, { label: "The tools", title: "Building for mobile.", detail: "React Native, Expo, TypeScript, React Query and Zustand, connected to a shared Express and MongoDB API." }]} />

        <section>
          <h2>Screens first, then shared parts</h2>
          <div className="say">
            <p>Most of the first version came together in one week in January: sign-up, pairing, home, billing, notifications, device management and the installer tools. Then I went back and broke sign-up and home into shared components.</p>
            <p>In May and June I added the WhatsApp alert sign-up, a screen for homes with more than one device, and the settings pages. Settings had been part of the home navigation by then, so I moved it into a stack of its own.</p>
          </div>
        </section>

        <section>
          <h2>How the pieces connect</h2>
          <ol className="parts">
            {parts.map(([part, detail]) => (
              <li key={part}>
                <h3>{part}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
          <div className="say credit">
            <p>My teammates completed the backend and IoT development, including bill calculation and battery analytics. I assisted with API integration alongside my mobile frontend work.</p>
            <p>My focus was the mobile interface: turning the pairing process and energy readings into screens people could navigate and understand. React Query and Zustand supported the mobile app; Express and MongoDB supported the shared API.</p>
          </div>
        </section>
        <section>
          <p className="kicker">TESTING / DOCUMENTATION / LEARNING</p>
          <h2>Clarity beyond the screen</h2>
          <div className="say">
            <p>Alongside the mobile frontend, I contributed to technical documentation and software testing, identifying UI issues and supporting bug fixes as the team developed the platform.</p>
            <p>A key design challenge was making a complex energy system understandable on a small screen. The mobile experience uses a visual energy flow, short pairing steps, and shared UI components to make the information easier to navigate.</p><p>My takeaway: bring interface design, API integration, testing and documentation together early, especially when different teammates own different parts of the system.</p>
          </div>
        </section>
      </div>
      </main>

      <footer className="study-end">
        <p>
          <Link href="/work/555-management-system">Next, 555 Management System</Link>
        </p>
        <p>
          <a href={`mailto:${site.email}`}>Ask me about SolarIQ</a>
        </p>
      </footer>
    </>
  );
}
