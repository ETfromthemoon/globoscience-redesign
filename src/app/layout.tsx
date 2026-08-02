import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import SmoothScroll from "./_components/smooth-scroll";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://globoscience.com"),
  title: {
    default: "GloboScience Inc. | Regulatory Intelligence",
    template: "%s | GloboScience",
  },
  description:
    "Architects of innovative regulatory pathways from molecule to marketplace. We transform scientific complexity into decisive global progress.",
  openGraph: {
    title: "GloboScience Inc.",
    description: "Strategic regulatory intelligence for therapies without precedent.",
    url: "https://globoscience.com",
    siteName: "GloboScience Inc.",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GloboScience Inc.",
    description: "Strategic regulatory intelligence for therapies without precedent.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${cormorant.variable}`}>
      <body className="font-body antialiased">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
