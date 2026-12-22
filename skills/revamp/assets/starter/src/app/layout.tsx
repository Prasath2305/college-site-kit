import type { Metadata, Viewport } from "next";
import { Anek_Tamil } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { college } from "@/data/site";
import "./globals.css";

// TODO choose the typeface for this college and record the reason in docs/design.md, then delete this line.
const main = Anek_Tamil({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-main",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(college.url),
  title: { default: `${college.name}, ${college.place}`, template: `%s, ${college.brand[0]}` },
  description: college.description,
  // A pitch must never compete with the college's real site in search results.
  robots: college.concept ? { index: false, follow: false } : undefined,
};

// Same value as --ink in globals.css.
export const viewport: Viewport = { themeColor: "#22262b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={main.variable} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
