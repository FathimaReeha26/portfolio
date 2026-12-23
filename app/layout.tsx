import type { Metadata, Viewport } from "next";
import { Cinzel, Italiana, Kaushan_Script, Permanent_Marker, Poppins } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { IntroScreen } from "@/components/IntroScreen";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

const caps = Cinzel({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-caps",
  display: "swap",
});

const display = Italiana({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const script = Kaushan_Script({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

const marker = Permanent_Marker({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marker",
  display: "swap",
});

const sans = Poppins({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} — Portfolio`,
    template: `%s — ${site.name}`,
  },
  description: site.tagline,
  openGraph: {
    type: "website",
    title: `${site.name} — Portfolio`,
    description: site.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Portfolio`,
    description: site.tagline,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  description: site.tagline,
  email: site.email,
  sameAs: site.socials.map((social) => social.href),
};

/* Runs before first paint: marks JS availability, which reveals the
   SSR intro poster, and restores the visitor's pause choice. */
const jsFlagScript = `(function(c){c.add('js');try{if(localStorage.getItem('motion')==='off')c.add('motion-off')}catch(e){}})(document.documentElement.classList)`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${caps.variable} ${marker.variable} ${display.variable} ${script.variable} ${sans.variable} flex min-h-screen flex-col bg-night font-sans text-snow antialiased`}
      >
        <script dangerouslySetInnerHTML={{ __html: jsFlagScript }} />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[110] focus:rounded-md focus:bg-night focus:px-4 focus:py-2 focus:text-md focus:text-snow"
          >
            Skip to content
          </a>
          <IntroScreen />
          <SiteNav />
          <main id="main-content" className="w-full flex-1 overflow-x-clip">
            {children}
          </main>
          <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
