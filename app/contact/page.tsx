import ContactForm from "../components/forms/ContactForm";
import { Navigation } from "../components/layout/Navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Contact NetSuite SuiteCommerce Consultant | Free Consultation",
  description:
    "Contact Umesh Chaurasiya for NetSuite SuiteCommerce Advanced development, SuiteScript automation, and eCommerce integration consulting.",

  keywords: [
    "Contact NetSuite Consultant", "Hire SuiteCommerce Developer", "SuiteScript Consulting Enquiry", "NetSuite Technical Consultant",
  ],

  alternates: {
    canonical: "https://mercurionconsulting.com/contact",
  },

  openGraph: {
    title: "Contact NetSuite SuiteCommerce Consultant | Free Consultation",
    description:
      "Get expert NetSuite, SuiteCommerce Advanced, SuiteScript, and eCommerce integration consulting help.",
    url: "https://mercurionconsulting.com/contact",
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
    title: "Contact NetSuite SuiteCommerce Consultant | Free Consultation",
    description:
      "NetSuite SuiteCommerce Advanced, SuiteScript, and eCommerce integration consulting services.",
    images: [
      {
        url: "https://mercurionconsulting.com/og-image.webp",
        alt: "Mercurion Consulting - NetSuite SuiteCommerce and SuiteScript",
      },
    ],
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <section className="py-20 px-6 md:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 md:p-12">
              <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
                Contact / Enquiry
              </h1>

              <div className="mb-8 bg-blue-50/70 backdrop-blur px-5 py-4 flex items-start gap-3">
                <p className="text-sm text-blue-900 leading-relaxed">
                  Prefer email? Send your enquiry directly to{" "}
                  <span className="font-semibold">
                    contact@mercurionconsulting.com
                  </span>{" "}
                  or submit the form below.
                </p>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
