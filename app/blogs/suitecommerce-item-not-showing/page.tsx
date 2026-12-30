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

const post = getBlogPost("suitecommerce-item-not-showing");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ITEM_SEARCH_API = `${ORACLE}/section_1520340184.html`;
const TROUBLESHOOTING = `${ORACLE}/section_1560335048.html`;
const REBUILD = `${ORACLE}/bridgehead_1500035326.html`;
const UPDATE_EVENTS = `${ORACLE}/bridgehead_1500035310.html`;
const REBUILD_EVENTS = `${ORACLE}/bridgehead_1500035290.html`;
const JOB_STATUS = `${ORACLE}/bridgehead_1500035318.html`;
const CACHE = `${ORACLE}/section_1495124477.html`;

const itemChecks = [
  ["Display in Web Site", "Checked on the item record"],
  ["Inactive", "Not checked"],
  ["Income account", "The item has one"],
  ["Subsidiary", "With OneWorld, the item belongs to a subsidiary that is online for the website"],
  ["Item type", "Not an Other Charge Item or Discount Item"],
  ["Price", "A number, not a percentage such as 10% off"],
  ["Category", "In a Commerce Category or Site Builder Category, or Show Uncategorized Items is on"],
  ["Stock", "In stock, or the Out of Stock Behavior still shows the item"],
];

const faqs = [
  {
    question: "Why is my new item not showing on my SuiteCommerce site?",
    answer:
      "Check the item record first: Display in Web Site on, Inactive off, an income account, and a numeric price. Then check that it is in a category, or that uncategorized items are shown, and that it is in stock or allowed to show when out of stock. Finally, check that the search index update for the item has finished.",
  },
  {
    question: "How long does it take for an item change to show on the website?",
    answer:
      "Saving an item triggers a search index update, not a full rebuild. You can see the progress on the Job Status page from the Search Index Status column of the Website List. Pages can also be cached, so a change may take longer to appear for some visitors.",
  },
  {
    question: "How do I rebuild the SuiteCommerce search index?",
    answer:
      "Go to Commerce > Websites > Website List, click Edit next to the website, and choose Actions > Rebuild Search Index. Oracle says it can take up to 10 minutes to start, and you can request a rebuild only twice in 24 hours.",
  },
  {
    question: "Why can some customers see an item and others cannot?",
    answer:
      "Some settings depend on the customer, such as the subsidiary in a multi-subsidiary setup, the audience of a Site Builder category, and Personalized Catalog Views. Oracle's troubleshooting page has a flowchart for each of these.",
  },
  {
    question: "Can a customization hide items?",
    answer:
      "Yes. A theme, extension or custom module can change the search request or filter results. If the item is returned by the Item Search API but not shown on the page, look at the customization rather than the item record.",
  },
];

export default function SuiteCommerceItemNotShowingPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Items still missing from your store?"
      ctaText="Send us the item and the page where it should appear. We check the item setup, the search index and any customization that filters it out."
      ctaButton="Send us the item"
      service={{
        href: "/services/suitecommerce-development",
        label: "SuiteCommerce development services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> A SuiteCommerce item appears on the website only if it passes every check in the search index: Display in Web Site on, not inactive, an income account, a numeric price, an online subsidiary, a category (or uncategorized items shown), and stock or an out-of-stock setting that still shows it. Fix the item or category, then check that the search index update finished. If only some customers miss it, check subsidiaries and Personalized Catalog Views.
      </p>

      <Diagram
        name="suitecommerce-item-not-showing-fixes"
        alt="SuiteCommerce item not showing: what to check. Display in Web Site is off, or the item is inactive: fix the item record. No category, and uncategorized items are hidden: add a Commerce Category, or show uncategorized items. It is out of stock: check the Out of Stock Behavior. Only some customers miss it: check subsidiaries and Personalized Catalog Views. All settings look right: check the search index job, then rebuild it."
        caption="Work down the list. Based on Oracle's item availability and search index pages."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1098 }}
      />

      <H2>Why is the item not on the website?</H2>
      <p>
        SuiteCommerce does not read items straight from NetSuite when a shopper browses. It reads them from a search index, through the Item Search API. Oracle&apos;s page on <a href={ITEM_SEARCH_API} className={linkClass}>items available to the Item Search API</a> lists the conditions an item must meet to be returned. If it fails one, it is left out of search results, category pages and its own product page.
      </p>

      <H2>Check the item record</H2>
      <DataTable
        label="Item settings a SuiteCommerce item needs"
        headers={["Setting", "What it needs"]}
        rows={itemChecks}
      />
      <p>
        Oracle&apos;s <a href={TROUBLESHOOTING} className={linkClass}>item availability troubleshooting page</a> also lists the item types that can be shown on a website: assembly, download, gift certificate, inventory, kit, non-inventory and service items. Some item types need their feature turned on first.
      </p>

      <H2>Check the category</H2>
      <p>If the item is in a category that does not show, the item will not show there either. For a Commerce Category, Oracle&apos;s checks are:</p>
      <ul className="list-disc pl-6 space-y-2">
        <li>The website is selected for the Commerce Catalog, and the catalog is active.</li>
        <li>The category is included in that catalog, is active, and has Display in Web Site checked.</li>
        <li>Today is within the category&apos;s start and end dates.</li>
      </ul>
      <p>
        For a Site Builder category, the presentation tab and the category must both be active, set to display on the website, and include the customer on their Audience subtab.
      </p>

      <H2>Out-of-stock items</H2>
      <p>
        An out-of-stock item is hidden unless its Out of Stock Behavior still shows it. Oracle lists three options that keep it visible: do not allow back orders but show an out-of-stock message, allow back orders with a message, and allow back orders without a message. The Include Out Of Stock Items in Web Store preference on the Web Site Setup page also matters, and changing it triggers a full index rebuild. For selling items you do not have yet, see our guides to <Link href="/blogs/suitecommerce-preorders-backorders" className={linkClass}>preorders and backorders</Link> and <Link href="/blogs/suitecommerce-out-of-stock-overselling" className={linkClass}>out-of-stock overselling</Link>.
      </p>

      <H2>When only some customers cannot see it</H2>
      <p>If you can see the item but a customer cannot, the cause is usually a setting that depends on who is logged in:</p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Subsidiaries:</strong> with more than one subsidiary, the item must be available to the subsidiary the website and customer use.</li>
        <li><strong>Personalized Catalog Views:</strong> customer segments decide which item collections a shopper sees.</li>
        <li><strong>Site Builder audiences:</strong> the customer must be in the audience of the tab and category.</li>
      </ul>
      <p>
        Oracle&apos;s <a href={TROUBLESHOOTING} className={linkClass}>troubleshooting page</a> has a flowchart for each. Note that some of these settings are role-specific, so you may need an administrator.
      </p>

      <H2>Check the search index</H2>
      <p>
        Changes reach the website through the search index. Oracle lists the <a href={UPDATE_EVENTS} className={linkClass}>events that update the index</a>, including any change to an item record (also from a CSV import), item pricing and availability, and categories. Larger changes, such as facets, languages or the out-of-stock preference, <a href={REBUILD_EVENTS} className={linkClass}>trigger a full rebuild</a>.
      </p>
      <ol className="list-decimal pl-6 space-y-2">
        <li>
          Go to <strong>Commerce &gt; Websites &gt; Website List</strong> and click <strong>View</strong> in the Search Index Status column. Oracle&apos;s <a href={JOB_STATUS} className={linkClass}>job status page</a> explains each job name, such as Item Update and Index is live.
        </li>
        <li>If an update for your item is still running, wait for it to finish.</li>
        <li>
          If nothing is running and the item is still missing, <a href={REBUILD} className={linkClass}>rebuild the index manually</a>: click Edit next to the website and choose <strong>Actions &gt; Rebuild Search Index</strong>. Oracle says it can take up to 10 minutes to start, and you can request it only twice in 24 hours.
        </li>
      </ol>
      <p>
        Pages are also cached. If the index is up to date but the page still looks old, see Oracle&apos;s <a href={CACHE} className={linkClass}>cache invalidation page</a>, and check in a private browser window.
      </p>

      <H2>Settings are right, but the item is still missing</H2>
      <p>
        Then look at the site&apos;s code. A theme, an extension or a custom module can change the search request, add filters, or hide items on a page. A quick test: if the Item Search API returns the item but the page does not show it, the cause is in the front end, not the item record. Our guide to <Link href="/blogs/suitecommerce-extension-not-showing" className={linkClass}>extensions not showing</Link> covers activation and cache problems, and <Link href="/blogs/suitecommerce-customization" className={linkClass}>SuiteCommerce customization</Link> explains how custom code is added safely.
      </p>
      <p>
        If the item shows on your site but not in Google, that is a different problem. See <Link href="/blogs/suitecommerce-pages-not-indexed" className={linkClass}>SuiteCommerce pages not indexed</Link>.
      </p>
      <p>
        If the cause is in a theme, extension or custom module, a <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce developer</Link> can trace the search request and fix it.
      </p>
    </ArticleLayout>
  );
}
