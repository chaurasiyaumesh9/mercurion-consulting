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
  "https://mercurionconsulting.com/services/suitecommerce-support";
const PAGE_TITLE = "SuiteCommerce & SuiteCommerce Advanced Support | Mercurion";
const PAGE_DESCRIPTION =
  "Support for SuiteCommerce and SuiteCommerce Advanced stores that are broken, slow or left without a developer. We find the cause and fix it safely.";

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

const problems = [
  {
    lead: "Checkout errors:",
    detail: "customers cannot place an order, or payment fails at the last step.",
  },
  {
    lead: "Wrong shipping costs:",
    detail: "rates, free shipping or shipping methods do not match your rules.",
  },
  {
    lead: "Slow pages:",
    detail: "category, product or checkout pages take too long to load.",
  },
  {
    lead: "Broken extensions:",
    detail: "a custom feature stops working or clashes with another one.",
  },
  {
    lead: "Problems after a NetSuite release:",
    detail: "something that worked last month now behaves differently.",
  },
  {
    lead: "Wrong stock or prices:",
    detail: "the site shows something different from NetSuite.",
  },
  {
    lead: "Items missing from the store:",
    detail: "a product is set up in NetSuite but does not appear on the website.",
  },
  {
    lead: "Failed deploys:",
    detail: "gulp deploy stops with an error, or changes never reach the site.",
  },
];

const supportByProduct = [
  {
    title: "SuiteCommerce and SuiteCommerce MyAccount",
    text: "Oracle updates the core application for you. Support means keeping your theme and extensions working after each release, fixing what breaks, and testing before Oracle's updates reach your live site.",
  },
  {
    title: "SuiteCommerce Advanced",
    text: "SCA is an unmanaged bundle: you own the source code and choose when to upgrade. Support means fixing custom modules, applying Oracle's patches, and planning upgrades so customizations are not lost.",
  },
];

const situations = [
  "Your developer or agency is no longer available",
  "Nobody on your team knows how the site was customized",
  "Your agency needs extra SuiteCommerce help for a client",
  "You are close to launch and need go-live support",
];

const processSteps = [
  {
    title: "1. Look",
    description:
      "We reproduce the problem and read the code, scripts and settings behind it.",
  },
  {
    title: "2. Explain",
    description:
      "We tell you the cause, the fix we suggest and the hours we expect.",
  },
  {
    title: "3. Fix and test",
    description: "We make the change in a sandbox and test it with you.",
  },
  {
    title: "4. Release",
    description: "We release it to the live site and check it after release.",
  },
];

const startItems = [
  "A short description of the problem, with screenshots or a screen recording",
  "The page address and the steps to see it",
  "Access to a sandbox, if you have one",
  "Access to the site code or the extensions in your account",
  "Anything that changed just before the problem started",
];

