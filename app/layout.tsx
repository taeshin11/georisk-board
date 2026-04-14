import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Link from 'next/link'
import VisitorCounter from '@/components/VisitorCounter'
import { FeedbackButton } from '@/components/FeedbackButton'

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
    google: 'add-your-google-site-verification-here',
  },
  other: {
    'google-adsense-account': 'ca-pub-add-your-publisher-id-here',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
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
        <header className="bg-slate-900 text-white sticky top-0 z-50 border-b border-slate-700/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-violet-400"></span>
                </span>
                <Link href="/" className="text-lg font-bold">GeoRisk Board</Link>
                <span className="text-xs text-slate-400 border border-slate-700 rounded-full px-2 py-0.5 hidden sm:block">LIVE</span>
              </div>
              <nav className="flex gap-1">
                <Link href="/" className="text-slate-300 hover:text-white hover:bg-slate-700/50 px-3 py-2 rounded-lg text-sm">Home</Link>
                <Link href="/regions" className="text-slate-300 hover:text-white hover:bg-slate-700/50 px-3 py-2 rounded-lg text-sm">Regions</Link>
                <Link href="/events" className="text-slate-300 hover:text-white hover:bg-slate-700/50 px-3 py-2 rounded-lg text-sm">Events</Link>
              </nav>
            </div>
          </div>
        </header>
        <main className="flex-1 w-full">{children}</main>
        <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 mt-auto">
          <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-white font-bold">GeoRisk Board</div>
              <div className="text-xs text-slate-500 mt-1">For informational purposes only. Not financial advice.</div>
            </div>
            <VisitorCounter />
          </div>
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm border-t border-slate-700 pt-6 mb-4 mt-4">
              <a href="/about" className="hover:text-white transition-colors">About Us</a>
              <a href="/faq" className="hover:text-white transition-colors">How to Use &amp; FAQ</a>
              <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="/terms" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </footer>
        <FeedbackButton siteName="GeoRisk Board" siteUrl="https://georisk-board.vercel.app" />
      </body>
    </html>
  );
}
