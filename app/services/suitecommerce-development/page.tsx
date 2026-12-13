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
  "https://mercurionconsulting.com/services/suitecommerce-development";
const PAGE_TITLE = "SuiteCommerce Developer for eCommerce Brands | Mercurion";
const PAGE_DESCRIPTION =
  "SuiteCommerce developer for eCommerce brands: custom checkout, shipping rates, order logic and NetSuite integrations. Talk to a consultant.";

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

const deliverables = [
  "Custom development on SuiteCommerce and SuiteCommerce Advanced",
  "Checkout customization",
  "Live shipping rates inside checkout (for example ShipHawk)",
  "Order splitting, preorders and backorders",
  "Theme development",
  "Integrations between SuiteCommerce, NetSuite and third-party systems",
  "Fixing problems on an existing store",
  "Support after go-live",
];

const processSteps = [
  {
    title: "1. Understand",
    description: "Your workflow, store and NetSuite setup.",
  },
  {
    title: "2. Plan",
    description: "Scope, estimate and timeline, agreed before work starts.",
  },
  {
    title: "3. Build",
    description: "Development and testing, with regular updates.",
  },
  {
    title: "4. Release",
    description: "Go-live and production support.",
  },
];

const relatedWork = [
  {
    industry: "Global logistics and freight",
    title: "Order splitting",
    summary:
      "Large marketplace sales orders are split into fulfillable child orders with Map/Reduce.",
  },
  {
    industry: "High-volume specialty retail",
    title: "Live ShipHawk rates in checkout",
    summary:
      "Carrier rates calculated during checkout through Scriptable Cart and a SuiteCommerce extension.",
  },
  {
    industry: "Retail eCommerce",
    title: "Preorders and backorders",
    summary:
      "Mixed carts are separated at checkout so orders fulfill without manual work.",
  },
];

const faqs = [
  {
    question: "What is SuiteCommerce Advanced?",
    answer:
      "NetSuite's eCommerce platform. The storefront reads products, prices, inventory and orders directly from NetSuite.",
  },
  {
    question: "Can you customize checkout?",
    answer:
      "Yes. We customize checkout steps, validation, shipping options and order logic.",
  },
  {
    question: "Do you provide support after launch?",
    answer: "Yes. We support the store after go-live.",
  },
  {
    question: "Do you work with agencies?",
    answer:
      "Yes. We can work as a white-label SuiteCommerce developer for a US NetSuite agency.",
  },
  {
    question: "Do you work with US clients from India?",
    answer:
      "Yes. We are based in India and work with US eCommerce brands and US NetSuite agencies. We agree communication, working hours and release steps with you before the work starts.",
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
          Book a consultation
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

export default function SuiteCommerceDevelopmentPage() {
  const serviceSchema = getOrganizationServiceSchema(
    "SuiteCommerce Developer for eCommerce Brands",
    PAGE_DESCRIPTION,
    PAGE_URL,
    "SuiteCommerce Advanced Development",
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
              SuiteCommerce Advanced · NetSuite eCommerce
            </p>
            <h1 className="max-w-[900px] font-heading text-3xl sm:text-4xl md:text-[48px] font-bold leading-[1.15] tracking-tight text-white">
              SuiteCommerce Developer for eCommerce Brands
            </h1>
            <p className="max-w-[760px] text-lg md:text-[20px] leading-relaxed text-[#E2F3F1]">
              We are SuiteCommerce Advanced developers. We build and customize storefronts that run on NetSuite, so checkout, shipping, inventory rules and integrations work the way your business sells. Umesh Chaurasiya, our founder and lead consultant, has 8+ years of experience and works on every project himself.
            </p>
            <div className="pt-1">
              <ContactCtaLinks location="service_suitecommerce_hero" />
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What we do
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {deliverables.map((item) => (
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
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-10">
            <div className="flex flex-col gap-3">
              <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
                Who it is for
              </h2>
              <p className="max-w-[780px] text-lg text-[#12201F] leading-relaxed">
                eCommerce brands already on NetSuite, and US NetSuite agencies that need a SuiteCommerce developer for a client project.
              </p>
            </div>

            <div className="border-t border-[#D5E5E3] pt-8 flex flex-col gap-3">
              <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
                India-based SuiteCommerce developers for US clients
              </h2>
              <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
                We are an India-based SuiteCommerce consultancy that works with US eCommerce brands and US NetSuite agencies. You can hire a SuiteCommerce developer from India for a single project, an ongoing retainer, or as an offshore extension of your agency team. We agree the working hours, communication and release process with you at the start.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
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

        <section className="bg-[#F5F8F8] py-16 md:py-20">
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
                      href="/#professional-projects"
                      className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                    >
                      View case studies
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
                    All NetSuite Consulting Services
                  </h3>
                  <p className="text-[#12201F] text-[16px] leading-relaxed">
                    SuiteCommerce Advanced, SuiteScript automation, NetSuite integrations, and Angular frontend engineering.
                  </p>
                </div>
                <div>
                  <Link
                    href="/#services"
                    className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                  >
                    View all services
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
              Discuss your SuiteCommerce project
            </h2>
            <p className="max-w-[620px] text-[#E2F3F1] text-lg leading-relaxed">
              Send us your requirements through the contact form, or reach out directly by phone or email.
            </p>
            <ContactCtaLinks location="service_suitecommerce_cta" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