const relatedPosts = [
  {
    title: "SuiteCommerce Pages Not Indexed by Google: Causes and Fixes",
    href: "/blogs/suitecommerce-pages-not-indexed",
  },
  {
    title: "SuiteCommerce Secure Domain (HTTPS): Setup and Known Issues",
    href: "/blogs/suitecommerce-secure-domain-https",
  },
  {
    title: "SuiteCommerce Require Login for Pricing: Setup and Fixes",
    href: "/blogs/suitecommerce-login-to-see-prices",
  },
  {
    title: "SuiteCommerce Checkout Errors: Known Issues and Fixes",
    href: "/blogs/suitecommerce-checkout-errors",
  },
  {
    title: "SuiteCommerce Guest Checkout and the NOT ALLOWED Error",
    href: "/blogs/suitecommerce-guest-checkout-not-allowed",
  },
  {
    title: "SuiteCommerce Item URLs: URL Components and Aliases",
    href: "/blogs/suitecommerce-item-urls",
  },
  {
    title: "SuiteCommerce Sitemap Generator: Fix Missing Pages",
    href: "/blogs/suitecommerce-sitemap-generator",
  },
  {
    title: "SuiteCommerce robots.txt, Facets and Redirects",
    href: "/blogs/suitecommerce-robots-txt",
  },
  {
    title: "SuiteCommerce SEO Page Generator: Fix What Google Sees",
    href: "/blogs/suitecommerce-seo-page-generator",
  },
  {
    title: "Why Is My SuiteCommerce Site Slow? 9 Checks to Run",
    href: "/blogs/suitecommerce-site-slow",
  },
  {
    title: "How to Let Customers Cancel Orders in SuiteCommerce",
    href: "/blogs/suitecommerce-cancel-order",
  },
  {
    title: "SuiteCommerce Free Shipping Rules: How to Set Them Up",
    href: "/blogs/suitecommerce-free-shipping-rules",
  },
  {
    title: "How to Show Live ShipHawk Rates in SuiteCommerce Checkout",
    href: "/blogs/shiphawk-live-rates-suitecommerce-checkout",
  },
  {
    title: "How to Handle Preorders and Backorders in SuiteCommerce",
    href: "/blogs/suitecommerce-preorders-backorders",
  },
  {
    title: "SuiteCommerce Item Not Showing on the Website: What to Check",
    href: "/blogs/suitecommerce-item-not-showing",
  },
  {
    title: "SuiteCommerce Extension Not Showing After Activation",
    href: "/blogs/suitecommerce-extension-not-showing",
  },
  {
    title: "SuiteCommerce Gulp Deploy Errors: Node Versions and Fixes",
    href: "/blogs/suitecommerce-gulp-deploy-errors",
  },
  {
    title: "SuiteCommerce Advanced Upgrade and Migration: What Breaks",
    href: "/blogs/suitecommerce-advanced-upgrade",
  },
  {
    title: "SuiteCommerce GA4 and Google Tag Manager Setup",
    href: "/blogs/suitecommerce-google-analytics-4",
  },
  {
    title: "SuiteCommerce Out-of-Stock Overselling: How to Stop It",
    href: "/blogs/suitecommerce-out-of-stock-overselling",
  },
];

