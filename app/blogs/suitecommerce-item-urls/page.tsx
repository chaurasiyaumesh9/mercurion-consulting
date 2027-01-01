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

const post = getBlogPost("suitecommerce-item-urls");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ITEM_URLS = `${ORACLE}/section_N2695545.html`;
const ALIASES = `${ORACLE}/section_4299068434.html`;
const ENABLE_ALIASES = `${ORACLE}/section_4047713124.html`;
const ITEM_ALIASES = `${ORACLE}/section_4129902430.html`;
const FACET_URLS = `${ORACLE}/section_4129902565.html`;
const CANONICAL = `${ORACLE}/section_4411999499.html`;

const beforeAfter = [
  ["URL Component left blank", "www.yourstore.com/product/361", "The internal item ID is used"],
  ["URL Component set", "www.yourstore.com/prelude-tank-top", "Tells shoppers and crawlers what the page is about"],
];

const rulesTable = [
  ["The word category", "Reserved by NetSuite. Saving it gives a reserved string error"],
  ["Extensions nl, nlqs, f, xls, doc, jws", "Not supported in URL Components"],
  ["Special symbols", "Oracle advises standard names; badly formatted URLs are left out of the sitemap"],
  ["Site Builder sites", "URL aliases are ignored"],
];

const faqs = [
  {
    question: "What is a URL Component in NetSuite?",
    answer:
      "It is the field on the item record (Web Store subtab, Search Engine and Feeds section) that sets the readable part of the product URL. If it is blank, SuiteCommerce uses the internal item ID instead.",
  },
  {
    question: "What happens to the old URL if I change a URL Component?",
    answer:
      "Without an alias, Oracle says search engines and shoppers who use the old URL get a 404 error. Add the old value as a URL Component Alias and visitors are redirected to the new URL.",
  },
  {
    question: "Where do I turn on URL Component Aliases?",
    answer:
      "At Setup > Company > Enable Features, on the Web Presence subtab. The feature works in SuiteCommerce and SuiteCommerce Advanced. Oracle notes that turning it off deletes all existing aliases.",
  },
  {
    question: "Can facets have readable URLs too?",
    answer:
      "Yes. Go to Commerce > Marketing > SEO > URL Components for Facets. Changes there start a search index rebuild, so they can take a while to show.",
  },
  {
    question: "Should my store use www or not?",
    answer:
      "Oracle says both are equal for SEO. Pick one, mark it as the Primary Web Site URL, and use it in every absolute link. Other domains you list are redirected to it.",
  },
];

