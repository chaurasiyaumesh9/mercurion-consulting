import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  Diagram,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("suitecommerce-structured-data");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const STRUCTURED_DATA = `${ORACLE}/section_158032882820.html`;
const SEO_TOOLS = `${ORACLE}/chapter_4053877422.html`;
const RICH_RESULTS = "https://search.google.com/test/rich-results";

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const propsTable = [
  ["name", "Name of the item"],
  ["description", "Description of the item"],
  ["image", "URL of an item image"],
  ["sku", "Merchant-specific identifier"],
  ["url", "URL of the item"],
  ["offers: price, priceCurrency, availability", "Offer price, ISO 4217 currency code, and stock status"],
  ["aggregateRating: ratingValue, reviewCount", "Overall rating and number of reviews"],
  ["review", "Reviews of the item"],
];

const stockTable = [
  ["InStock (default)", "https://schema.org/InStock", "Backorders are allowed and you want the item shown as available"],
  ["PreOrder", "https://schema.org/PreOrder", "Backorders are allowed and the item ships later"],
];

const sample = `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Example Electric Guitar - Dark",
  "description": "A short description of the item.",
  "sku": "GTR-735-DARK",
  "url": "https://www.yourstore.com/example-electric-guitar-dark",
  "image": "https://www.yourstore.com/images/guitar.jpg",
  "offers": {
    "@type": "Offer",
    "price": "769.00",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock"
  }
}
</script>`;

const faqs = [
  {
    question: "Does SuiteCommerce add product schema automatically?",
    answer:
      "Yes, once you turn it on. Set Markup Type to JSON-LD on the Structured Data Markup subtab of the website configuration, and SuiteCommerce adds Product markup to every product detail page.",
  },
  {
    question: "Which version do I need for JSON-LD?",
    answer:
      "Oracle lists SuiteCommerce or SuiteCommerce Advanced 2020.1 or later, with a theme based on the 2020.1 or later Base Theme.",
  },
  {
    question: "Why is there no structured data on my category pages?",
    answer:
      "That is how the feature works. Oracle says product list pages do not include the JSON-LD markup; only product detail pages do.",
  },
  {
    question: "What does the Out of Stock Behavior setting change?",
    answer:
      "Only the availability value when backorders are allowed. InStock, the default, shows the item as in stock; PreOrder shows it as a pre-order.",
  },
  {
    question: "How do I check the markup?",
    answer:
      "Paste a product URL into Google's Rich Results Test. It shows the Product markup Google found and any errors or warnings. For many products at once, use the reports in Google Search Console.",
  },
];

