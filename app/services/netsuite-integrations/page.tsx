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
  "https://mercurionconsulting.com/services/netsuite-integrations";
const PAGE_TITLE = "NetSuite Integration Consultant | Mercurion";
const PAGE_DESCRIPTION =
  "NetSuite integration consulting for eCommerce: ShipHawk, Celigo, WooCommerce, Mailchimp and REST APIs. We build new connections and fix broken ones.";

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
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [
      {
        url: "https://mercurionconsulting.com/og-image.webp",
        alt: "Mercurion Consulting - NetSuite SuiteCommerce and SuiteScript",
      },
    ],
  },
};

const connections = [
  "Shipping: ShipHawk rates in SuiteCommerce checkout",
  "Stores: WooCommerce and NetSuite through Celigo",
  "Marketing: Mailchimp with NetSuite sales orders",
  "Payments: financing and payment gateways in SuiteCommerce checkout",
  "Address checks: Google address validation in checkout",
  "Custom: REST APIs, RESTlets and Suitelets",
];

const integrationProblems = [
  {
    lead: "Missing or duplicate orders:",
    detail:
      "the same order is sent twice, or fails without anyone noticing.",
  },
  {
    lead: "Stock that does not match:",
    detail: "updates arrive late or from the wrong location.",
  },
  {
    lead: "Errors nobody sees:",
    detail: "there is no alert, so customers find the problem first.",
  },
  {
    lead: "Slow syncs:",
    detail: "too many records are sent one at a time.",
  },
  {
    lead: "Old connection methods:",
    detail: "SOAP integrations that need a replacement.",
  },
];

const startingPoints = [
  ["Common systems and standard data", "A connector such as Celigo"],
  ["Unusual rules or record types", "Custom REST or RESTlet integration"],
  [
    "Connector covers most of it",
    "Connector plus a small custom script",
  ],
];

const processSteps = [
  {
    title: "1. Map",
    description:
      "Which data moves, in which direction, and which system is the source of truth.",
  },
  {
    title: "2. Plan",
    description:
      "Scope, hours and error handling, agreed before work starts.",
  },
  {
    title: "3. Build and test",
    description: "In a sandbox, with real examples.",
  },
  {
    title: "4. Release",
    description: "Go-live and support.",
  },
];

const relatedWork = [
  {
    industry: "High-Volume Specialty Retail",
    title: "Live ShipHawk rates in checkout",
    summary:
      "A high-volume specialty retail storefront needed accurate carrier rates during checkout. We integrated ShipHawk through a Scriptable Cart implementation and a SuiteCommerce extension for real-time shipping calculation.",
    href: "/blogs/shiphawk-live-rates-suitecommerce-checkout",
    linkLabel: "Read the ShipHawk rates guide",
  },
  {
    industry: "eCommerce Systems Integration",
    title: "WooCommerce and NetSuite data sync",
    summary:
      "WooCommerce and NetSuite data needed to stay dependable across connected commerce operations. We implemented WooCommerce–NetSuite data synchronization through Celigo iPaaS.",
    href: "/services/woocommerce-netsuite-integration",
    linkLabel: "See WooCommerce NetSuite integration",
  },
  {
    industry: "Customer Retention eCommerce",
    title: "Mailchimp and one-click reorders",
    summary:
      "Past purchases needed to become frictionless reorder journeys from lifecycle marketing campaigns. We connected Mailchimp marketing automation and generated reorder links from historical NetSuite sales orders.",
    href: "/#professional-projects",
    linkLabel: "View case studies",
  },
];