const faqs = [
  {
    question: "What does SuiteCommerce support include?",
    answer:
      "Fixing bugs and errors on the live store, checkout and payment problems, slow pages, extensions or themes that stopped working, problems after a SuiteCommerce Advanced upgrade, and small changes. Each fix is tested in a sandbox or on a development domain first.",
  },
  {
    question: "Can you work on a site another agency built?",
    answer:
      "Yes. We start by reading the existing code and settings, so we understand how the site was built before we change anything.",
  },
  {
    question: "Does NetSuite support fix custom SuiteCommerce code?",
    answer:
      "NetSuite publishes patches for known issues in its own code, so check those first. Problems in a custom theme or extension usually need a developer.",
  },
  {
    question: "Do you work on SuiteCommerce and SuiteCommerce Advanced?",
    answer:
      "Yes. We work on SuiteCommerce and SuiteCommerce Advanced sites, including themes, extensions, Scriptable Cart and SuiteScript.",
  },
  {
    question: "How do you charge for support?",
    answer:
      "Hourly. We look at the problem first and tell you the hours we expect before we start the fix.",
  },
  {
    question: "Do you test fixes before they go live?",
    answer:
      "Yes. We test in a sandbox when one is available, and we agree with you how to check the fix after release.",
  },
  {
    question: "Can you support our agency's clients?",
    answer:
      "Yes. We also work with US NetSuite agencies as white-label SuiteCommerce developers.",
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
          Tell us what is broken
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

export default function SuiteCommerceSupportPage() {
  const serviceSchema = getOrganizationServiceSchema(
    "SuiteCommerce and SuiteCommerce Advanced Support",
    PAGE_DESCRIPTION,
    PAGE_URL,
    "SuiteCommerce Support",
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
              SuiteCommerce · SuiteCommerce Advanced · Support
            </p>
            <h1 className="max-w-[900px] font-heading text-3xl sm:text-4xl md:text-[48px] font-bold leading-[1.15] tracking-tight text-white">
              SuiteCommerce Support and Bug Fixes
            </h1>
            <p className="max-w-[760px] text-lg md:text-[20px] leading-relaxed text-[#E2F3F1]">
              Is your SuiteCommerce store not working the way it should? We find the cause, fix it in a sandbox and release it safely. Umesh Chaurasiya, our founder and lead consultant, has 8+ years of experience and works on every project himself.
            </p>
            <div className="pt-1">
              <ContactCtaLinks location="service_suitecommerce_support_hero" />
            </div>
          </div>
        </section>

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What does SuiteCommerce support include?
            </h2>
            <p className="bg-white border border-[#D5E5E3] rounded-xl p-6 text-[17px] md:text-[18px] text-[#12201F] leading-relaxed">
              <strong>Short answer:</strong> SuiteCommerce support means a developer who keeps your NetSuite web store working: fixing bugs and errors, checkout and payment problems, slow pages, extensions and themes that stop working, and problems after a SuiteCommerce Advanced upgrade. NetSuite&apos;s own support covers the platform. Custom code on your store, and the help you need with it, comes from a developer.
            </p>
            <p className="text-[17px] md:text-[18px] text-[#12201F] leading-relaxed">
              We support both SuiteCommerce and SuiteCommerce Advanced, for a single fix or ongoing help. Below are the problems we see most, how we fix them, and free guides you can check first.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What problems do we fix?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {problems.map((problem) => (
                <p
                  key={problem.lead}
                  className="bg-[#F5F8F8] border border-[#D5E5E3] rounded-xl p-6 text-[16px] md:text-[17px] text-[#12201F] leading-relaxed"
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

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              When do stores ask us for help?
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

        <section className="bg-[#FFF7E6] py-14 md:py-16">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-4">
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
              Check NetSuite&apos;s patches first
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              Some problems come from NetSuite&apos;s own code, and NetSuite publishes{" "}
              <a
                href="https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_157542784172.html"
                className={linkClass}
              >
                patches for known SuiteCommerce Advanced issues
              </a>
              . Look there before you pay anyone. If the problem is in your custom theme, extension or scripts, that is where we help.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              How is SuiteCommerce Advanced support different?
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              The work depends on which product your store runs on, because Oracle updates them differently.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {supportByProduct.map((item) => (
                <div
                  key={item.title}
                  className="bg-[#F5F8F8] border border-[#D5E5E3] rounded-xl p-6"
                >
                  <h3 className="font-heading text-[21px] font-bold text-[#12201F] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[16px] md:text-[17px] text-[#12201F] leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              Not sure which one you have? Our guide to{" "}
              <Link href="/blogs/suitecommerce-advanced-upgrade" className={linkClass}>
                SuiteCommerce Advanced upgrades and versions
              </Link>{" "}
              shows how to check.
            </p>
          </div>
        </section>
        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              How do we fix it?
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
              What do we need to get started?
            </h2>
            <ul className="flex flex-col gap-3 max-w-[820px]">
              {startItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[17px] text-[#12201F] leading-relaxed"
                >
                  <Check
                    className="w-5 h-5 shrink-0 mt-1 text-[#0F766E]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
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
              We work on an hourly basis, for a single fix or for ongoing support. We are an India-based consultancy that works with US brands and US NetSuite agencies. We usually reply within 24 to 48 hours.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Guides for common SuiteCommerce problems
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

        <section className="bg-white pb-16 md:pb-20 border-b border-[#EEF7F6]">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Related services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <article className="bg-[#F5F8F8] rounded-xl border border-[#D5E5E3] p-7 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-heading text-[21px] font-bold text-[#12201F] mb-2">
                    SuiteCommerce Development
                  </h3>
                  <p className="text-[#12201F] text-[16px] leading-relaxed">
                    New features, themes, extensions and checkout customization for SuiteCommerce stores.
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

              <article className="bg-[#F5F8F8] rounded-xl border border-[#D5E5E3] p-7 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-heading text-[21px] font-bold text-[#12201F] mb-2">
                    NetSuite Integrations
                  </h3>
                  <p className="text-[#12201F] text-[16px] leading-relaxed">
                    New connections and fixes for integrations that fail or fall out of sync.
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
              Tell us what is broken
            </h2>
            <p className="max-w-[620px] text-[#E2F3F1] text-lg leading-relaxed">
              Describe the problem in the contact form, or reach out directly by phone or email.
            </p>
            <ContactCtaLinks location="service_suitecommerce_support_cta" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
