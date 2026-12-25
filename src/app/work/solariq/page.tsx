import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import home from "@/assets/solar-home.webp";
import { TopBar } from "@/components/TopBar";
import { SolarScreenExplorer } from "@/components/SolarScreenExplorer";
import { ProjectLayers } from "@/components/ProjectLayers";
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
          <p>A phone app that shows a home what its solar panels are making, how the battery is doing, and roughly what the electricity bill will be.</p>
        </div>
        <dl className="facts">
          <div><dt>Project</dt><dd>{project.status}</dd></div>
          <div>
            <dt>My part</dt>
            <dd>Led the frontend of the mobile app</dd>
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
            <dd>React Native, Expo, TypeScript, React Query, Zustand</dd>
          </div>
        </dl>
        <Image src={home} alt="SolarIQ home screen" quality={90} sizes="(max-width: 44rem) 90vw, 25rem" loading="eager" fetchPriority="high" />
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
          <Image src={home} alt="Energy flow at 8:58 in the evening: panels 0 W, battery 100%, house using 1.0 kW, grid marked Buy" quality={90} sizes="(max-width: 44rem) 90vw, 26rem" />
          <div>
            <h2>The home screen at two minutes to nine</h2>
            <div className="say">
              <p>The panels are at zero, the battery is at 100%, and the house is using 1.0 kW. Listed as numbers, you’d have to join those up yourself.</p>
              <p>So the energy flow comes first. Panels, battery, house and grid sit around the inverter, and a line lights up where power is moving. The day’s totals follow underneath.</p>
            </div>
          </div>
        </section>

        <SolarRoles />
        <SolarScreenExplorer />
        <ProjectLayers layers={[{ label: "The need", title: "A clearer view of home energy.", detail: "Solar users need to understand their production, battery and electricity bill together." }, { label: "The interface", title: "Energy flow comes first.", detail: "The mobile dashboard brings the panels, battery, home and grid together before showing the day's totals." }, { label: "My contribution", title: "Leading the mobile frontend.", detail: "I built the first version of most mobile screens, including sign-up, pairing, home, billing and notifications. My teammates connected them to live data." }, { label: "The tools", title: "Building for mobile.", detail: "React Native, Expo, TypeScript, React Query and Zustand, connected to a shared Express and MongoDB API." }]} />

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
            <p>My teammates led the backend, bill calculation and battery model. I assisted with API integration alongside my mobile frontend work.</p>
            <p>My focus was the mobile interface: turning the pairing process and energy readings into screens people could navigate and understand. React Query and Zustand supported the mobile app; Express and MongoDB supported the shared API.</p>
          </div>
        </section>
        <section>
          <p className="kicker">TESTING / DOCUMENTATION / LEARNING</p>
          <h2>Clarity beyond the screen</h2>
          <div className="say">
            <p>Alongside the mobile frontend, I contributed to technical documentation and software testing, identifying UI issues and supporting bug fixes as the team developed the platform.</p>
            <p>A key challenge was making a complex energy system understandable on a small screen. The experience reinforced the value of clear states, shared components and close collaboration between frontend and backend work.</p>
          </div>
        </section>
      </div>
      </main>

      <footer className="study-end">
        <p>
          <Link href="/#store">Next, the store dashboard</Link>
        </p>
        <p>
          <a href={`mailto:${site.email}`}>Ask me about SolarIQ</a>
        </p>
      </footer>
    </>
  );
}
