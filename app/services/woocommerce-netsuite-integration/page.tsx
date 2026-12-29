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
  "https://mercurionconsulting.com/services/woocommerce-netsuite-integration";
const PAGE_TITLE = "WooCommerce NetSuite Integration Services | Mercurion";
const PAGE_DESCRIPTION =
  "We connect WooCommerce and NetSuite with Celigo, NetSuite Connector or custom code, and fix syncs that drop orders, stock, refunds or order status.";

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

const linkClass =
  "font-bold text-[#0F766E] underline underline-offset-4 hover:text-[#0F3D3E] transition-colors";

const services = [
  "New WooCommerce and NetSuite integrations",
  "Fixes for orders, refunds or order status that stop syncing",
  "Stock in WooCommerce that does not match NetSuite",
  "SKUs that do not match NetSuite items",
  "Moving off an old plugin or a SOAP-based connection",
  "NetSuite scripts and workflows that break the sync",
];

const syncs = [
  ["Customers", "WooCommerce to NetSuite"],
  ["Orders", "WooCommerce to NetSuite sales orders"],
  ["Order status and cash refunds", "NetSuite to WooCommerce"],
  ["Products", "Either way: pick one master"],
  ["Stock", "NetSuite to WooCommerce, if you build or enable it"],
];

const choices = [
  [
    "The standard product and order flows fit your store",
    "Oracle's NetSuite Connector",
  ],
  [
    "You want ready-made flows you can extend",
    "A Celigo template, plus your own flows",
  ],
  [
    "A small store with simple orders",
    "A WooCommerce plugin, after checking its API and login method",
  ],
  [
    "Rules no ready-made option handles",
    "A custom build on the WooCommerce REST API and NetSuite REST or RESTlets",
  ],
];

const processSteps = [
  {
    title: "1. Map",
    description:
      "Which records move, in which direction, and which system owns products, stock and prices.",
  },
  {
    title: "2. Plan",
    description:
      "Connector, SKUs, shipping, tax and payments, with the hours agreed before work starts.",
  },
  {
    title: "3. Build and test",
    description:
      "In a NetSuite sandbox, with guest orders, variations, coupons and refunds.",
  },
  {
    title: "4. Release",
    description: "Customers and products first, then orders, then status and refunds.",
  },
];

