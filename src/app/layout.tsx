import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const SITE_NAME = "Nova Book — 3D Product Showcase";
const DESCRIPTION =
  "Portfolio demo: a scroll-driven 3D product page for Nova Book, a fictional laptop. Built with Next.js, React Three Fiber and GSAP.";

// Vercel sets VERCEL_PROJECT_PRODUCTION_URL at build time.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: SITE_NAME,
  description: DESCRIPTION,
  applicationName: "Nova Showcase",
  authors: [{ name: "Greg T.", url: "https://greg-t-portfolio.vercel.app" }],
  openGraph: {
    type: "website",
    title: SITE_NAME,
    description: DESCRIPTION,
    siteName: "Nova Showcase (portfolio demo)",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
