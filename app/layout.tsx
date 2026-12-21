import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

// 2. Your custom SEO & Metadata
export const metadata: Metadata = {
  metadataBase: new URL("https://aghanaveed.vercel.app"), // Note: using .app based on your schema.org link
  title: {
    default: "Syed Naveed Abbas — Full-Stack Engineer & AI Architect",
    template: "%s | Agha Naveed",
  },
  description:
    "Expert Full-Stack Software Engineer specialized in MERN Stack, Next.js, and offline AI systems. Building high-performance architectures like Vextor AI.",
  keywords: [
    "Agha Naveed",
    "Syed Naveed Abbas",
    "Software Engineer Pakistan",
    "AI Architect",
    "MERN Stack Developer",
    "Next.js Expert",
    "Vextor AI",
    "Computer Vision Engineer",
    "Offline AI Systems",
  ],
  authors: [{ name: "Syed Naveed Abbas" }],
  creator: "Syed Naveed Abbas",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aghanaveed.vercel.app",
    title: "Syed Naveed Abbas — Engineer & AI Architect",
    description: "Full-Stack Software Engineer specializing in scalable systems and AI.",
    siteName: "Syed Naveed Abbas Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Syed Naveed Abbas — AI Architect",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Syed Naveed Abbas — Engineer & AI Architect",
    description: "Full-Stack Software Engineer specializing in scalable systems and AI.",
    images: ["/og-image.jpg"],
    creator: "@naveed_kazmi31",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// 3. Updated Viewport to match the new dark theme
export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Without JavaScript nothing would reveal the content that GSAP animates in, so show it all. */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: "<style>.pre-panel{clip-path:none!important}.pre-fade,.pre-img{opacity:1!important}.pre-icons>li,.pre-group [data-slide]{opacity:1!important}</style>",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Syed Naveed Abbas",
              url: "https://aghanaveed.vercel.app",
              jobTitle: "Full-Stack Software Engineer & AI Architect",
              knowsAbout: [
                "Full-Stack Development",
                "MERN Stack",
                "Artificial Intelligence",
                "Computer Vision",
                "Next.js",
              ],
              sameAs: [
                "https://github.com/agha-naveed",
                "https://linkedin.com/in/agha-naveed",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}