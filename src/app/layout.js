import "./globals.css";
import { Inter, Space_Grotesk } from "next/font/google";
import { profile } from "./data/profile";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });

const description =
  "Chetan Shrestha: AI/ML engineer and MS in Artificial Intelligence student at the University of Wyoming. Generative AI, agentic automation, computer vision and full-stack development.";

export const metadata = {
  metadataBase: new URL(profile.website),
  title: { default: "Chetan Shrestha | AI/ML Engineer", template: "%s | Chetan Shrestha" },
  description,
  keywords: [
    "Chetan Shrestha",
    "AI Engineer",
    "Machine Learning",
    "Generative AI",
    "Agentic AI",
    "University of Wyoming",
    "Portfolio",
  ],
  authors: [{ name: profile.name, url: profile.website }],
  openGraph: {
    type: "website",
    url: profile.website,
    title: "Chetan Shrestha | AI/ML Engineer",
    description,
    siteName: "Chetan Shrestha",
    images: [{ url: "/images/profile.jpg", width: 413, height: 531, alt: profile.name }],
  },
  twitter: { card: "summary", title: "Chetan Shrestha | AI/ML Engineer", description },
  robots: { index: true, follow: true },
  // Versioned URLs so browsers drop any cached old favicon. Bump v= when the icon changes.
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "48x48" },
      { url: "/icon.png?v=2", type: "image/png", sizes: "512x512" },
      { url: "/icon-192.png?v=2", type: "image/png", sizes: "192x192" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: { url: "/apple-icon.png?v=2", sizes: "180x180" },
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#07070c" },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.website,
  jobTitle: "Graduate Research & Teaching Assistant",
  affiliation: { "@type": "CollegeOrUniversity", name: "University of Wyoming" },
  alumniOf: [{ "@type": "CollegeOrUniversity", name: "Jain (Deemed-to-be University)" }],
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: ["Artificial Intelligence", "Machine Learning", "Generative AI", "Computer Vision", "Web Development"],
};

// Applies the saved theme before first paint to avoid a flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.classList.toggle('dark',t==='dark')}catch(e){document.documentElement.classList.add('dark')}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
