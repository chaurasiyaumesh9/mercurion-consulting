import { Check, Mail, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { TrackedLink } from "@/app/components/analytics/TrackedLink";
import { Footer } from "@/app/components/layout/Footer";
import { Navigation } from "@/app/components/layout/Navigation";
import {
  getFaqPageSchema,
  getOrganizationServiceSchema,
} from "@/app/lib/structuredData";

const PAGE_URL =
  "https://mercurionconsulting.com/services/celigo-netsuite-integration";
const PAGE_TITLE = "Celigo NetSuite Integration Services | Mercurion";
const PAGE_DESCRIPTION =
  "We build new Celigo flows between NetSuite and your other systems, and fix flows that fail, slow down or create duplicate records in NetSuite.";

const IMAGE = {
  url: "https://mercurionconsulting.com/og-image.webp",
  width: 1200,
  height: 630,
  alt: "Mercurion Consulting - NetSuite SuiteCommerce and SuiteScript",
};

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    siteName: "Mercurion Consulting",
    images: [IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [{ url: IMAGE.url, alt: IMAGE.alt }],
  },
};

const services = [
  "New Celigo flows between NetSuite and your store or other systems",
  "Fixes for flows that fail or stop syncing",
  "Slow flows and NetSuite time limit errors",
  "Duplicate orders, customers or records",
  "Field mappings that send the wrong data",
  "NetSuite scripts and workflows that affect your flows",
];

const choices = [
  [
    "A standard connection between common systems",
    "Celigo, often from a ready-made template",
  ],
  [
    "Mostly standard, with a few special rules",
    "Celigo, with mappings, hooks or a small NetSuite script",
  ],
  [
    "Unusual rules, records or volumes",
    "A custom integration may be simpler to run",
  ],
];

const processSteps = [
  {
    title: "1. Map",
    description:
      "Which data moves, in which direction, how often, and which system is the source of truth.",
  },
  {
    title: "2. Plan",
    description:
      "Flows, error handling and duplicate checks, with the hours agreed before work starts.",
  },
  {
    title: "3. Build and test",
    description: "In a sandbox, with real examples, including records that should fail.",
  },
  {
    title: "4. Release",
    description: "Go-live, then a check of the first runs and their errors.",
  },
];

const faqs = [
  {
    question: "Are you a Celigo partner?",
    answer:
      "No. We are an independent NetSuite consultancy, and we work in your own Celigo account.",
  },
  {
    question: "Can you build a new Celigo flow?",
    answer:
      "Yes. We build new flows and change existing ones, including the mappings and the NetSuite side of the integration.",
  },
  {
    question: "Can you fix a flow that someone else built?",
    answer:
      "Yes. We read the flow, its error history and the NetSuite records it touches before we change anything.",
  },
  {
    question: "Why do Celigo flows fail in NetSuite?",
    answer:
      "Common causes are too much work in one call, too many calls at once, data that does not match, and scripts or workflows in NetSuite. Our guide to common Celigo NetSuite errors explains each one.",
  },
  {
    question: "How are you priced?",
    answer:
      "Hourly. We agree the scope and the starting hours before work begins.",
  },
];

function ContactCtaLinks({ location }: { location: string }) {
  return (
    <div className="flex flex-col items-start gap-4">
      <div className="flex flex-wrap gap-4">
        <Link
          href="/#contact"
          className="bg-[#2DD4BF] text-[#06201F] hover:bg-[#5EEAD4] font-bold px-7 min-h-[52px] inline-flex items-center justify-center rounded-lg transition-colors"
        >
          Discuss your Celigo flow
        </Link>
        <Link
          href="/blogs/celigo-netsuite-errors"
          className="border border-[#99F6E4] text-white hover:bg-white/10 font-bold px-7 min-h-[52px] inline-flex items-center justify-center rounded-lg transition-colors"
        >
          Read the Celigo errors guide
        </Link>
      </div>
      <div className="flex flex-wrap gap-6">
        <TrackedLink
          href="tel:+918407907092"
          eventName="phone_click"
          eventParams={{ link_location: location }}
          className="text-[#99F6E4] hover:text-white transition-colors inline-flex items-center gap-2 min-h-11 py-2 font-medium"
        >
          <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>+91-8407907092</span>
        </TrackedLink>
        <TrackedLink
          href="mailto:contact@mercurionconsulting.com"
          eventName="email_click"
          eventParams={{ link_location: location }}
          className="text-[#99F6E4] hover:text-white transition-colors inline-flex items-center gap-2 min-h-11 py-2 font-medium"
        >
          <Mail className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>contact@mercurionconsulting.com</span>
        </TrackedLink>
      </div>
    </div>
  );
}

