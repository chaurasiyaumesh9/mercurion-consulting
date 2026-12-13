import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/app/components/layout/Footer";
import { Navigation } from "@/app/components/layout/Navigation";
import { formatPostDate, getBlogPost } from "@/app/lib/blogPosts";
import { getBlogPostingSchema, getFaqPageSchema } from "@/app/lib/structuredData";

const post = getBlogPost("suitecommerce-preorders-backorders");
const PAGE_URL = `https://mercurionconsulting.com/blogs/${post.slug}`;
const IMAGE = {
  url: "https://mercurionconsulting.com/og-image.webp",
  width: 1200,
  height: 630,
  alt: "Mercurion Consulting - NetSuite SuiteCommerce and SuiteScript",
};

export const metadata: Metadata = {
  title: post.metaTitle,
  description: post.description,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_US",
    url: PAGE_URL,
    title: post.metaTitle,
    description: post.description,
    siteName: "Mercurion Consulting",
    publishedTime: post.publishedAt,
    authors: ["Umesh Chaurasiya"],
    images: [IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: post.metaTitle,
    description: post.description,
    images: [{ url: IMAGE.url, alt: IMAGE.alt }],
  },
};

const stockOptions = [
  ["Allow back orders but display out-of-stock message", "Yes", "Yes"],
  ["Allow back orders with no out-of-stock message", "Yes", "No"],
  ["Disallow back orders but display out-of-stock message", "No", "Yes"],
  ["Remove item when out of stock", "No, it is hidden", "No"],
  ["Default", "Uses the website setting", "Uses the website setting"],
];

const mixedCartChoices = [
  [
    "Ship everything together",
    "Items that are used together",
    "The in-stock item waits too",
  ],
  [
    "One order, separate shipments",
    "Keeping one order number",
    "Extra shipping cost",
  ],
  [
    "Split into separate orders",
    "Clear handling of each part",
    "Payment, tax, shipping and discounts must be divided correctly",
  ],
];

const faqs = [
  {
    question: "Does SuiteCommerce support backorders?",
    answer:
      "Yes. The Out of Stock Behavior setting lets you allow backorders for the whole website or for single items.",
  },
  {
    question: "Does SuiteCommerce have a preorder setting?",
    answer:
      "The standard out-of-stock options do not include a separate preorder option. Stores usually use a custom message or custom development.",
  },
  {
    question: "Can I allow backorders for only some products?",
    answer:
      "Yes. The setting on the item record overrides the website setting.",
  },
  {
    question: "Can one order ship in two parts?",
    answer:
      "Yes. NetSuite can ship available items first and place the rest on backorder.",
  },
];

const linkClass =
  "font-bold text-[#0F766E] hover:text-[#0F3D3E] underline underline-offset-4 transition-colors";

function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-heading text-2xl md:text-[30px] font-bold leading-[1.25] text-[#12201F] pt-6">
      {children}
    </h2>
  );
}

