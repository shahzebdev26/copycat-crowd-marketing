import type { Metadata } from "next";
import "./globals.css";
import { SITE_URL, PLAY_URL, ON_PLAY_STORE } from "@/lib/site";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { GameBackground } from "@/components/GameBackground";
import { MotionRoot } from "@/components/anim/MotionRoot";
import { MOTION_BOOT } from "@/lib/motion";


const TITLE = "Copycat Crowd: Copy the Leader | Free 3D Multiplayer Party Game";
const DESCRIPTION =
  `Copycat Crowd is a free 3D party game ${ON_PLAY_STORE ? "for" : "coming soon to"} Android: watch the leader's moves, copy them fast and outscore up to 6 friends. Collect heroes, open crates and play in private rooms.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s | Copycat Crowd" },
  description: DESCRIPTION,
  applicationName: "Copycat Crowd",
  keywords: [
    "Copycat Crowd", "copycat game", "copy the leader game", "party game", "multiplayer party game",
    "memory game", "simon says game", "games to play with friends", "3D party game", "Android party game",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Copycat Crowd",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/images/feature-graphic.png", width: 1024, height: 500, alt: "Copycat Crowd heroes on stage" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/feature-graphic.png"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  ...(ON_PLAY_STORE && { other: { "google-play-app": "app-id=com.hasan.copycatcrowd" } }),
};

// Structured data: tells Google (and AI search engines) exactly what this site is about.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Copycat Crowd",
      alternateName: ["Copycat Crowd game", "Copycat Crowd: Copy the Leader"],
      publisher: { "@id": `${SITE_URL}/#org` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: "TechSparks",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      email: "techsparks.co@gmail.com",
    },
    {
      "@type": ["VideoGame", "MobileApplication"],
      "@id": `${SITE_URL}/#game`,
      name: "Copycat Crowd",
      url: SITE_URL,
      description: DESCRIPTION,
      image: `${SITE_URL}/images/feature-graphic.png`,
      applicationCategory: "GameApplication",
      operatingSystem: "Android",
      genre: ["Party", "Casual", "Memory"],
      gamePlatform: "Android",
      playMode: ["MultiPlayer"],
      numberOfPlayers: { "@type": "QuantitativeValue", minValue: 1, maxValue: 7 },
      ...(ON_PLAY_STORE && {
        installUrl: PLAY_URL,
        downloadUrl: PLAY_URL,
        sameAs: [PLAY_URL],
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock" },
      }),
      publisher: { "@id": `${SITE_URL}/#org` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT }} />
      </head>
      <body className="antialiased min-h-screen flex flex-col justify-between relative">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
        <GameBackground />
        <MotionRoot />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