export default function CeligoNetSuiteIntegrationPage() {
  const serviceSchema = getOrganizationServiceSchema(
    "Celigo NetSuite Integration Services",
    PAGE_DESCRIPTION,
    PAGE_URL,
    "Celigo NetSuite Integration",
  );
  const faqSchema = getFaqPageSchema(faqs);

  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Navigation />

      <main>
        <section className="bg-[#0F3D3E] text-white">
          <div className="max-w-[1120px] mx-auto px-6 py-16 md:py-[80px] flex flex-col gap-6">
            <p className="text-[#99F6E4] font-bold text-base md:text-[17px]">
              Celigo · NetSuite · SuiteScript
            </p>
            <h1 className="max-w-[900px] font-heading text-3xl sm:text-4xl md:text-[48px] font-bold leading-[1.15] tracking-tight text-white">
              Celigo NetSuite Integration Services
            </h1>
            <p className="max-w-[760px] text-lg md:text-[20px] leading-relaxed text-[#E2F3F1]">
              We build new Celigo flows between NetSuite and your other systems, and we fix flows that fail, slow down or create duplicate records. Umesh Chaurasiya, our founder and lead consultant, has 8+ years of NetSuite experience and works on every project himself.
            </p>
            <div className="pt-1">
              <ContactCtaLinks location="service_celigo_hero" />
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What we do in Celigo
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((item) => (
                <li
                  key={item}
                  className="border border-[#D5E5E3] rounded-xl p-6 bg-white flex items-start gap-3"
                >
                  <Check
                    className="w-5 h-5 shrink-0 mt-1 text-[#0F766E]"
                    aria-hidden="true"
                  />
                  <span className="text-[17px] font-medium text-[#12201F] leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-[#EEF7F6] py-14 md:py-16">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-4">
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
              Why the NetSuite side matters
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              A Celigo flow does not end when the data reaches NetSuite. Every record it creates also runs the scripts and workflows on that record type. When one of them is slow or fails, the flow fails too, even though nothing is wrong in Celigo. We work in SuiteScript every day, so we check both sides.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Celigo or a custom integration?
            </h2>
            <div className="border border-[#D5E5E3] rounded-xl overflow-hidden">
              <table className="w-full text-left text-[16px] md:text-[17px] text-[#12201F]">
                <thead className="bg-[#EEF7F6]">
                  <tr>
                    <th scope="col" className="w-1/2 p-4 font-bold">
                      Your situation
                    </th>
                    <th scope="col" className="w-1/2 p-4 font-bold">
                      Usual starting point
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {choices.map(([situation, start]) => (
                    <tr
                      key={situation}
                      className="border-t border-[#D5E5E3] align-top"
                    >
                      <th scope="row" className="p-4 font-medium">
                        {situation}
                      </th>
                      <td className="p-4">{start}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              If you already pay for Celigo, start there. We only suggest custom code when it is clearly simpler to build and run. On Shopify, see{" "}
              <Link
                href="/blogs/celigo-vs-netsuite-connector-shopify"
                className="font-bold text-[#0F766E] underline underline-offset-4 hover:text-[#0F3D3E] transition-colors"
              >
                Celigo vs NetSuite Connector for Shopify
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              How we work
            </h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {processSteps.map((step) => (
                <li
                  key={step.title}
                  className="border-t-[3px] border-[#0D9488] pt-4"
                >
                  <strong className="block font-heading text-lg text-[#12201F] mb-1">
                    {step.title}
                  </strong>
                  <p className="text-[#12201F] text-[16px] md:text-[17px] leading-relaxed">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Related work
            </h2>
            <article className="max-w-[820px] bg-white rounded-xl border border-[#D5E5E3] p-7 flex flex-col gap-3">
              <p className="text-sm font-medium text-[#4B5F5D]">
                eCommerce Systems Integration
              </p>
              <h3 className="font-heading text-[21px] font-bold text-[#12201F]">
                WooCommerce and NetSuite data sync
              </h3>
              <p className="text-[#12201F] text-[16px] leading-relaxed">
                WooCommerce and NetSuite data needed to stay dependable across connected commerce operations. We implemented WooCommerce–NetSuite data synchronization through Celigo iPaaS.
              </p>
              <Link
                href="/blogs/celigo-woocommerce-netsuite-integration"
                className="self-start min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
              >
                Read the WooCommerce and Celigo guide
              </Link>
            </article>
          </div>
        </section>

        <section className="bg-[#EEF7F6] py-14 md:py-16">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-3">
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
              How we work with you
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              We work on an hourly basis, for one flow or for ongoing support. We are an India-based consultancy that works with US brands and US NetSuite agencies. We usually reply within 24 to 48 hours.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20 border-b border-[#EEF7F6]">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Related services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <article className="bg-[#F5F8F8] rounded-xl border border-[#D5E5E3] p-7 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-heading text-[21px] font-bold text-[#12201F] mb-2">
                    NetSuite Integrations
                  </h3>
                  <p className="text-[#12201F] text-[16px] leading-relaxed">
                    Shipping, marketing, payment and custom REST integrations with NetSuite.
                  </p>
                </div>
                <div>
                  <Link
                    href="/services/netsuite-integrations"
                    className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                  >
                    Explore NetSuite integrations
                  </Link>
                </div>
              </article>

              <article className="bg-[#F5F8F8] rounded-xl border border-[#D5E5E3] p-7 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-heading text-[21px] font-bold text-[#12201F] mb-2">
                    SuiteScript 2.1 Migration
                  </h3>
                  <p className="text-[#12201F] text-[16px] leading-relaxed">
                    Move older scripts to SuiteScript 2.1 before NetSuite removes the older versions.
                  </p>
                </div>
                <div>
                  <Link
                    href="/services/suitescript-2-1-migration"
                    className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                  >
                    Explore SuiteScript 2.1 migration
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[800px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Questions
            </h2>
            <div className="flex flex-col gap-6">
              {faqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="font-heading text-[19px] font-bold text-[#12201F] mb-1">
                    {faq.question}
                  </h3>
                  <p className="text-[17px] text-[#12201F] leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#0F3D3E] text-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6 items-start">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-white">
              Discuss your Celigo flow
            </h2>
            <p className="max-w-[620px] text-[#E2F3F1] text-lg leading-relaxed">
              Tell us what the flow should do, or paste the error you see, in the contact form. You can also reach us directly by phone or email.
            </p>
            <ContactCtaLinks location="service_celigo_cta" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
