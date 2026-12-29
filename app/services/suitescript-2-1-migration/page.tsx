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
  "https://mercurionconsulting.com/services/suitescript-2-1-migration";
const PAGE_TITLE = "SuiteScript 1.0 to 2.1 Migration Services | Mercurion";
const PAGE_DESCRIPTION =
  "SuiteScript 1.0 to 2.1 migration for NetSuite teams. We audit your scripts, migrate and test them, and release without breaking your business.";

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

const migrationItems = [
  "SuiteScript 1.0 scripts to SuiteScript 2.1",
  "SuiteScript 2.0 scripts to SuiteScript 2.1",
  "Scheduled, user event, client, Suitelet, RESTlet and map/reduce scripts",
  "Scripts used by integrations and connectors",
];

const attentionItems = [
  "The 1.0 API is different from 2.x. A call such as nlapiLoadRecord becomes record.load, and the structure of the script changes, not just the syntax.",
  "The newer runtime is stricter. Code that worked before can behave differently or be rejected.",
  "Dates, numbers and JSON can come out differently. A script can run without errors and still produce different values, so we compare outputs.",
  "RESTlets and integrations: changes to response format, error handling or data types can affect the systems that receive the data.",
  "Client scripts: modern syntax that older browsers cannot run, and shared modules used on both server and client.",
];

const onboardingItems = [
  "Access to your NetSuite sandbox and the right roles",
  "Access to the script files or repository if there is one",
  "A list of the integrations that use scripts",
];

const faqs = [
  {
    question: "Do SuiteScript 2.0 scripts need to be rewritten for 2.1?",
    answer:
      "Many 2.0 scripts need few or no code changes, but each one should be tested on 2.1 before release.",
  },
  {
    question: "When does SuiteScript 2.1 become mandatory?",
    answer:
      "Oracle's timeline says all new and existing scripts must use SuiteScript 2.1 in the NetSuite 2028.2 release. We check your scripts against the current timeline during the audit.",
  },
  {
    question: "Does every script need to be migrated?",
    answer:
      "No. Part of the audit is deciding which scripts to migrate, rewrite or retire.",
  },
  {
    question: "How do you test migrated scripts?",
    answer:
      "In a sandbox that matches production. We compare the results with the original scripts and test the full business process.",
  },
  {
    question: "Can you migrate scripts used by integrations?",
    answer:
      "Yes. We check scripts used by integrations and connectors as part of the audit.",
  },
  {
    question: "How are you priced?",
    answer:
      "We work on an hourly basis. The audit gives you an estimate of the hours before the migration starts.",
  },
  {
    question: "Will my live account be affected during the migration?",
    answer:
      "No. The work is done and tested in a sandbox, and we release to production in stages.",
  },
  {
    question: "Do you work with US NetSuite agencies?",
    answer:
      "Yes. We can work as a white-label SuiteScript developer for a US NetSuite agency.",
  },
];

