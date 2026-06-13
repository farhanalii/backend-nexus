import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import CursorGlow from "@/components/effects/CursorGlow";
import { PROFILE } from "@/constants/data";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const description =
  "Senior Backend Engineer in Manchester, UK with 7+ years of experience building production APIs, ERP platforms and cloud infrastructure with Python, FastAPI, PostgreSQL, Docker and AWS.";

export const metadata: Metadata = {
  metadataBase: new URL("https://muhammadfarhan.work"),
  title: {
    default: `${PROFILE.name} · Senior Backend Engineer`,
    template: `%s · ${PROFILE.name}`,
  },
  description,
  keywords: [
    "Senior Backend Engineer",
    "Python Developer UK",
    "FastAPI",
    "PostgreSQL",
    "AWS",
    "Manchester",
    "Backend Developer",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.github }],
  openGraph: {
    title: `${PROFILE.name} — Senior Backend Engineer`,
    description,
    type: "website",
    locale: "en_GB",
    url: "https://muhammadfarhan.work",
    siteName: PROFILE.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — Senior Backend Engineer`,
    description,
  },
  robots: { index: true, follow: true },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: PROFILE.title,
  email: PROFILE.email,
  url: "https://muhammadfarhan.work",
  address: { "@type": "PostalAddress", addressLocality: "Manchester", addressCountry: "GB" },
  sameAs: [PROFILE.linkedin, PROFILE.github],
  knowsAbout: ["Python", "FastAPI", "PostgreSQL", "Docker", "AWS", "Kubernetes", "CI/CD"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" data-theme="dark" suppressHydrationWarning>
      <head>
        {/* Apply persisted theme before first paint to avoid a flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="light")document.documentElement.dataset.theme="light"}catch(e){}`,
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrains.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <CursorGlow />
          {children}
        </SmoothScroll>
        <div className="noise" aria-hidden />
      </body>
    </html>
  );
}
