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

const PAGE_URL = "https://mercurionconsulting.com/netsuite-consultant";
const PAGE_TITLE = "Remote NetSuite Consultant for US Businesses | Mercurion";
const PAGE_DESCRIPTION =
  "A remote NetSuite consultant for SuiteCommerce, SuiteScript, Celigo and NetSuite integrations. India-based, working with US brands and agencies, billed hourly.";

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
  {
    title: "SuiteCommerce development",
    description:
      "Customization, themes, extensions, checkout changes, shipping rates, preorders and backorders.",
    href: "/services/suitecommerce-development",
    link: "Explore SuiteCommerce development",
  },
  {
    title: "SuiteCommerce consultant",
    description:
      "Help deciding what to build: SuiteCommerce or SCA, when to upgrade, apps or custom work, and what to fix first.",
    href: "/services/suitecommerce-consultant",
    link: "Explore our SuiteCommerce consultant service",
  },
  {
    title: "SuiteCommerce support",
    description:
      "Fixes for stores that are live but not working right, including problems after a NetSuite update.",
    href: "/services/suitecommerce-support",
    link: "Explore SuiteCommerce support",
  },
  {
    title: "SuiteScript 2.1 migration",
    description:
      "Moving older SuiteScript 1.0 and 2.0 scripts to SuiteScript 2.1, tested in a sandbox first.",
    href: "/services/suitescript-2-1-migration",
    link: "Explore SuiteScript 2.1 migration",
  },
  {
    title: "NetSuite integrations",
    description:
      "Shipping, marketing, payment and custom REST integrations, built with Suitelets, RESTlets and scripts.",
    href: "/services/netsuite-integrations",
    link: "Explore NetSuite integrations",
  },
  {
    title: "Celigo flows",
    description:
      "New Celigo flows between NetSuite and other systems, and fixes for flows that fail or create duplicates.",
    href: "/services/celigo-netsuite-integration",
    link: "Explore Celigo integration",
  },
  {
    title: "White-label work for agencies",
    description:
      "SuiteCommerce and SuiteScript development for US NetSuite agencies, delivered under your brand.",
    href: "/netsuite-agency-partner",
    link: "See how we work with agencies",
  },
];

const ecommerceProblems = [
  {
    problem: "Shopify refunds missing in NetSuite, or synced with the wrong amount",
    href: "/blogs/shopify-refund-not-syncing-netsuite",
  },
  {
    problem: "Connecting WooCommerce to NetSuite, and choosing how",
    href: "/blogs/celigo-woocommerce-netsuite-integration",
  },
  {
    problem: "Stripe payouts that do not match the bank deposit in NetSuite",
    href: "/blogs/stripe-netsuite-integration",
  },
  {
    problem: "Bundles and item groups importing with the wrong prices",
    href: "/blogs/netsuite-item-group-wrong-prices",
  },
  {
    problem: "A web store selling stock it does not have",
    href: "/blogs/suitecommerce-out-of-stock-overselling",
  },
  {
    problem: "Large orders that need to be split across warehouses or dates",
    href: "/blogs/netsuite-split-sales-order",
  },
];

const fit = [
  [
    "A live NetSuite account that needs scripts, fixes or new features",
    "A remote consultant like us is often a good fit",
  ],
  [
    "A SuiteCommerce store that needs changes or support",
    "A remote consultant like us is often a good fit",
  ],
  [
    "An integration or Celigo flow to build or repair",
    "A remote consultant like us is often a good fit",
  ],
  [
    "A full NetSuite rollout across finance, inventory and operations",
    "A larger implementation partner is usually the better choice",
  ],
];

const processSteps = [
  {
    title: "1. Understand",
    description:
      "You tell us the problem or the goal. We look at the records, scripts and settings involved.",
  },
  {
    title: "2. Plan",
    description:
      "We explain what we will change and agree the starting hours before work begins.",
  },
  {
    title: "3. Build and test",
    description:
      "We work in your sandbox first, and share what we changed and how we tested it.",
  },
  {
    title: "4. Release",
    description: "We move the change to production and check that it works.",
  },
];

const needs = [
  "A short description of the problem or the change you need",
  "Examples, such as an order number, an error message or a screenshot",
  "Sandbox access with a role that has the permissions the work needs",
  "A contact on your side who can answer questions and test",
];