const faqs = [
  {
    question: "Which systems can you connect to NetSuite?",
    answer:
      "We have worked with ShipHawk, Celigo, WooCommerce, Mailchimp and payment gateways. We also build custom integrations for systems that have an API.",
  },
  {
    question: "Do you use Celigo or custom code?",
    answer:
      "Both. We recommend a connector when it fits, and custom code when it does not.",
  },
  {
    question: "Can you fix an existing integration?",
    answer:
      "Yes. We find the cause first, then agree the hours to fix it.",
  },
  {
    question: "Do I need to replace my SOAP integration?",
    answer:
      "Yes, before NetSuite removes SOAP, which is planned for 2028.2. If a partner or vendor built it, ask them for their REST plan first.",
  },
  {
    question: "How are you priced?",
    answer:
      "Hourly. We agree the scope and starting hours before work begins.",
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
          Discuss your integration
        </Link>
        <Link
          href="/#professional-projects"
          className="border border-[#99F6E4] text-white hover:bg-white/10 font-bold px-7 min-h-[52px] inline-flex items-center justify-center rounded-lg transition-colors"
        >
          See case studies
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

export default function NetSuiteIntegrationsPage() {
  const serviceSchema = getOrganizationServiceSchema(
    "NetSuite Integration Consultant for eCommerce Brands",
    PAGE_DESCRIPTION,
    PAGE_URL,
    "NetSuite Integration",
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
              NetSuite integrations · Celigo · REST APIs
            </p>
            <h1 className="max-w-[900px] font-heading text-3xl sm:text-4xl md:text-[48px] font-bold leading-[1.15] tracking-tight text-white">
              NetSuite Integration Consultant for eCommerce Brands
            </h1>
            <p className="max-w-[760px] text-lg md:text-[20px] leading-relaxed text-[#E2F3F1]">
              We connect NetSuite with your store, shipping, marketing and payment systems, and we fix integrations that fail or fall out of sync. Umesh Chaurasiya, our founder and lead consultant, has 8+ years of experience and works on every project himself.
            </p>
            <div className="pt-1">
              <ContactCtaLinks location="service_netsuite_integrations_hero" />
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What we connect
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {connections.map((item) => (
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
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              Selling on Shopify or WooCommerce? See our{" "}
              <Link
                href="/services/shopify-netsuite-integration"
                className="font-bold text-[#0F766E] underline underline-offset-4 hover:text-[#0F3D3E] transition-colors"
              >
                Shopify NetSuite integration
              </Link>{" "}
              and{" "}
              <Link
                href="/services/woocommerce-netsuite-integration"
                className="font-bold text-[#0F766E] underline underline-offset-4 hover:text-[#0F3D3E] transition-colors"
              >
                WooCommerce NetSuite integration
              </Link>{" "}
              services.
            </p>
          </div>
        </section>

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
                Problems we look for
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {integrationProblems.map((problem) => (
                <p
                  key={problem.lead}
                  className="bg-white border border-[#D5E5E3] rounded-xl p-6 text-[16px] md:text-[17px] text-[#12201F] leading-relaxed"
                >
                  <strong className="font-bold text-[#12201F]">
                    {problem.lead}
                  </strong>{" "}
                  {problem.detail}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#FFF7E6] py-14 md:py-16">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-4">
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
              SOAP is being removed: check your integrations
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              NetSuite{" "}
              <a
                href="https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_2104046421.html"
                className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors"
              >
                plans to remove SOAP web services
              </a>{" "}
              in the 2028.2 release. From 2027.1, new SOAP integrations can no longer be built. NetSuite recommends REST web services with OAuth 2.0. We check which of your integrations use SOAP and plan the move to REST.
            </p>
            <Link
              href="/blogs/netsuite-soap-to-rest-migration"
              className="self-start min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
            >
              Read the SOAP to REST guide
            </Link>
            <p className="max-w-[800px] text-[17px] text-[#12201F] leading-relaxed">
              Connection errors from scripts that call other systems:{" "}
              <Link href="/blogs/netsuite-sss-connection-time-out" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                SSS_CONNECTION_TIME_OUT
              </Link>
              {" "}and{" "}
              <Link href="/blogs/netsuite-sss-invalid-host-cert" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                SSS_INVALID_HOST_CERT
              </Link>
              . Login and duplicate errors from integrations:{" "}
              <Link href="/blogs/netsuite-invalid-login-attempt" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                INVALID_LOGIN_ATTEMPT
              </Link>
              {" "}and{" "}
              <Link href="/blogs/netsuite-dup-entity" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E] [overflow-wrap:anywhere]">
                DUP_ENTITY
              </Link>
              .
            </p>
            <p className="max-w-[800px] text-[17px] text-[#12201F] leading-relaxed">
              Choosing how to connect a store? Our{" "}
              <Link href="/blogs/celigo-woocommerce-netsuite-integration" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E]">
                WooCommerce NetSuite integration guide
              </Link>
              {" "}compares Oracle&apos;s NetSuite Connector, Celigo, plugins and a custom build.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Connector or custom integration?
            </h2>
            <div className="border border-[#D5E5E3] rounded-xl overflow-hidden">
              <table className="w-full text-left text-[16px] md:text-[17px] text-[#12201F]">
                <thead className="bg-[#EEF7F6]">
                  <tr>
                    <th scope="col" className="w-1/2 p-4 font-bold">
                      Your situation
                    </th>
                    <th scope="col" className="w-1/2 p-4 font-bold">
                      Best starting point
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {startingPoints.map(([situation, start]) => (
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

        <section className="bg-[#EEF7F6] py-14 md:py-16">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-3">
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
              How we work with you
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              We work on an hourly basis, for one integration or ongoing support. We are an India-based consultancy that works with US brands and US NetSuite agencies.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Related work
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {relatedWork.map((item) => (
                <article
                  key={item.title}
                  className="bg-white rounded-xl border border-[#D5E5E3] p-7 flex flex-col justify-between gap-4"
                >
                  <div>
                    <p className="text-sm font-medium text-[#4B5F5D]">
                      {item.industry}
                    </p>
                    <h3 className="font-heading text-[21px] font-bold text-[#12201F] mt-2 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-[#12201F] text-[16px] leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <div>
                    <Link
                      href={item.href}
                      className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                    >
                      {item.linkLabel}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white pb-16 md:pb-20 border-b border-[#EEF7F6]">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Related services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <article className="bg-[#F5F8F8] rounded-xl border border-[#D5E5E3] p-7 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-heading text-[21px] font-bold text-[#12201F] mb-2">
                    SuiteScript 2.1 Migration Services
                  </h3>
                  <p className="text-[#12201F] text-[16px] leading-relaxed">
                    Audit existing SuiteScript 1.0 and 2.0 scripts, migrate to SuiteScript 2.1, test in a sandbox, and release safely.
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

              <article className="bg-[#F5F8F8] rounded-xl border border-[#D5E5E3] p-7 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-heading text-[21px] font-bold text-[#12201F] mb-2">
                    SuiteCommerce Development
                  </h3>
                  <p className="text-[#12201F] text-[16px] leading-relaxed">
                    Custom SuiteCommerce Advanced storefronts, checkout customization, live shipping rates, and NetSuite integrations.
                  </p>
                </div>
                <div>
                  <Link
                    href="/services/suitecommerce-development"
                    className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                  >
                    Explore SuiteCommerce development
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
              Discuss your NetSuite integration
            </h2>
            <p className="max-w-[620px] text-[#E2F3F1] text-lg leading-relaxed">
              Send us your requirements through the contact form, or reach out directly by phone or email.
            </p>
            <ContactCtaLinks location="service_netsuite_integrations_cta" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
