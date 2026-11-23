import type { Metadata, Viewport } from "next";
import "./globals.css";
import { profile } from "@/lib/data";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://your-domain.com"; // TODO: your real domain
const NAME = "Jason Sianandar";
const TITLE = `${NAME} | Full Stack Developer`;
const DESCRIPTION =
  "Portfolio of Jason Sianandar, a Full Stack Developer in Indonesia with 3+ years of experience in Next.js, React, Vue.js, Node.js and Laravel, and Co-Founder of Moncode, a web development studio.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: `%s | ${NAME}`,
  },
  description: DESCRIPTION,
  applicationName: `${NAME} Portfolio`,
  authors: [{ name: NAME, url: SITE_URL }],
  creator: NAME,
  keywords: [
    "Jason Sianandar",
    "Full Stack Developer",
    "Web Developer Indonesia",
    "Next.js Developer",
    "React Developer",
    "Vue.js Developer",
    "Laravel Developer",
    "Moncode",
    "Freelance Web Developer Jakarta",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: `${NAME} Portfolio`,
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // verification: { google: "your-google-search-console-token" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFF7F2" },
    { media: "(prefers-color-scheme: dark)", color: "#161E2F" },
  ],
};

// Structured data so search engines understand who you are.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: NAME,
      url: SITE_URL,
      jobTitle: "Full Stack Developer",
      email: `mailto:${profile.email}`,
      address: { "@type": "PostalAddress", addressCountry: "ID" },
      sameAs: [profile.linkedin, profile.github],
      knowsAbout: [
        "Next.js",
        "React",
        "Vue.js",
        "Node.js",
        "Laravel",
        "TypeScript",
        "Web Development",
      ],
      worksFor: {
        "@type": "Organization",
        name: "Moncode",
        url: "https://moncode.id",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${NAME} Portfolio`,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

// Runs before first paint so there is no flash of the wrong theme.
const themeScript = `try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
