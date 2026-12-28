import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Script from "next/script";
import { LeadSourceTracker } from "./components/analytics/LeadSourceTracker";
import { CtaClickTracker } from "./components/analytics/CtaClickTracker";
import { BackToTop } from "./components/ui/BackToTop";
import { WhatsAppButton } from "@/app/components/ui/WhatsAppButton";
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';

// Fonts are self-hosted so the build never depends on Google Fonts being reachable.
// Both are variable fonts: each weight below uses the same file.
const manrope = localFont({
  src: [
    { path: "./fonts/manrope-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/manrope-latin.woff2", weight: "500", style: "normal" },
    { path: "./fonts/manrope-latin.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-manrope",
  preload: true,
});

const spaceGrotesk = localFont({
  src: [
    { path: "./fonts/space-grotesk-latin.woff2", weight: "500", style: "normal" },
    { path: "./fonts/space-grotesk-latin.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--font-space-grotesk",
  preload: true,
});

export const metadata: Metadata = {
  title: "NetSuite SuiteCommerce Consultant | Mercurion Consulting",

  description:
    "NetSuite SuiteCommerce Advanced and SuiteScript consultant for growing eCommerce brands: storefronts, integrations, checkout customization and automation.",
  keywords: [
    "NetSuite Consultant", "NetSuite Developer", "SuiteCommerce Advanced Developer", "SuiteCommerce Consultant", "SuiteScript Developer", "SuiteScript Consultant", "NetSuite Technical Consultant", "Celigo Integration Consultant", "NetSuite Integration Developer", "eCommerce Consultant",
  ],
  authors: [{ name: "Umesh Chaurasiya" }],
  creator: "Umesh Chaurasiya",
  publisher: "Mercurion Consulting",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mercurionconsulting.com",
    title: "NetSuite SuiteCommerce Consultant | Mercurion Consulting",
    description:
      "NetSuite SuiteCommerce Advanced and SuiteScript consultant for growing eCommerce brands: storefronts, integrations, checkout customization and automation.",
    siteName: "Mercurion Consulting",
    images: [
      {
        url: "https://mercurionconsulting.com/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Mercurion Consulting - NetSuite SuiteCommerce and SuiteScript",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NetSuite SuiteCommerce Consultant | Mercurion Consulting",
    description:
      "NetSuite SuiteCommerce Advanced and SuiteScript consultant for growing eCommerce brands: storefronts, integrations, checkout customization and automation.",
    images: [
      {
        url: "https://mercurionconsulting.com/og-image.webp",
        alt: "Mercurion Consulting - NetSuite SuiteCommerce and SuiteScript",
      },
    ],
  },
  alternates: {
    canonical: "https://mercurionconsulting.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${spaceGrotesk.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon-96x96.png" type="image/png" sizes="96x96" />
        <link rel="icon" href="/favicon-192x192.png" type="image/png" sizes="192x192" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        {/* GTM loads on the first interaction, or 5s after page load, so it does
            not block rendering. Events pushed to dataLayer earlier are kept and
            processed once GTM loads. It runs only on the live domain, so local
            builds and Vercel previews do not add visits to Analytics. */}
        {process.env.NODE_ENV === "production" && (
            <Script
                id="gtm-script"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: `
                    (function(w,d,s,l,i){
                    if(!/^(www\\.)?mercurionconsulting\\.com$/.test(w.location.hostname))return;
                    var events=['pointerdown','pointermove','touchstart','keydown','scroll'],loaded=false;
                    w[l]=w[l]||[];
                    function load(){
                        if(loaded)return;loaded=true;
                        events.forEach(function(e){w.removeEventListener(e,load)});
                        w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
                        var f=d.getElementsByTagName(s)[0],j=d.createElement(s);
                        j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;
                        f.parentNode.insertBefore(j,f);
                    }
                    function startTimer(){setTimeout(load,5000)}
                    events.forEach(function(e){w.addEventListener(e,load,{passive:true})});
                    if(d.readyState==='complete')startTimer();else w.addEventListener('load',startTimer);
                    })(window,document,'script','dataLayer','GTM-NXD85WF5');
                    `,
                }}
            />
        )}
      </head>
      <body className="font-sans bg-white text-[#12201F] antialiased">
        {process.env.NODE_ENV === "production" && (
            <noscript>
                <iframe
                    src="https://www.googletagmanager.com/ns.html?id=GTM-NXD85WF5"
                    height="0"
                    width="0"
                    style={{ display: "none", visibility: "hidden" }}
                />
            </noscript>
        )}
        {children}
        <BackToTop />
        <WhatsAppButton />
        <LeadSourceTracker />
        <CtaClickTracker />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