function AuditCtaLinks({ location }: { location: string }) {
  return (
    <div className="flex flex-col items-start gap-4">
      <div className="flex flex-wrap gap-4">
        <Link
          href="/#contact"
          className="bg-[#2DD4BF] text-[#06201F] hover:bg-[#5EEAD4] font-bold px-7 min-h-[52px] inline-flex items-center justify-center rounded-lg transition-colors"
        >
          Ask for a script audit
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

export default function SuiteScriptMigrationPage() {
  const serviceSchema = getOrganizationServiceSchema(
    "SuiteScript 2.1 Migration Services",
    PAGE_DESCRIPTION,
    PAGE_URL,
    "SuiteScript 2.1 Migration",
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
              SuiteScript 2.1 · NetSuite Migration
            </p>
            <h1 className="max-w-[900px] font-heading text-3xl sm:text-4xl md:text-[48px] font-bold leading-[1.15] tracking-tight text-white">
              SuiteScript 2.1 Migration Services
            </h1>
            <p className="max-w-[760px] text-lg md:text-[20px] leading-relaxed text-[#E2F3F1]">
              NetSuite is phasing out older SuiteScript versions. We audit your existing scripts, migrate the ones you need to SuiteScript 2.1, test them in a sandbox and release them in stages. Umesh Chaurasiya, our founder and lead consultant, has 8+ years of experience and works on every project himself.
            </p>
            <div className="pt-1">
              <AuditCtaLinks location="service_suitescript_migration_hero" />
            </div>
          </div>
        </section>

        <section className="bg-[#FFF7E6] py-14 md:py-16">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-4">
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
              Why migrate now
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              From the NetSuite 2028.2 release, all new and existing scripts must use SuiteScript 2.1, according to{" "}
              <a
                href="https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_7161922360.html"
                className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors"
              >
                Oracle&apos;s transition timeline
              </a>
              . Support for SuiteScript 1.0, 2.0 and 2.x is expected to be removed in that release.
            </p>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              SuiteScript 1.0 is affected sooner. From 2027.1, NetSuite plans to support it for critical issues only. Scripts that are not migrated are at risk of stopping. A migration also needs time for auditing and testing, so it is safer to start early.
            </p>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              <strong>Using SuiteCommerce?</strong> Oracle has exempted Commerce-related scripts from the 2028.2 deadline for now and asks customers not to start migrating them yet. Your other NetSuite scripts still need a plan. See {" "}
              <Link
                href="/blogs/suitecommerce-suitescript-2-1"
                className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors"
              >
                which SuiteCommerce scripts can wait
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What we migrate
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {migrationItems.map((item) => (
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

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white border border-[#D5E5E3] border-t-[3px] border-t-[#0D9488] rounded-xl p-7 flex flex-col gap-3">
                <h2 className="font-heading text-2xl font-bold leading-[1.2] text-[#12201F]">
                  Step 1: audit your scripts
                </h2>
                <p className="text-[17px] text-[#12201F] leading-relaxed">
                  We list every script and check its version, type, deployments, the records it works on and whether it is still in use. We map what each script depends on: workflows, saved searches, custom records and fields, shared modules and external systems. We also find out who owns each script, because some come from partners or bundles. Recently written scripts are checked too, because they are not always on 2.1. Each script is rated by how critical it is to your business, which decides the order and the depth of testing. To make a first list yourself, see{" "}
                  <Link
                    href="/blogs/find-scripts-not-on-suitescript-2-1"
                    className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors"
                  >
                    how to find scripts that are not on 2.1
                  </Link>
                  .
                </p>
              </div>

              <div className="bg-white border border-[#D5E5E3] border-t-[3px] border-t-[#0D9488] rounded-xl p-7 flex flex-col gap-3">
                <h2 className="font-heading text-2xl font-bold leading-[1.2] text-[#12201F]">
                  Step 2: decide what to do with each script
                </h2>
                <p className="text-[17px] text-[#12201F] leading-relaxed">
                  For every script we choose one of four actions: retire it, replace it, refactor it or migrate it. Many accounts have scripts nobody uses any more, and removing them makes the migration smaller.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
                What usually needs attention
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {attentionItems.map((item) => (
                  <li
                    key={item}
                    className="bg-white border border-[#D5E5E3] rounded-xl p-6 flex items-start gap-3"
                  >
                    <Check
                      className="w-5 h-5 shrink-0 mt-1 text-[#0F766E]"
                      aria-hidden="true"
                    />
                    <span className="text-[16px] md:text-[17px] text-[#12201F] leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white border border-[#D5E5E3] border-t-[3px] border-t-[#0D9488] rounded-xl p-7 flex flex-col gap-3">
                <h2 className="font-heading text-2xl font-bold leading-[1.2] text-[#12201F]">
                  Step 3: migrate and test
                </h2>
                <p className="text-[17px] text-[#12201F] leading-relaxed">
                  We test in a sandbox that matches your production account, and we check that its integrations do not point at live order, payment or warehouse systems. We migrate one group of scripts at a time and compare the results with the original: field values, amounts, dates, search results and the data sent to other systems. We test the whole business process, not only whether the script runs. For the changes that give no error, see{" "}
                  <Link
                    href="/blogs/suitescript-2-0-vs-2-1"
                    className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors"
                  >
                    SuiteScript 2.0 vs 2.1: what changes and what breaks
                  </Link>
                  . To look up the 2.1 equivalent of any 1.0 function, use our{" "}
                  <Link
                    href="/blogs/suitescript-1-0-to-2-1-api-map"
                    className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors"
                  >
                    SuiteScript 1.0 to 2.1 API map
                  </Link>
                  .
                </p>
              </div>

              <div className="bg-white border border-[#D5E5E3] border-t-[3px] border-t-[#0D9488] rounded-xl p-7 flex flex-col gap-3">
                <h2 className="font-heading text-2xl font-bold leading-[1.2] text-[#12201F]">
                  Step 4: release in stages
                </h2>
                <p className="text-[17px] text-[#12201F] leading-relaxed">
                  We deploy in stages, starting with the less critical scripts, and watch the results after each release.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="flex flex-col gap-3">
              <h2 className="font-heading text-2xl md:text-[28px] font-bold leading-[1.2] text-[#12201F]">
                How we work with you
              </h2>
              <p className="text-[17px] text-[#12201F] leading-relaxed">
                We work on an hourly basis. The audit gives you a clear list of scripts and an estimate of the hours before the migration starts. You can hire us for one migration or as an ongoing part of your team.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="font-heading text-2xl md:text-[28px] font-bold leading-[1.2] text-[#12201F]">
                What we need to get started
              </h2>
              <ul className="space-y-2.5 text-[17px] text-[#12201F]">
                {onboardingItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="w-5 h-5 shrink-0 mt-1 text-[#0F766E]"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="bg-[#EEF7F6] py-14 md:py-16">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-10">
            <div className="flex flex-col gap-3">
              <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
                Who it is for
              </h2>
              <p className="max-w-[780px] text-lg text-[#12201F] leading-relaxed">
                NetSuite teams with older custom scripts, and US NetSuite agencies that need a SuiteScript developer for a client migration. Agencies can read more about our{" "}
                <Link
                  href="/netsuite-agency-partner"
                  className="font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors"
                >
                  white-label NetSuite developers
                </Link>
                .
              </p>
            </div>

            <div className="border-t border-[#D5E5E3] pt-8 flex flex-col gap-3">
              <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
                India-based SuiteScript developers for US NetSuite teams
              </h2>
              <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
                We are an India-based NetSuite consultancy that works with US companies and US NetSuite agencies. You can hire us for one migration, an ongoing retainer, or as an offshore extension of your agency team. We agree the working hours, communication and release process with you at the start.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Related services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <article className="bg-white rounded-xl border border-[#D5E5E3] p-7 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-heading text-[21px] font-bold text-[#12201F] mb-2">
                    SuiteCommerce Developer for eCommerce Brands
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

              <article className="bg-white rounded-xl border border-[#D5E5E3] p-7 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-heading text-[21px] font-bold text-[#12201F] mb-2">
                    All NetSuite Consulting Services
                  </h3>
                  <p className="text-[#12201F] text-[16px] leading-relaxed">
                    SuiteCommerce Advanced development, SuiteScript development, NetSuite integrations, and Angular frontend engineering.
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
              Ready to audit your SuiteScript code?
            </h2>
            <p className="max-w-[620px] text-[#E2F3F1] text-lg leading-relaxed">
              Send us your requirements through the contact form, or reach out directly by phone or email.
            </p>
            <AuditCtaLinks location="service_suitescript_migration_cta" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
