import { Check, Mail, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { TrackedLink } from "@/app/components/analytics/TrackedLink";
import { Footer } from "@/app/components/layout/Footer";
import { Navigation } from "@/app/components/layout/Navigation";
import { DataTable } from "@/app/blogs/components/ArticleLayout";
import {
  getFaqPageSchema,
  getOrganizationServiceSchema,
} from "@/app/lib/structuredData";

const PAGE_URL =
  "https://mercurionconsulting.com/services/suitecommerce-consultant";
const PAGE_TITLE = "SuiteCommerce Consultant for NetSuite Brands | Mercurion";
const PAGE_DESCRIPTION =
  "SuiteCommerce consultant for NetSuite brands and agencies: choose the right setup, plan upgrades, checkout, shipping and integrations, then build it.";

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
  "font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors";

const decisions = [
  {
    title: "SuiteCommerce or SuiteCommerce Advanced",
    text: "SuiteCommerce is updated by Oracle for you. SuiteCommerce Advanced gives you the source code, and the upgrades become your job. We help you weigh control against upkeep.",
    href: "/blogs/suitecommerce-advanced-to-suitecommerce",
    linkLabel: "Should you move from SCA to SuiteCommerce?",
  },
  {
    title: "Upgrade now or later",
    text: "How far behind your SuiteCommerce Advanced version is, which customizations would carry over, and which would need rebuilding.",
    href: "/blogs/suitecommerce-advanced-upgrade",
    linkLabel: "SCA upgrade and migration guide",
  },
  {
    title: "Configure, extend or customize",
    text: "What the standard settings can already do, and when a theme or an extension is worth the cost.",
    href: "/blogs/suitecommerce-customization",
    linkLabel: "SuiteCommerce customization guide",
  },
  {
    title: "A ready-made SuiteApp or a custom build",
    text: "For shipping rates, stock alerts, promotions and similar features, whether an existing app fits or custom work is needed.",
    href: "/blogs/shiphawk-live-rates-suitecommerce-checkout",
    linkLabel: "Example: ShipHawk rates in checkout",
  },
  {
    title: "What to fix first",
    text: "Slow pages, checkout errors and pages Google does not index, ordered by how much they cost you in orders.",
    href: "/blogs/suitecommerce-site-slow",
    linkLabel: "9 checks for a slow store",
  },
  {
    title: "How to connect other systems",
    text: "Shipping, payments, marketplaces and other tools: through Celigo, a SuiteApp, or a custom integration.",
    href: "/services/netsuite-integrations",
    linkLabel: "NetSuite integration services",
  },
];

const whichHelp = [
  ["You know exactly what you want built", "A developer. See SuiteCommerce development."],
  ["You are not sure what to build, or how", "A consultant: decide first, then build."],
  ["Something on the store is broken", "Support: find the cause and fix it."],
  ["An agency needs a SuiteCommerce specialist", "White-label work under the agency's name."],
];

const situations = [
  "Planning a new SuiteCommerce store or a redesign",
  "A SuiteCommerce Advanced site several releases behind",
  "Customizations from a previous agency that nobody on your team understands",
  "Checkout, shipping or payment needs that standard settings cannot handle",
  "An agency that needs a SuiteCommerce specialist for a client project",
];

const processSteps = [
  { title: "1. Understand", description: "Your store, your NetSuite setup and what you want to change." },
  { title: "2. Advise", description: "The options, what we suggest, and the hours we expect." },
  { title: "3. Build", description: "Development and testing in a sandbox, with regular updates." },
  { title: "4. Release", description: "Go-live and support after release." },
];

const relatedPosts = [
  { title: "How to Hire a SuiteCommerce Developer", href: "/blogs/hire-suitecommerce-developer" },
  { title: "SuiteCommerce Advanced Upgrade and Migration: What Breaks", href: "/blogs/suitecommerce-advanced-upgrade" },
  { title: "Should You Move from SuiteCommerce Advanced to SuiteCommerce?", href: "/blogs/suitecommerce-advanced-to-suitecommerce" },
  { title: "SuiteCommerce Customization: What You Can Change", href: "/blogs/suitecommerce-customization" },
  { title: "Why Is My SuiteCommerce Site Slow? 9 Checks to Run", href: "/blogs/suitecommerce-site-slow" },
  { title: "SuiteCommerce Pages Not Indexed by Google", href: "/blogs/suitecommerce-pages-not-indexed" },
];

const faqs = [
  {
    question: "What does a SuiteCommerce consultant do?",
    answer:
      "A SuiteCommerce consultant helps you decide how your NetSuite web store should work before money goes into building it: which product fits, what to customize and how, what to fix first, and how to connect shipping, payments and other systems.",
  },
  {
    question: "Do you also build what you recommend?",
    answer:
      "Yes. We advise and build, so the plan comes with a realistic estimate of the hours. You can also take our advice to your own developers.",
  },
  {
    question: "Do you work on SuiteCommerce Advanced as well as SuiteCommerce?",
    answer:
      "Yes. We work on SuiteCommerce and SuiteCommerce Advanced, including themes, extensions, Scriptable Cart and SuiteScript.",
  },
  {
    question: "How do you charge for consulting?",
    answer:
      "Hourly. We agree the starting hours with you before work begins.",
  },
  {
    question: "Can you work with our agency's clients?",
    answer:
      "Yes. We work with US NetSuite agencies as white-label SuiteCommerce consultants and developers.",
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
          Tell us about your store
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

export default function SuiteCommerceConsultantPage() {
  const serviceSchema = getOrganizationServiceSchema(
    "SuiteCommerce Consulting",
    PAGE_DESCRIPTION,
    PAGE_URL,
    "SuiteCommerce Consultant",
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
              SuiteCommerce · SuiteCommerce Advanced · Consulting
            </p>
            <h1 className="max-w-[900px] font-heading text-3xl sm:text-4xl md:text-[48px] font-bold leading-[1.15] tracking-tight text-white">
              SuiteCommerce Consultant for NetSuite eCommerce Brands
            </h1>
            <p className="max-w-[760px] text-lg md:text-[20px] leading-relaxed text-[#E2F3F1]">
              Need someone who knows SuiteCommerce to tell you what to do next, and then do it? We help brands and NetSuite agencies plan and build on SuiteCommerce and SuiteCommerce Advanced. Umesh Chaurasiya, our founder and lead consultant, has 8+ years of experience and works on every project himself.
            </p>
            <div className="pt-1">
              <ContactCtaLinks location="service_suitecommerce_consultant_hero" />
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-5">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What does a SuiteCommerce consultant do?
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              A SuiteCommerce consultant helps you decide how your NetSuite web store should work before money goes into building it: which product fits, what to customize and how, what to fix first, and how to connect shipping, payments and other systems. Because we also build, our advice comes with a realistic view of the hours involved.
            </p>
          </div>
        </section>

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What do we help you decide?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {decisions.map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-[#D5E5E3] rounded-xl p-6 flex flex-col gap-2"
                >
                  <h3 className="font-heading text-[21px] font-bold text-[#12201F]">
                    {item.title}
                  </h3>
                  <p className="text-[16px] md:text-[17px] text-[#12201F] leading-relaxed">
                    {item.text}
                  </p>
                  <Link
                    href={item.href}
                    className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                  >
                    {item.linkLabel}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Consultant, developer or support: which do you need?
            </h2>
            <div className="max-w-[820px] text-[17px] text-[#12201F]">
              <DataTable
                label="Which kind of SuiteCommerce help you need"
                headers={["Your situation", "Start with"]}
                rows={whichHelp}
              />
            </div>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              We do all three. See{" "}
              <Link href="/services/suitecommerce-development" className={linkClass}>
                SuiteCommerce development
              </Link>{" "}
              and{" "}
              <Link href="/services/suitecommerce-support" className={linkClass}>
                SuiteCommerce support
              </Link>
              . Agencies can read how we work as a{" "}
              <Link href="/netsuite-agency-partner" className={linkClass}>
                white-label NetSuite partner
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              When do brands and agencies ask us for help?
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {situations.map((item) => (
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
              How does an engagement work?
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
              We work on an hourly basis and agree the starting hours with you before work begins. We are an India-based consultancy that works with US brands and US NetSuite agencies. We usually reply within 24 to 48 hours. You can see our work in the{" "}
              <Link href="/case-studies" className={linkClass}>
                case studies
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Guides for SuiteCommerce decisions
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {relatedPosts.map((post) => (
                <li key={post.href}>
                  <Link
                    href={post.href}
                    className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-[#F5F8F8] py-16 md:py-20">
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
              Tell us about your store
            </h2>
            <p className="max-w-[620px] text-[#E2F3F1] text-lg leading-relaxed">
              Describe what you want to change in the contact form, or reach out directly by phone or email.
            </p>
            <ContactCtaLinks location="service_suitecommerce_consultant_cta" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
