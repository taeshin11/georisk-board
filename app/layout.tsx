import Script from 'next/script'
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: 'GeoRisk Board | Real-Time Intelligence',
    template: '%s | GeoRisk Board'
  },
  description: 'Geopolitical risk scores, country stability ratings, and political risk analysis for global investors and analysts',
  keywords: 'geopolitical risk, country risk, political risk, stability index, sovereign risk, country ratings',
  openGraph: {
    type: 'website',
    siteName: 'GeoRisk Board',
    title: 'GeoRisk Board | Real-Time Intelligence',
    description: 'Geopolitical risk scores, country stability ratings, and political risk analysis for global investors and analysts',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GeoRisk Board',
    description: 'Geopolitical risk scores, country stability ratings, and political risk analysis for global investors and analysts',
  },
  verification: {
    google: 'WddgcbVJsL2BGHNAje5m6DK56IcR0Mw5UOqozI2Xtrc',
  },
  other: {
    'google-adsense-account': 'ca-pub-7098271335538021',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "GeoRisk Board",
              "url": "https://georisk-board.vercel.app",
              "description": "Geopolitical risk scores, country stability ratings, and political risk analysis for global investors",
              "publisher": {
                "@type": "Organization",
                "name": "GeoRisk Board",
                "url": "https://georisk-board.vercel.app"
              }
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        {children}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7098271335538021"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