const faqs = [
  {
    question: "How do you connect WooCommerce to NetSuite?",
    answer:
      "With Oracle's NetSuite Connector, an iPaaS template such as Celigo's, a WooCommerce plugin, or a custom build on the WooCommerce REST API and NetSuite REST web services or RESTlets.",
  },
  {
    question: "Does NetSuite have its own WooCommerce connector?",
    answer:
      "Yes. Oracle's NetSuite Connector includes a WooCommerce connector with default mappings for product and order sync.",
  },
  {
    question: "Does the Celigo template sync stock to WooCommerce?",
    answer:
      "Inventory is not in the list of flows in Celigo's WooCommerce – NetSuite template. If WooCommerce must show NetSuite stock, plan a flow for it.",
  },
  {
    question: "Why do WooCommerce orders fail to find NetSuite items?",
    answer:
      "In Oracle's default mappings, the WooCommerce SKU maps to the NetSuite item name. A SKU that does not match exactly, even by a space, finds no item.",
  },
  {
    question: "Have you built a WooCommerce NetSuite integration before?",
    answer:
      "Yes. We implemented WooCommerce and NetSuite data synchronization through Celigo for an eCommerce business.",
  },
  {
    question: "Are you a WooCommerce, Celigo or Oracle partner?",
    answer:
      "No. We are an independent NetSuite consultancy, and we work in your own accounts.",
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
          Discuss your WooCommerce integration
        </Link>
        <Link
          href="/blogs/celigo-woocommerce-netsuite-integration"
          className="border border-[#99F6E4] text-white hover:bg-white/10 font-bold px-7 min-h-[52px] inline-flex items-center justify-center rounded-lg transition-colors"
        >
          Read the WooCommerce setup guide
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

export default function WooCommerceNetSuiteIntegrationPage() {
  const serviceSchema = getOrganizationServiceSchema(
    "WooCommerce NetSuite Integration Services",
    PAGE_DESCRIPTION,
    PAGE_URL,
    "WooCommerce NetSuite Integration",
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
              WooCommerce · NetSuite · Celigo · SuiteScript
            </p>
            <h1 className="max-w-[900px] font-heading text-3xl sm:text-4xl md:text-[48px] font-bold leading-[1.15] tracking-tight text-white">
              WooCommerce NetSuite Integration Services
            </h1>
            <p className="max-w-[760px] text-lg md:text-[20px] leading-relaxed text-[#E2F3F1]">
              We connect WooCommerce and NetSuite, and we fix integrations that drop orders, stock, refunds or order status. Umesh Chaurasiya, our founder and lead consultant, has 8+ years of NetSuite experience and works on every project himself.
            </p>
            <div className="pt-1">
              <ContactCtaLinks location="service_woocommerce_hero" />
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What does a WooCommerce NetSuite integration do?
            </h2>
            <p className="max-w-[820px] bg-[#EEF7F6] rounded-xl p-6 text-lg text-[#12201F] leading-relaxed">
              <strong>Short answer:</strong> it keeps your store and NetSuite in step. Customers and orders move from WooCommerce into NetSuite, and order status and refunds move back. Products and stock need a decision: one system must be the master, and stock is often a flow you add yourself.
            </p>
            <div className="border border-[#D5E5E3] rounded-xl overflow-hidden max-w-[820px]">
              <table className="w-full text-left text-[16px] md:text-[17px] text-[#12201F]">
                <thead className="bg-[#EEF7F6]">
                  <tr>
                    <th scope="col" className="w-1/2 p-4 font-bold">
                      What syncs
                    </th>
                    <th scope="col" className="w-1/2 p-4 font-bold">
                      Usual direction
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {syncs.map(([what, direction]) => (
                    <tr key={what} className="border-t border-[#D5E5E3] align-top">
                      <th scope="row" className="p-4 font-medium">
                        {what}
                      </th>
                      <td className="p-4">{direction}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              Based on Celigo&apos;s WooCommerce – NetSuite template and Oracle&apos;s NetSuite Connector mappings. Our{" "}
              <Link href="/blogs/celigo-woocommerce-netsuite-integration" className={linkClass}>
                WooCommerce NetSuite integration guide
              </Link>{" "}
              covers each option and the setup steps.
            </p>
          </div>
        </section>

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What we do for WooCommerce and NetSuite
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

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Which option fits your store?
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
              If a connector already runs your store, we start by fixing it. We only suggest a switch or custom code when it is clearly simpler to run.
            </p>
          </div>
        </section>

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What usually needs attention
            </h2>
            <ul className="max-w-[820px] flex flex-col gap-4 text-lg text-[#12201F] leading-relaxed list-disc pl-6">
              <li>
                <strong>SKUs.</strong> In Oracle&apos;s default NetSuite Connector mappings, the WooCommerce SKU maps to the NetSuite item name. They must match exactly.
              </li>
              <li>
                <strong>Variations.</strong> A product with variations maps to a parent item in NetSuite, with the variations under it.
              </li>
              <li>
                <strong>Stock.</strong> Inventory is not in Celigo&apos;s template flows. If WooCommerce must show stock from your NetSuite locations, it needs its own flow.
              </li>
              <li>
                <strong>Product master.</strong> In the Celigo template, products flow from WooCommerce to NetSuite. If your catalog lives in NetSuite, change that first, or both systems will overwrite each other.
              </li>
              <li>
                <strong>Old plugins.</strong> NetSuite plans to remove SOAP web services in 2028.2, and new integrations cannot use token-based authentication from 2027.1. See our guides to <Link href="/blogs/netsuite-soap-to-rest-migration" className={linkClass}>SOAP to REST</Link> and <Link href="/blogs/netsuite-tba-to-oauth-2" className={linkClass}>TBA to OAuth 2.0</Link>.
              </li>
              <li>
                <strong>Shipping, tax and payments.</strong> Each WooCommerce method needs a clear match on the NetSuite sales order, and the totals must agree to the cent.
              </li>
            </ul>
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
                href="/#professional-projects"
                className="self-start min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
              >
                View all case studies
              </Link>
            </article>
          </div>
        </section>

        <section className="bg-[#EEF7F6] py-14 md:py-16">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-4">
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
              Why the NetSuite side matters
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              A WooCommerce order does not stop at the connector. When it becomes a sales order, every script and workflow on that record runs too. If one of them is slow or fails, the order fails, even though the connector looks fine. We work in SuiteScript every day, so we check both sides.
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

        <section className="bg-[#EEF7F6] py-14 md:py-16">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-3">
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
              How we work with you
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              We work on an hourly basis, for one fix or for ongoing support. We are an India-based consultancy that works with US brands and US NetSuite agencies. We usually reply within 24 to 48 hours.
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
                    Celigo NetSuite Integration
                  </h3>
                  <p className="text-[#12201F] text-[16px] leading-relaxed">
                    New Celigo flows, and fixes for flows that fail or create duplicates.
                  </p>
                </div>
                <div>
                  <Link
                    href="/services/celigo-netsuite-integration"
                    className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                  >
                    Explore Celigo integration
                  </Link>
                </div>
              </article>

              <article className="bg-[#F5F8F8] rounded-xl border border-[#D5E5E3] p-7 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-heading text-[21px] font-bold text-[#12201F] mb-2">
                    Shopify NetSuite Integration
                  </h3>
                  <p className="text-[#12201F] text-[16px] leading-relaxed">
                    Shopify and NetSuite with Celigo, NetSuite Connector or custom code.
                  </p>
                </div>
                <div>
                  <Link
                    href="/services/shopify-netsuite-integration"
                    className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                  >
                    Explore Shopify integration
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
              Discuss your WooCommerce integration
            </h2>
            <p className="max-w-[620px] text-[#E2F3F1] text-lg leading-relaxed">
              Tell us what should sync, or paste the error you see, in the contact form. You can also reach us directly by phone or email.
            </p>
            <ContactCtaLinks location="service_woocommerce_cta" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