function DataTable({
  label,
  headers,
  rows,
}: {
  label: string;
  headers: string[];
  rows: string[][];
}) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className="overflow-x-auto border border-[#D5E5E3] rounded-xl"
    >
      <table className="w-full min-w-[560px] text-left text-[16px]">
        <thead className="bg-[#EEF7F6]">
          <tr>
            {headers.map((header) => (
              <th key={header} scope="col" className="p-4 font-bold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-[#D5E5E3] align-top">
              <th scope="row" className="p-4 font-medium">
                {row[0]}
              </th>
              {row.slice(1).map((cell, index) => (
                <td key={headers[index + 1]} className="p-4">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function PreordersBackordersPost() {
  const articleSchema = getBlogPostingSchema({
    title: post.title,
    description: post.description,
    url: PAGE_URL,
    publishedAt: post.publishedAt,
  });
  const faqSchema = getFaqPageSchema(faqs);

  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Navigation />

      <main>
        <article>
          <header className="bg-[#0F3D3E] text-white">
            <div className="max-w-[800px] mx-auto px-6 py-14 md:py-[72px] flex flex-col gap-5">
              <Link
                href="/blogs"
                className="self-start min-h-11 inline-flex items-center font-bold text-[#99F6E4] hover:text-white transition-colors"
              >
                All articles
              </Link>
              <h1 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-bold leading-[1.15] tracking-tight text-white">
                {post.title}
              </h1>
              <p className="text-[#E2F3F1] text-[16px] md:text-[17px] leading-relaxed">
                By Umesh Chaurasiya, founder and lead consultant, Mercurion Consulting ·{" "}
                <time dateTime={post.publishedAt}>
                  {formatPostDate(post.publishedAt)}
                </time>
              </p>
            </div>
          </header>

          <div className="max-w-[800px] mx-auto px-6 py-12 md:py-16 flex flex-col gap-5 text-[17px] md:text-lg text-[#12201F] leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2">
            <p className="bg-[#EEF7F6] rounded-xl p-6">
              <strong>Short answer:</strong> NetSuite has standard settings for backorders, and you can set them for each item. Those settings do not include a separate preorder option. If you sell preorders, or let customers mix preorder and in-stock items in one cart, plan for extra setup or custom work.
            </p>

            <H2>Preorder or backorder: what is the difference?</H2>
            <ul>
              <li>
                <strong>Backorder:</strong> you normally stock the item, but it has run out. The customer buys now and waits for the next delivery.
              </li>
              <li>
                <strong>Preorder:</strong> the item has not been released or received yet. The customer buys before its launch date.
              </li>
            </ul>
            <p>
              NetSuite can see both as &quot;no stock available&quot;. Your customer does not. One expects a restock, the other expects a release date.
            </p>

            <H2>What NetSuite gives you as standard</H2>
            <p>
              The{" "}
              <a
                href="https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_4456262230.html"
                className={linkClass}
              >
                Out of Stock Behavior field
              </a>{" "}
              on the item record has these options:
            </p>
            <DataTable
              label="Out of Stock Behavior options"
              headers={[
                "Option",
                "Can customers buy it?",
                "Out-of-stock message?",
              ]}
              rows={stockOptions}
            />
            <p>
              The item setting overrides the website setting, so you can allow backorders on some products only. You can also write a custom out-of-stock message for each item.
            </p>

            <H2>Where the standard settings stop</H2>
            <p>The out-of-stock options do not cover:</p>
            <ul>
              <li>
                A &quot;Preorder&quot; label or button in place of &quot;Add to Cart&quot;
              </li>
              <li>A release date shown through the cart and checkout</li>
              <li>A limit on how many preorders you accept</li>
              <li>A rule for carts that mix preorder and in-stock items</li>
            </ul>
            <p>
              A custom message such as &quot;Ships in March&quot; may be enough for a few products. For regular launches, a common approach is to add custom item fields, such as a preorder checkbox and a release date, and have the storefront and scripts read them.
            </p>

            <H2>The mixed cart problem</H2>
            <p>
              A customer orders one in-stock item and one preorder item. You have three choices:
            </p>
            <DataTable
              label="Ways to handle a mixed cart"
              headers={["Choice", "Good for", "Watch out for"]}
              rows={mixedCartChoices}
            />
            <p>
              NetSuite helps with the first two. On a sales order, the{" "}
              <a
                href="https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N2281482.html"
                className={linkClass}
              >
                Commit setting
              </a>{" "}
              controls whether a line ships as stock becomes available or only when it is complete. The Ship Complete box holds the whole order until every item is ready. Splitting one web order into separate orders usually needs custom work.
            </p>

            <H2>Plan the payment before launch</H2>
            <p>
              NetSuite&apos;s help says a card authorization is{" "}
              <a
                href="https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N1567295.html"
                className={linkClass}
              >
                generally held for 3 to 7 days and can be captured against for up to 30 days
              </a>
              . A preorder can easily take longer than that. Decide early whether you charge at checkout or when the item ships, and confirm the rules with your payment provider.
            </p>

            <H2>What to tell the customer</H2>
            <p>
              Show the same information on the product page, in the cart, at checkout and in the order email:
            </p>
            <ul>
              <li>That the item is a preorder or backorder</li>
              <li>The expected shipping date</li>
              <li>Whether the rest of the order ships first</li>
              <li>When the card is charged</li>
            </ul>
            <p>
              If you sell in the US, read the{" "}
              <a
                href="https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule"
                className={linkClass}
              >
                FTC&apos;s guide to shipping dates and delay notices
              </a>{" "}
              before you publish a date.
            </p>

            <H2>How we approached it for a retail store</H2>
            <p>
              A retail eCommerce store had mixed carts with preorder and in-stock products. They needed to fulfill accurately without manual order intervention. We built configurable preorder and backorder logic with SuiteCommerce Advanced and SuiteScript that separates preordered items from in-stock items at checkout.
            </p>

            <H2>What to test before launch</H2>
            <ol>
              <li>A cart with only in-stock items</li>
              <li>A cart with only preorder items</li>
              <li>A mixed cart</li>
              <li>An item that sells out while it is in the cart</li>
              <li>Discounts, tax and shipping on a mixed cart</li>
              <li>The order confirmation email</li>
              <li>A cancelled preorder</li>
              <li>The day stock arrives: which orders are filled first?</li>
            </ol>

            <H2>Questions</H2>
            {faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="font-heading text-[19px] font-bold mb-1">
                  {faq.question}
                </h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </article>

        <section className="bg-[#0F3D3E] text-white py-14 md:py-16">
          <div className="max-w-[800px] mx-auto px-6 flex flex-col gap-6 items-start">
            <h2 className="font-heading text-2xl md:text-[32px] font-bold leading-[1.2] text-white">
              Need help with preorders?
            </h2>
            <p className="text-[#E2F3F1] text-lg leading-relaxed">
              We build preorder, backorder and order splitting logic for SuiteCommerce stores.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/#contact"
                className="bg-[#2DD4BF] text-[#06201F] hover:bg-[#5EEAD4] font-bold px-7 min-h-[52px] inline-flex items-center justify-center rounded-lg transition-colors"
              >
                Tell us how your store should work
              </Link>
              <Link
                href="/services/suitecommerce-development"
                className="border border-[#99F6E4] text-white hover:bg-white/10 font-bold px-7 min-h-[52px] inline-flex items-center justify-center rounded-lg transition-colors"
              >
                SuiteCommerce development services
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