export default function ItemUrlsPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Changing product URLs on a live store?"
      ctaText="Send us what you plan to change. We set up URL Components, aliases and redirects so pages that rank today keep their place."
      ctaButton="Tell us the plan"
      service={{
        href: "/services/suitecommerce-support",
        label: "SuiteCommerce support",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> In SuiteCommerce, the readable part of a product URL comes from the <strong>URL Component</strong> field on the item record. Leave it blank and the URL shows the item&apos;s internal ID. If you change it later, add the old value as a <strong>URL Component Alias</strong>, or the old URL returns a 404.
      </p>

      <Diagram
        name="suitecommerce-item-url-fixes"
        alt="SuiteCommerce item URLs: what to do. The product URL shows a number: fill in the URL Component on the item's Web Store subtab. You are renaming a URL Component: add the old value as a URL Component Alias, or it returns 404. The Alias subtab is not there: enable URL Component Aliases under Web Presence. Facet URLs are unclear: set them at Commerce, Marketing, SEO, URL Components for Facets. www and non-www both work: mark one as the Primary Web Site URL."
        caption="The fixes we use most. Based on Oracle's item URL, alias and canonical domain pages."
        desktop={{ width: 800, height: 667 }}
        mobile={{ width: 360, height: 1120 }}
      />

      <H2>Why item URLs matter</H2>
      <p>
        Oracle&apos;s <a href={ITEM_URLS} className={linkClass}>Customizing Item URLs for SEO</a> page puts it simply: a well-defined item URL tells shoppers and search engines what the page is about before they open it.
      </p>
      <DataTable
        label="SuiteCommerce product URL with and without a URL Component"
        headers={["Setup", "Example URL", "Result"]}
        rows={beforeAfter}
        cardsOnPhone
      />

      <H2>How to set the URL Component on an item</H2>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Go to <strong>Lists &gt; Accounting &gt; Items</strong> and edit the item.</li>
        <li>Open the <strong>Web Store</strong> subtab.</li>
        <li>Under <strong>Search Engine and Feeds</strong>, fill in <strong>URL Component</strong>.</li>
        <li>Save.</li>
      </ol>
      <p>
        Oracle also asks you to add the URL Component field to the website&apos;s <strong>Search</strong> field set: Commerce &gt; Websites &gt; Website List, edit the site, open the <strong>Field Sets</strong> subtab, and add URL Component to the Search field set. Oracle lists both steps as needed for item URLs to use the URL Component.
      </p>
      <p>
        Keep the value short and descriptive. For a large catalog, set it with a CSV import or a script rather than item by item; the field is on the item record like any other.
      </p>

      <H2>Rules for URL Components</H2>
      <DataTable
        label="Values that cause problems in SuiteCommerce URL Components"
        headers={["Value", "What happens"]}
        rows={rulesTable}
      />

      <H2>Changing a URL without losing the page</H2>
      <p>
        Oracle&apos;s <a href={ALIASES} className={linkClass}>URL Component Aliases</a> page is clear about the risk. The old URL may already be indexed, bookmarked or shared. Change the URL Component and anyone who visits the old one, search engines included, gets a 404.
      </p>
      <p>
        Aliases fix that. Oracle&apos;s example: an item first set up as <code>tank-top-prelude</code> is renamed to <code>Prelude-Tank-Top</code>. With the old value saved as an alias, a visit to the old URL redirects to the new one. One item can have several aliases.
      </p>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Turn on the feature once: <a href={ENABLE_ALIASES} className={linkClass}>Setup &gt; Company &gt; Enable Features</a>, <strong>Web Presence</strong> subtab, check <strong>URL Component Aliases</strong>.</li>
        <li>On the item, enter the new URL Component.</li>
        <li>On the <a href={ITEM_ALIASES} className={linkClass}>URL Component Alias subtab</a>, add the old value, then save.</li>
      </ol>
      <p>
        Two cautions from Oracle. Aliases need Shopflow 1.06 or later and are supported only in SuiteCommerce and SuiteCommerce Advanced. And if the feature is ever turned off, all existing aliases are deleted. For URLs that are not item URLs, such as old pages after a redesign, use <Link href="/blogs/suitecommerce-robots-txt" className={linkClass}>NetSuite redirects</Link> instead.
      </p>

      <H2>Readable facet URLs</H2>
      <p>
        Facets can have URL Components too, so a filtered page looks like <code className="[overflow-wrap:anywhere]">www.yourstore.com/kitchen/plastic-spatulas</code>. Set them at <strong>Commerce &gt; Marketing &gt; SEO &gt; URL Components for Facets</strong>, following Oracle&apos;s <a href={FACET_URLS} className={linkClass}>facet URL steps</a>.
      </p>
      <p>
        Saving a change starts a search index rebuild, and the value cannot be edited again until it shows in the list. If it does not appear, wait for the index to finish, then rebuild the search index manually. Oracle also notes that the store configuration has to use the same facet values. Facet URLs create many pages, so read our note on <Link href="/blogs/suitecommerce-robots-txt" className={linkClass}>facets and robots.txt</Link> before you open them all to crawlers.
      </p>

      <H2>Pick one domain: www or not</H2>
      <p>
        Search engines see <code>www.yourstore.com</code> and <code>yourstore.com</code> as two sites. Oracle&apos;s <a href={CANONICAL} className={linkClass}>Canonical Domains</a> page says both are equal for SEO; what matters is choosing one and using it everywhere.
      </p>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Go to <strong>Commerce &gt; Websites &gt; Website List</strong> and edit the site.</li>
        <li>On the <strong>Domain</strong> subtab, check <strong>Primary Web Site URL</strong> for your main domain.</li>
        <li>Add each other domain that has a CNAME record as an alias, and save.</li>
      </ol>
      <p>
        Visitors on an alias domain are then redirected to the primary one, and Oracle says search engines treat that as a 301. Every alias needs a matching CNAME record with your DNS provider.
      </p>

      <p>
        If your store needs custom URL or redirect work, see our <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce developer</Link> page.
      </p>

      <H2>After you change URLs</H2>
      <p>
        Regenerate the sitemap so it lists the new URLs; our <Link href="/blogs/suitecommerce-sitemap-generator" className={linkClass}>Sitemap Generator guide</Link> covers that. Then check a few changed pages with URL Inspection in Google Search Console, and look at the product data search engines read in our guide to <Link href="/blogs/suitecommerce-structured-data" className={linkClass}>SuiteCommerce structured data</Link>.
      </p>
    </ArticleLayout>
  );
}
