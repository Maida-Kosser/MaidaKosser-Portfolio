import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/content/portfolio";
import "./globals.css";

const mona = localFont({
  src: "../assets/MonaSans.woff2",
  weight: "200 900",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
  variable: "--font-mona",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, url: "/", title: site.title, description: site.description, locale: "en" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#1d4fe0", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={mona.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
