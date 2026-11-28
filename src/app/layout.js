import { Inter } from "next/font/google";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import { Motion } from "../components/motion";
import { Chatbot } from "../components/chatbot";
import { ConsentBanner } from "../components/consent-banner";
import { SITE_URL } from "../lib/site-config";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Corevolvix | Business, Technology & AI Consulting",
    template: "%s | Corevolvix",
  },
  description: "Corevolvix helps organisations improve processes, modernise technology, apply AI responsibly and build scalable enterprise architecture.",
  icons: { 
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" }
    ], 
    apple: "/apple-touch-icon.png",
    other: [
      { rel: "icon", url: "/favicon-512.png", sizes: "512x512", type: "image/png" }
    ]
  },
  openGraph: { title: "Corevolvix", description: "Smart Evolution for a Digital World", type: "website", locale: "en_GB" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <Chatbot />
        <ConsentBanner />
        <Motion />
      </body>
    </html>
  );
}
