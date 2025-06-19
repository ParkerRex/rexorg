import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";


const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rex.org - AI Development & Strategy Solutions",
  description: "We work with companies to bring them up the value ladder in AI and help them onboard into the AI world. Expert AI consulting and implementation services.",
  keywords: "AI consulting, artificial intelligence strategy, AI implementation, machine learning solutions, AI transformation, business AI adoption",
  authors: [{ name: "Rex.org" }],
  creator: "Rex.org",
  publisher: "Rex.org",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://rex.org"),
  openGraph: {
    title: "Rex.org - AI Development & Strategy Solutions",
    description: "We work with companies to bring them up the value ladder in AI and help them onboard into the AI world.",
    url: "https://rex.org",
    siteName: "Rex.org",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rex.org - AI Development & Strategy Solutions",
    description: "We work with companies to bring them up the value ladder in AI and help them onboard into the AI world.",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Rex.org",
    "description": "We work with companies to bring them up the value ladder in AI and help them onboard into the AI world.",
    "url": "https://rex.org",
    "logo": "https://rex.org/logo.png",
    "sameAs": [],
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "availableLanguage": ["English"]
    },
    "offers": {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": "AI Consulting and Implementation",
        "description": "Expert AI consulting services to help companies adopt and implement artificial intelligence solutions"
      }
    }
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistMono.variable} font-mono antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
