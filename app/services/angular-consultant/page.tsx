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
  "https://mercurionconsulting.com/services/angular-consultant";
const PAGE_TITLE = "Angular Consultant for Enterprise Apps | Mercurion";
const PAGE_DESCRIPTION =
  "Angular consulting for new apps, AngularJS to Angular migration, version upgrades and performance fixes. 8+ years of Angular experience, billed hourly.";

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
  "New Angular applications, from the first screen to release",
  "AngularJS to Angular migration",
  "Angular version upgrades",
  "Performance fixes for slow pages and large bundles",
  "State management with NgRx and RxJS",
  "Large data grids with ag-Grid",
];

const signs = [
  [
    "The app still runs on AngularJS (1.x)",
    "Google ended AngularJS support at the end of 2021, so it gets no more security fixes.",
  ],
  [
    "The app is several Angular versions behind",
    "Each major version is supported for 18 months, and upgrades get harder the longer you wait.",
  ],
  [
    "Pages are slow or freeze with large data",
    "Usually change detection, large bundles or heavy grids. These can be measured and fixed.",
  ],
  [
    "Your team is busy and the backlog is growing",
    "An extra senior developer, paid by the hour, can take features or fixes off the list.",
  ],
];

const processSteps = [
  {
    title: "1. Review",
    description:
      "We read the code, the build and the current Angular version, and note the risks.",
  },
  {
    title: "2. Plan",
    description:
      "We agree the order of the work and the starting hours before work begins.",
  },
  {
    title: "3. Build and test",
    description:
      "We work in small steps in your repository, so the app keeps working between them.",
  },
  {
    title: "4. Release",
    description: "We help with the release and check the app after it goes live.",
  },
];

const faqs = [
  {
    question: "Can you migrate AngularJS to Angular?",
    answer:
      "Yes. We usually move the app in stages, so it keeps working while screens move to Angular one by one.",
  },
  {
    question: "Can you upgrade an app that is several versions behind?",
    answer:
      "Yes. We upgrade one major version at a time, following the Angular update guide, and test after each step.",
  },
  {
    question: "Can you work in our existing code and process?",
    answer:
      "Yes. We work in your repository, follow your branching and review process, and keep your team informed.",
  },
  {
    question: "Do you only do NetSuite work?",
    answer:
      "No. NetSuite is our main focus, and we also take Angular projects. Umesh has 8+ years of Angular experience.",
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
          Discuss your Angular project
        </Link>
        <Link
          href="/#professional-projects"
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

export default function AngularConsultantPage() {
  const serviceSchema = getOrganizationServiceSchema(
    "Angular Consulting",
    PAGE_DESCRIPTION,
    PAGE_URL,
    "Angular Development",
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
              Angular · TypeScript · NgRx · RxJS
            </p>
            <h1 className="max-w-[900px] font-heading text-3xl sm:text-4xl md:text-[48px] font-bold leading-[1.15] tracking-tight text-white">
              Angular Consultant for Enterprise Apps
            </h1>
            <p className="max-w-[760px] text-lg md:text-[20px] leading-relaxed text-[#E2F3F1]">
              We build new Angular applications, migrate AngularJS apps to Angular, upgrade older Angular versions and fix slow pages. Umesh Chaurasiya, our founder and lead consultant, has 8+ years of Angular experience and works on every project himself.
            </p>
            <div className="pt-1">
              <ContactCtaLinks location="service_angular_hero" />
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              What we do in Angular
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((item) => (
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

        <section className="bg-[#EEF7F6] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              When do you need an Angular consultant?
            </h2>
            <div className="border border-[#D5E5E3] rounded-xl overflow-hidden bg-white">
              <table className="w-full text-left text-[16px] md:text-[17px] text-[#12201F]">
                <thead className="bg-[#F5F8F8]">
                  <tr>
                    <th scope="col" className="w-1/2 p-4 font-bold">
                      What you see
                    </th>
                    <th scope="col" className="w-1/2 p-4 font-bold">
                      Why it matters
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {signs.map(([sign, why]) => (
                    <tr key={sign} className="border-t border-[#D5E5E3] align-top">
                      <th scope="row" className="p-4 font-medium">
                        {sign}
                      </th>
                      <td className="p-4">{why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              Angular publishes a new major version about every six months. See the official{" "}
              <a
                href="https://angular.dev/reference/releases"
                className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E]"
              >
                Angular release and support schedule
              </a>
              .
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-4">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              How we upgrade and migrate Angular apps
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              We never jump several versions at once. We move one major version at a time with the steps in the official{" "}
              <a
                href="https://angular.dev/update-guide"
                className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E]"
              >
                Angular update guide
              </a>
              , fix what breaks, run the tests and only then take the next step. For AngularJS apps we move screens in stages, so the app stays usable the whole time.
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

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Related work
            </h2>
            <article className="max-w-[820px] bg-white rounded-xl border border-[#D5E5E3] p-7 flex flex-col gap-3">
              <p className="text-sm font-medium text-[#4B5F5D]">Enterprise application</p>
              <h3 className="font-heading text-[21px] font-bold text-[#12201F]">
                Tax-compliance application in Angular
              </h3>
              <p className="text-[#12201F] text-[16px] leading-relaxed">
                Enterprise tax-compliance application delivery using NgRx, RxJS and ag-Grid.
              </p>
            </article>
          </div>
        </section>

        <section className="bg-[#EEF7F6] py-14 md:py-16">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-3">
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
              How we work with you
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              We work on an hourly basis, for one project or as ongoing help for your team. We are an India-based consultancy that works remotely with US clients, and we usually reply within 24 to 48 hours.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20 border-b border-[#EEF7F6]">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Angular with NetSuite
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              Our main work is NetSuite. If your Angular app reads or writes NetSuite data, we can build both sides, the Angular screens and the RESTlets or Suitelets behind them.
            </p>
            <div className="flex flex-wrap gap-x-8">
              <Link href="/netsuite-consultant" className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors">
                Our NetSuite consulting
              </Link>
              <Link href="/services/netsuite-integrations" className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors">
                Explore NetSuite integrations
              </Link>
              <Link href="/blogs/suitecommerce-angular-hybrid-frontend" className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors">
                Angular on SuiteCommerce: hybrid frontend guide
              </Link>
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
                  <p className="text-[17px] text-[#12201F] leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#0F3D3E] text-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6 items-start">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-white">
              Discuss your Angular project
            </h2>
            <p className="max-w-[620px] text-[#E2F3F1] text-lg leading-relaxed">
              Tell us about your app, its Angular version and what you need, in the contact form. You can also reach us directly by phone or email.
            </p>
            <ContactCtaLinks location="service_angular_cta" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