const guides = [
  {
    title: "NetSuite 2027.1: what will break and how to check",
    href: "/blogs/netsuite-2027-1-changes",
  },
  {
    title: "NetSuite OAuth 2.0 invalid_grant: causes and fixes",
    href: "/blogs/netsuite-oauth-2-invalid-grant",
  },
  {
    title: "NetSuite SOAP to REST migration: key dates and steps",
    href: "/blogs/netsuite-soap-to-rest-migration",
  },
  {
    title: "Common Celigo NetSuite errors and how to fix them",
    href: "/blogs/celigo-netsuite-errors",
  },
  {
    title: "How to split a large NetSuite sales order into multiple orders",
    href: "/blogs/netsuite-split-sales-order",
  },
  {
    title: "How to find scripts that are not on SuiteScript 2.1",
    href: "/blogs/find-scripts-not-on-suitescript-2-1",
  },
  {
    title: "SuiteCommerce out-of-stock settings: how to stop overselling",
    href: "/blogs/suitecommerce-out-of-stock-overselling",
  },
];

const faqs = [
  {
    question: "Can a remote NetSuite consultant work on our account?",
    answer:
      "Yes. NetSuite is a cloud system, so the work is the same from any location. We work in your sandbox and production accounts with a role you create for us.",
  },
  {
    question: "What NetSuite work do you do?",
    answer:
      "SuiteCommerce and SuiteCommerce Advanced development and support, SuiteScript 2.x including 2.1, Suitelets, RESTlets, NetSuite integrations and Celigo flows.",
  },
  {
    question: "Do you work with eCommerce brands on NetSuite?",
    answer:
      "Yes. We build and support SuiteCommerce stores, and we fix the NetSuite side of store integrations: orders, refunds, payments and stock, including Celigo flows.",
  },
  {
    question: "Do you work with US companies?",
    answer:
      "Yes. We are an India-based consultancy, and we work with US brands and US NetSuite agencies.",
  },
  {
    question: "How are you priced?",
    answer:
      "Hourly. We agree the scope and the starting hours before work begins.",
  },
  {
    question: "How quickly do you reply?",
    answer: "We usually reply within 24 to 48 hours.",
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
          Discuss your NetSuite project
        </Link>
        <Link
          href="/case-studies"
          className="border border-[#99F6E4] text-white hover:bg-white/10 font-bold px-7 min-h-[52px] inline-flex items-center justify-center rounded-lg transition-colors"
        >
          See our case studies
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

export default function NetSuiteConsultantPage() {
  const serviceSchema = getOrganizationServiceSchema(
    "Remote NetSuite Consultant",
    PAGE_DESCRIPTION,
    PAGE_URL,
    "NetSuite Consulting",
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
              SuiteCommerce · SuiteScript · Integrations · Celigo
            </p>
            <h1 className="max-w-[900px] font-heading text-3xl sm:text-4xl md:text-[48px] font-bold leading-[1.15] tracking-tight text-white">
              Remote NetSuite Consultant for US Businesses
            </h1>
            <p className="max-w-[760px] text-lg md:text-[20px] leading-relaxed text-[#E2F3F1]">
              We are NetSuite consultants for the development side of NetSuite: SuiteCommerce stores, SuiteScript, integrations and Celigo flows. We work remotely with US brands and US NetSuite agencies. Umesh Chaurasiya, our founder and lead consultant, has 8+ years of NetSuite experience and works on every project himself.
            </p>
            <div className="pt-1">
              <ContactCtaLinks location="netsuite_consultant_hero" />
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What we help with in NetSuite
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {services.map((service) => (
                <article
                  key={service.href}
                  className="bg-[#F5F8F8] rounded-xl border border-[#D5E5E3] p-7 flex flex-col justify-between gap-4"
                >
                  <div>
                    <h3 className="font-heading text-[21px] font-bold text-[#12201F] mb-2">
                      {service.title}
                    </h3>
                    <p className="text-[#12201F] text-[16px] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <div>
                    <Link
                      href={service.href}
                      className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                    >
                      {service.link}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20 border-b border-[#EEF7F6]">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              NetSuite consultant for eCommerce brands
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              For an online business, most NetSuite problems show up between the store and the back office: orders that do not arrive, refunds with the wrong amount, stock that is out of date, or payouts that do not match the bank. We work on the NetSuite side of that, in scripts, records, settings and integration flows.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-[#F5F8F8] rounded-xl border border-[#D5E5E3] p-7 flex flex-col gap-3">
                <h3 className="font-heading text-[21px] font-bold text-[#12201F]">Your store runs on SuiteCommerce</h3>
                <p className="text-[16px] md:text-[17px] text-[#12201F] leading-relaxed">
                  The store and NetSuite are one system, so checkout, pricing and stock rules are built in NetSuite. See our{" "}
                  <Link href="/services/suitecommerce-consultant" className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors">SuiteCommerce consultant</Link>
                  {" "}and{" "}
                  <Link href="/services/suitecommerce-development" className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors">SuiteCommerce development</Link>
                  {" "}pages, or{" "}
                  <Link href="/services/suitecommerce-support" className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors">SuiteCommerce support</Link>
                  {" "}for a live store with problems.
                </p>
              </div>
              <div className="bg-[#F5F8F8] rounded-xl border border-[#D5E5E3] p-7 flex flex-col gap-3">
                <h3 className="font-heading text-[21px] font-bold text-[#12201F]">Your store runs on another platform</h3>
                <p className="text-[16px] md:text-[17px] text-[#12201F] leading-relaxed">
                  Orders, customers, refunds and payments move through an integration, often a Celigo flow. See our{" "}
                  <Link href="/services/netsuite-integrations" className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors">NetSuite integration services</Link>
                  {" "}and{" "}
                  <Link href="/services/celigo-netsuite-integration" className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors">Celigo integration services</Link>
                  .
                </p>
              </div>
            </div>
            <h3 className="font-heading text-[22px] font-bold text-[#12201F] pt-2">eCommerce problems we have written about</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1">
              {ecommerceProblems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors">
                    {item.problem}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-[#EEF7F6] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Is a remote NetSuite consultant right for you?
            </h2>
            <div className="border border-[#D5E5E3] rounded-xl overflow-hidden bg-white">
              <table className="w-full text-left text-[16px] md:text-[17px] text-[#12201F]">
                <thead className="bg-[#F5F8F8]">
                  <tr>
                    <th scope="col" className="w-1/2 p-4 font-bold">
                      What you need
                    </th>
                    <th scope="col" className="w-1/2 p-4 font-bold">
                      Usual best fit
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {fit.map(([need, best]) => (
                    <tr key={need} className="border-t border-[#D5E5E3] align-top">
                      <th scope="row" className="p-4 font-medium">
                        {need}
                      </th>
                      <td className="p-4">{best}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              We focus on development work in NetSuite accounts that are already live. If you need a full rollout, a larger partner can lead it, and we can still help with the SuiteCommerce and SuiteScript work around it.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              How remote NetSuite work runs
            </h2>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {processSteps.map((step) => (
                <li key={step.title} className="border-t-[3px] border-[#0D9488] pt-4">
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

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What we need to get started
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {needs.map((item) => (
                <li
                  key={item}
                  className="border border-[#D5E5E3] rounded-xl p-6 bg-white flex items-start gap-3"
                >
                  <Check className="w-5 h-5 shrink-0 mt-1 text-[#0F766E]" aria-hidden="true" />
                  <span className="text-[17px] font-medium text-[#12201F] leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-[#EEF7F6] py-14 md:py-16">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-3">
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
              How we work with you
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              We work on an hourly basis, for one task or for ongoing support. We are an India-based consultancy, and we usually reply within 24 to 48 hours.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20 border-b border-[#EEF7F6]">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              NetSuite guides we have written
            </h2>
            <ul className="flex flex-col gap-1">
              {guides.map((guide) => (
                <li key={guide.href}>
                  <Link
                    href={guide.href}
                    className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                  >
                    {guide.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/blogs"
              className="self-start min-h-11 inline-flex items-center font-medium text-[#12201F] underline hover:text-[#0F3D3E]"
            >
              All guides
            </Link>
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
                  <p className="text-[17px] text-[#12201F] leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#0F3D3E] text-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6 items-start">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-white">
              Discuss your NetSuite project
            </h2>
            <p className="max-w-[620px] text-[#E2F3F1] text-lg leading-relaxed">
              Tell us what you need in the contact form. You can also reach us directly by phone or email.
            </p>
            <ContactCtaLinks location="netsuite_consultant_cta" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
