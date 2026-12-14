import { Mail, Phone } from "lucide-react";
import { TrackedLink } from "../components/analytics/TrackedLink";
import ContactForm from "../components/forms/ContactForm";
import { Footer } from "../components/layout/Footer";
import { Navigation } from "../components/layout/Navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Contact NetSuite SuiteCommerce Consultant | Mercurion",
  description:
    "Contact Umesh Chaurasiya for NetSuite SuiteCommerce Advanced development, SuiteScript automation, and eCommerce integration consulting.",

  keywords: [
    "Contact NetSuite Consultant", "Hire SuiteCommerce Developer", "SuiteScript Consulting Enquiry", "NetSuite Technical Consultant",
  ],

  alternates: {
    canonical: "https://mercurionconsulting.com/contact",
  },

  openGraph: {
    title: "Contact NetSuite SuiteCommerce Consultant | Mercurion",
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
    title: "Contact NetSuite SuiteCommerce Consultant | Mercurion",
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
            <div className="bg-white py-8 md:p-12">
              <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
                Contact / Enquiry
              </h1>

              <div className="mb-8 rounded-xl bg-[#EEF7F6] p-5 sm:p-6 flex flex-col gap-2 text-[#12201F]">
                <p className="text-[17px] leading-relaxed">
                  Send the form below, or reach us directly by email or phone.
                </p>
                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-8">
                  <TrackedLink
                    href="mailto:contact@mercurionconsulting.com"
                    eventName="email_click"
                    eventParams={{ link_location: "contact_page" }}
                    className="inline-flex items-center gap-2 min-h-11 py-2 font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                  >
                    <Mail className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span className="text-[15px] sm:text-base">contact@mercurionconsulting.com</span>
                  </TrackedLink>
                  <TrackedLink
                    href="tel:+918407907092"
                    eventName="phone_click"
                    eventParams={{ link_location: "contact_page" }}
                    className="inline-flex items-center gap-2 min-h-11 py-2 font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                  >
                    <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>+91-8407907092</span>
                  </TrackedLink>
                </div>
                <p className="text-[16px] leading-relaxed">
                  We usually reply within 24 to 48 hours.
                </p>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