export default function StructuredDataPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Product markup missing or full of warnings?"
      ctaText="Send us a product URL. We check what search engines read on your product pages and fix the theme, extension or data behind it."
      ctaButton="Send us a product URL"
      service={{
        href: "/services/suitecommerce-development",
        label: "SuiteCommerce development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> SuiteCommerce and SuiteCommerce Advanced 2020.1 and later can add Product structured data in JSON-LD to every product detail page. Turn it on at Commerce &gt; Websites &gt; Configuration, Shopping Catalog tab, Structured Data Markup subtab, by setting Markup Type to JSON-LD. Your theme must be based on the 2020.1 or later Base Theme.
      </p>

      <Diagram
        name="suitecommerce-structured-data-checks"
        alt="SuiteCommerce structured data: what to check. No JSON-LD on product pages: set Markup Type to JSON-LD in the website configuration. Still nothing after you enable it: check the release and that the theme is based on the 2020.1 Base Theme. No markup on category pages: expected, only product detail pages get it. Backordered items show the wrong status: set Out of Stock Behavior to InStock or PreOrder. Warnings in Google: test a product URL in the Rich Results Test and fill the missing item data."
        caption="Most problems are a setting or the theme. Based on Oracle's Structured Data Markup page."
        desktop={{ width: 800, height: 667 }}
        mobile={{ width: 360, height: 1199 }}
      />

      <H2>What structured data does for a store</H2>
      <p>
        Structured data describes a page in a format search engines read directly: this is a product, this is its price, this is its rating. Oracle&apos;s <a href={STRUCTURED_DATA} className={linkClass}>Structured Data Markup</a> page says major search engines use it to discover more details about a page and improve search results. It is one of the <a href={SEO_TOOLS} className={linkClass}>SEO tools</a> Oracle lists for Commerce sites.
      </p>

      <H2>What you need</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li>SuiteCommerce or SuiteCommerce Advanced 2020.1 or later.</li>
        <li>A theme based on the 2020.1 or later Base Theme.</li>
      </ul>
      <p>
        If the store is on an older release, the feature is not there. That is one of the questions to weigh in a <Link href="/blogs/suitecommerce-advanced-upgrade" className={linkClass}>SuiteCommerce Advanced upgrade</Link>.
      </p>

      <H2>How to turn it on</H2>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Go to <strong>Commerce &gt; Websites &gt; Configuration</strong>.</li>
        <li>Select your website and domain and click <strong>Configure</strong>.</li>
        <li>Open the <strong>Shopping Catalog</strong> tab, then the <strong>Structured Data Markup</strong> subtab.</li>
        <li>Set <strong>Markup Type</strong> to <strong>JSON-LD</strong>. (No Markup turns it off.)</li>
        <li>Choose an <strong>Out of Stock Behavior</strong>, then save.</li>
      </ol>
      <p>
        After you save, Oracle says SuiteCommerce adds valid JSON-LD to each product detail page, inside a script tag in the HTML head.
      </p>

      <H2>The Out of Stock Behavior setting</H2>
      <p>
        This setting matters only when backorders are allowed. It decides what the <code>availability</code> value says:
      </p>
      <DataTable
        label="SuiteCommerce Out of Stock Behavior options for structured data"
        headers={["Option", "availability value", "When to use it"]}
        rows={stockTable}
        cardsOnPhone
      />
      <p>
        If you sell preorders through backorders, PreOrder is usually the honest choice. Our guide to <Link href="/blogs/suitecommerce-preorders-backorders" className={linkClass}>preorders and backorders in SuiteCommerce</Link> covers the store side.
      </p>

      <H2>What goes into the markup</H2>
      <p>
        Oracle lists these Product properties. They come from your item records, so empty fields mean missing properties:
      </p>
      <DataTable
        label="JSON-LD Product properties used by SuiteCommerce"
        headers={["Property", "Content"]}
        rows={propsTable}
      />
      <p>
        A product page&apos;s markup has this shape (a simplified example, not your exact output):
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Example of JSON-LD Product markup">
        <code>{sample}</code>
      </pre>

      <H2>Things that surprise people</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Category pages have no markup.</strong> Oracle says product list pages do not include JSON-LD; only product detail pages do.</li>
        <li><strong>Matrix items share one URL.</strong> Parent and child matrix items have the same URL, so search engines treat them as one page.</li>
        <li><strong>Ratings appear only with reviews.</strong> aggregateRating and review come from product reviews, so items without reviews will not have them.</li>
        <li><strong>Crawlers read the prerendered page.</strong> If the SEO page generator stops early, the markup may be missing from what Google sees. See our <Link href="/blogs/suitecommerce-seo-page-generator" className={linkClass}>SEO page generator guide</Link>.</li>
      </ul>

      <H2>How to test it</H2>
      <p>
        Paste a product URL into Google&apos;s <a href={RICH_RESULTS} className={linkClass}>Rich Results Test</a>. It lists the Product markup it found, plus errors and warnings. Warnings usually point to missing item data, such as no image or no description. Fill the field on the item record and test again.
      </p>
      <p>
        Test a few kinds of items: a normal item, a matrix item, one on backorder and one with reviews. Once the markup is live, Google Search Console shows reports for the structured data it has found across the site.
      </p>
      <p>
        If you added your own markup through a theme or extension before turning this on, check that the page does not now carry two different Product blocks. Clean URLs help too; see our guide to <Link href="/blogs/suitecommerce-item-urls" className={linkClass}>SuiteCommerce item URLs</Link>.
      </p>
    </ArticleLayout>
  );
}
