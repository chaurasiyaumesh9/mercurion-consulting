import { Check, Mail, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { TrackedLink } from "@/app/components/analytics/TrackedLink";
import { Footer } from "@/app/components/layout/Footer";
import { Navigation } from "@/app/components/layout/Navigation";
import { additionalProjects } from "@/app/components/sections/ProfessionalProjects";

const PAGE_URL = "https://mercurionconsulting.com/case-studies";
const PAGE_TITLE = "NetSuite and SuiteCommerce Case Studies | Mercurion";
const PAGE_DESCRIPTION =
  "20 NetSuite and SuiteCommerce projects: order splitting, live ShipHawk rates, preorders, gift with purchase, stock checks, Celigo sync and more.";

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

const detailedProjects = [
  {
    id: "order-splitting",
    title: "Splitting large marketplace orders in NetSuite",
    industry: "Global logistics and freight",
    need: "Sales orders from a marketplace channel were too large to fulfill as they were. They had to be broken into child orders, at scale.",
    built:
      "We automated a multi-order workflow that splits large sales orders into child orders for downstream fulfillment.",
    technologies: ["SuiteScript", "Map/Reduce", "Order Management"],
    decisions: [
      "The rule for the split, such as number of lines, warehouse or ship date",
      "How tax, discounts and shipping are shared between the child orders",
      "How a child order is recognized, so a restarted script never creates it twice",
      "When the original order is closed",
    ],
    guide: {
      href: "/blogs/netsuite-split-sales-order",
      label: "Read how to split a NetSuite sales order",
    },
    service: {
      href: "/services/suitescript-development",
      label: "SuiteScript development",
    },
  },
  {
    id: "shiphawk-checkout-rates",
    title: "Live ShipHawk rates in SuiteCommerce checkout",
    industry: "High-volume specialty retail",
    need: "A high-volume storefront needed accurate carrier rates during checkout.",
    built:
      "We integrated ShipHawk through a Scriptable Cart implementation and a SuiteCommerce extension for real-time shipping calculation.",
    technologies: ["ShipHawk", "Scriptable Cart", "SuiteCommerce Extension"],
    decisions: [
      "Whether item weights and sizes are complete enough for a correct rate",
      "What the shopper sees if the rate service does not answer",
      "When a saved rate can be used again, so checkout stays fast",
      "How free shipping and discount codes work with live rates",
    ],
    guide: {
      href: "/blogs/shiphawk-live-rates-suitecommerce-checkout",
      label: "Read how to show live ShipHawk rates",
    },
    service: {
      href: "/services/netsuite-integrations",
      label: "NetSuite integrations",
    },
  },
  {
    id: "preorders-backorders",
    title: "Preorders and in-stock items in one cart",
    industry: "Retail eCommerce",
    need: "Carts with both preorder and in-stock products had to be fulfilled correctly, without staff fixing orders by hand.",
    built:
      "We built configurable preorder and backorder logic that separates preordered items from in-stock items at checkout.",
    technologies: [
      "SuiteCommerce Advanced",
      "SuiteScript",
      "Checkout Customization",
    ],
    decisions: [
      "Whether the shopper gets one delivery or two",
      "When the card is charged for the preordered item",
      "Who updates the expected date, and where the shopper sees it",
      "What happens if the customer cancels only the preorder part",
    ],
    guide: {
      href: "/blogs/suitecommerce-preorders-backorders",
      label: "Read how to handle preorders and backorders",
    },
    service: {
      href: "/services/suitecommerce-development",
      label: "SuiteCommerce development",
    },
  },
  {
    id: "gift-with-purchase",
    title: "Gift with purchase in the cart",
    industry: "eCommerce promotions",
    need: "The store wanted to give a free item automatically to customers who reach an order threshold.",
    built:
      "We built gift-with-purchase logic that adds a promotional item when qualifying cart conditions are met.",
    technologies: ["SuiteScript", "SuiteCommerce Advanced", "Promotions"],
    decisions: [
      "Whether NetSuite's standard free gift promotion is enough",
      "What happens when the cart drops below the threshold again",
      "Whether the shopper can choose the gift or its size",
      "What to do when the gift is out of stock",
    ],
    guide: {
      href: "/blogs/suitecommerce-gift-with-purchase",
      label: "Read how to set up gift with purchase",
    },
    service: {
      href: "/services/suitecommerce-support",
      label: "SuiteCommerce support",
    },
  },
];

const guides: Record<string, { href: string; label: string }> = {
  "Inventory Validation for Product, Cart & Checkout": {
    href: "/blogs/suitecommerce-out-of-stock-overselling",
    label: "Read how to stop overselling",
  },
  "Self-Service Order Cancellation": {
    href: "/blogs/suitecommerce-cancel-order",
    label: "Read how to let customers cancel",
  },
  "Rules-Based Free Shipping": {
    href: "/blogs/suitecommerce-free-shipping-rules",
    label: "Read how free shipping rules work",
  },
  "Back-in-Stock Email Subscription": {
    href: "/blogs/suitecommerce-back-in-stock-notifications",
    label: "Read how to set up stock notifications",
  },
  "WooCommerce–NetSuite Data Synchronization": {
    href: "/blogs/celigo-woocommerce-netsuite-integration",
    label: "Read how to connect WooCommerce",
  },
};

const groupDefinitions = [
  {
    title: "Checkout, shipping and payments",
    projects: [
      "Inventory Validation for Product, Cart & Checkout",
      "Checkout Address Intelligence",
      "Rules-Based Free Shipping",
      "Checkout Financing and Payment Gateway Integration",
    ],
  },
  {
    title: "Product pages, catalog and speed",
    projects: [
      "Matrix Item Storefront Implementation",
      "Configurable Product Accessories",
      "Storefront Lazy Loading Optimization",
      "Deal of the Day Header Promotion",
    ],
  },
  {
    title: "Accounts, login and access",
    projects: [
      "B2B and B2C Storefront Access Segregation",
      "Self-Service Order Cancellation",
      "reCAPTCHA v3 Login Protection",
    ],
  },
  {
    title: "Marketing and repeat orders",
    projects: [
      "Post-Purchase Marketing and One-Click Reorders",
      "Back-in-Stock Email Subscription",
      "Affiliate Marketing Program Implementation",
    ],
  },
  {
    title: "NetSuite automation and integrations",
    projects: [
      "Customer and Project Address Synchronization",
      "WooCommerce–NetSuite Data Synchronization",
    ],
  },
];

const groups = groupDefinitions.map((group) => ({
  title: group.title,
  projects: group.projects.map((title) => {
    const project = additionalProjects.find((item) => item.title === title);
    if (!project) {
      throw new Error(`Unknown case study: ${title}`);
    }
    return project;
  }),
}));

const textLink =
  "min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors";

function TechnologyList({ items }: { items: string[] }) {
  return (
    <ul aria-label="Technology used" className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="px-3 py-1 bg-[#F5F8F8] border border-[#D5E5E3] rounded-full text-sm font-medium text-[#12201F]"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function ContactCtaLinks({ location }: { location: string }) {
  return (
    <div className="flex flex-col items-start gap-4">
      <Link
        href="/#contact"
        className="bg-[#2DD4BF] text-[#06201F] hover:bg-[#5EEAD4] font-bold px-7 min-h-[52px] inline-flex items-center justify-center rounded-lg transition-colors"
      >
        Discuss your project
      </Link>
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

export default function CaseStudiesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <main>
        <section className="bg-[#0F3D3E] text-white">
          <div className="max-w-[1120px] mx-auto px-6 py-16 md:py-[80px] flex flex-col gap-6">
            <p className="text-[#99F6E4] font-bold text-base md:text-[17px]">
              SuiteCommerce · SuiteScript · Integrations
            </p>
            <h1 className="max-w-[900px] font-heading text-3xl sm:text-4xl md:text-[48px] font-bold leading-[1.15] tracking-tight text-white">
              NetSuite and SuiteCommerce Case Studies
            </h1>
            <p className="max-w-[760px] text-lg md:text-[20px] leading-relaxed text-[#E2F3F1]">
              These are 20 production projects for retail, wholesale and logistics businesses. For each one you can see what was needed and what we built. We leave out client names to protect their confidentiality.
            </p>
            <div className="pt-1">
              <ContactCtaLinks location="case_studies_hero" />
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-10">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              Four projects in more detail
            </h2>
            {detailedProjects.map((project) => (
              <article
                key={project.id}
                id={project.id}
                className="scroll-mt-24 border border-[#D5E5E3] rounded-xl p-6 md:p-9 grid grid-cols-1 lg:grid-cols-2 gap-8"
              >
                <div className="flex flex-col gap-4">
                  <div>
                    <p className="text-[15px] font-medium text-[#4B5F5D]">
                      {project.industry}
                    </p>
                    <h3 className="mt-1 font-heading text-2xl md:text-[28px] font-bold leading-[1.25] text-[#12201F]">
                      {project.title}
                    </h3>
                  </div>
                  <div className="text-[17px] text-[#12201F] leading-relaxed">
                    <h4 className="font-bold">What was needed</h4>
                    <p>{project.need}</p>
                  </div>
                  <div className="text-[17px] text-[#12201F] leading-relaxed">
                    <h4 className="font-bold">What we built</h4>
                    <p>{project.built}</p>
                  </div>
                  <TechnologyList items={project.technologies} />
                </div>
                <div className="bg-[#EEF7F6] rounded-xl p-6 flex flex-col gap-4">
                  <h4 className="font-heading text-[19px] font-bold text-[#12201F]">
                    Planning something similar? Decide these first
                  </h4>
                  <ul className="flex flex-col gap-3">
                    {project.decisions.map((decision) => (
                      <li key={decision} className="flex items-start gap-3 text-[17px] text-[#12201F] leading-relaxed">
                        <Check className="w-5 h-5 shrink-0 mt-1 text-[#0F766E]" aria-hidden="true" />
                        <span>{decision}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-col items-start">
                    <Link href={project.guide.href} className={textLink}>
                      {project.guide.label}
                    </Link>
                    <Link href={project.service.href} className={textLink}>
                      {project.service.label}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#F5F8F8] py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-12">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
              More projects by type
            </h2>
            {groups.map((group) => (
              <div key={group.title} className="flex flex-col gap-5">
                <h3 className="font-heading text-2xl font-bold text-[#12201F]">
                  {group.title}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {group.projects.map((project) => {
                    const guide = guides[project.title];
                    return (
                      <article
                        key={project.title}
                        className="bg-white rounded-xl border border-[#D5E5E3] p-7 flex flex-col gap-4"
                      >
                        <h4 className="font-heading text-[20px] font-bold leading-snug text-[#12201F]">
                          {project.title}
                        </h4>
                        <p className="text-[16px] md:text-[17px] text-[#12201F] leading-relaxed">
                          <strong>Goal:</strong> {project.problem}
                        </p>
                        <p className="text-[16px] md:text-[17px] text-[#12201F] leading-relaxed">
                          <strong>What we did:</strong> {project.solution}
                        </p>
                        <TechnologyList items={project.technologies} />
                        {guide && (
                          <div>
                            <Link href={guide.href} className={textLink}>
                              {guide.label}
                            </Link>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#EEF7F6] py-14 md:py-16">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-3">
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
              Who does the work
            </h2>
            <p className="max-w-[820px] text-lg text-[#12201F] leading-relaxed">
              Umesh Chaurasiya, our founder and lead consultant, has 8+ years of NetSuite experience and works on every project himself. We work on an hourly basis with US brands, and with US NetSuite agencies as a{" "}
              <Link href="/netsuite-agency-partner" className="font-bold text-[#0F766E] underline hover:text-[#0F3D3E]">
                white-label team
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="bg-[#0F3D3E] text-white py-16 md:py-20">
          <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-6 items-start">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-white">
              Have a similar project?
            </h2>
            <p className="max-w-[620px] text-[#E2F3F1] text-lg leading-relaxed">
              Tell us what you want your store or NetSuite account to do. We usually reply within 24 to 48 hours.
            </p>
            <ContactCtaLinks location="case_studies_cta" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
