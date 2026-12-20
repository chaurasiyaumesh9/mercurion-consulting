import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("suitecommerce-gift-with-purchase");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const FREE_GIFT = `${ORACLE}/section_1516725509.html`;
const CREATE = `${ORACLE}/section_1519050842.html`;
const SETUP = `${ORACLE}/section_4704225549.html`;
const WEB_STORES = `${ORACLE}/section_4704180728.html`;
const LIMITS = `${ORACLE}/section_4713774850.html`;
const AUTO_LIMITS = `${ORACLE}/section_1519726718.html`;
const ITEMS = `${ORACLE}/section_1519727229.html`;

const typesTable = [
  ["A gift with every order", "Buy Anything"],
  ["A gift above an order value", "Spend a minimum order amount"],
  ["A gift when the cart has certain items", "Buy specific items"],
  ["A gift for one group of customers", "Customer eligibility on the promotion"],
  ["A gift for a limited time", "Start and end dates"],
];

const limitsTable = [
  ["Item type in the web store", "Inventory items only. Other types fail with an error in the cart"],
  ["Matrix items", "Not the parent item. Choose one child, such as one size"],
  ["Items with options", "Cannot be the free gift"],
  ["Gifts per promotion", "One gift item"],
  ["Multi Ship To", "Free gift promotions do not work with it"],
  ["Best Offer", "Does not apply to free gift promotions"],
  ["Request a Quote in My Account", "Free gifts are not supported there"],
  ["Auto-apply promotions", "Up to 30 active per date range and location"],
];

const faqs = [
  {
    question: "Can SuiteCommerce add a free gift to the cart automatically?",
    answer:
      "Yes. A Free Gift Promotion in NetSuite adds the gift item to the cart when the order meets the promotion's conditions. The SuitePromotions and Auto-apply Promotions features must be enabled, and the website must be set to auto-apply promotions.",
  },
  {
    question: "Do shoppers need to enter a coupon code for the free gift?",
    answer:
      "No. NetSuite asks for a coupon code when you create a free gift promotion, but Oracle says shoppers do not need to enter it. The promotion is applied automatically during checkout.",
  },
  {
    question: "Why did the free gift not get added to the order?",
    answer:
      "The most common causes are a gift item that is not an inventory item, a parent matrix item or an item with options as the gift, the Multi Ship To feature, or a promotion that is not set to be applied automatically.",
  },
  {
    question: "Can shoppers choose between several free gifts?",
    answer:
      "Not with one standard promotion, which gives one gift item. Letting shoppers pick a gift, or giving bigger gifts at higher order values, needs more promotions or custom work.",
  },
];

export default function SuiteCommerceGiftWithPurchasePost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Planning a gift-with-purchase offer?"
      ctaText="We set up free gift promotions in SuiteCommerce, fix them when the gift does not appear, and build custom gift logic when the standard promotion is not enough."
      ctaButton="Discuss your store"
      service={{
        href: "/services/suitecommerce-development",
        label: "SuiteCommerce development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> SuiteCommerce supports gift with purchase through NetSuite&apos;s Free Gift Promotion. Turn on SuitePromotions and auto-apply promotions, create the promotion with its Buy conditions and gift item, and NetSuite adds the gift to the cart when an order qualifies. The gift must be an inventory item, and some features, such as Multi Ship To, do not support it.
      </p>

      <H2>What a free gift promotion does</H2>
      <p>
        A <a href={FREE_GIFT} className={linkClass}>free gift promotion</a> does not take money off the order. It adds an extra item at a 100% discount. If the shopper already has the same item in the cart, NetSuite adds another one as the gift. Typical offers:
      </p>
      <DataTable
        label="Common gift-with-purchase offers and the NetSuite setting behind each"
        headers={["Offer", "How you set it up"]}
        rows={typesTable}
      />

      <H2>Before you start: turn on the features</H2>
      <p>
        Free gifts work in SuiteCommerce, and in SuiteCommerce Advanced from the Aconcagua release. Oracle lists these <a href={SETUP} className={linkClass}>setup steps</a>:
      </p>
      <ol>
        <li>Go to <strong>Setup &gt; Company &gt; Enable Features</strong>. On the Transactions tab, check <strong>Promotion Codes</strong>, <strong>SuitePromotions</strong> and <strong>Auto-apply Promotions</strong>.</li>
        <li>Go to <strong>Commerce &gt; Websites &gt; Configuration</strong>, select the website and domain, and on the Shopping Catalog tab check <strong>Allow Adding More Than One Promocode</strong>.</li>
        <li>Go to <strong>Commerce &gt; Websites &gt; Web Site List</strong>, edit the website, and on the Shopping tab check <strong>Auto-Apply Promotions</strong>.</li>
      </ol>
      <p>
        Oracle notes that both website settings must be on to use SuitePromotions in a web store.
      </p>

      <H2>How to create the free gift promotion</H2>
      <p>
        From Oracle&apos;s steps for <a href={CREATE} className={linkClass}>creating free gift promotions</a>:
      </p>
      <ol>
        <li>Go to <strong>Commerce &gt; Marketing &gt; Upsell &gt; Promotions &gt; New</strong>.</li>
        <li>Select <strong>Free Gift Promotion</strong>.</li>
        <li>Enter a name, description, start date and end date.</li>
        <li>Check <strong>This promotion can be automatically applied</strong>.</li>
        <li>Set the Buy conditions: anything, a minimum order amount, or specific items.</li>
        <li>Set the gift item in the Get conditions.</li>
        <li>Enter a coupon code and any usage limits, then save.</li>
      </ol>
      <p>
        NetSuite requires the coupon code, but <a href={WEB_STORES} className={linkClass}>shoppers do not need to enter it</a>. The gift is applied automatically during checkout. Shoppers can remove the gift on the cart page, but they cannot change its quantity or swap it for another item.
      </p>

      <H2>Rules that break gift-with-purchase offers</H2>
      <p>
        Most problems come from one of these <a href={LIMITS} className={linkClass}>known limitations</a> and <a href={ITEMS} className={linkClass}>item rules</a>. Check them before you plan the offer, not after it goes live.
      </p>
      <DataTable
        label="Free gift promotion limits in SuiteCommerce"
        headers={["Area", "What NetSuite allows"]}
        rows={limitsTable}
      />
      <p>
        If the gift is not an inventory item, the shopper sees &quot;Sorry, something went wrong. We couldn&apos;t add your gift to the order.&quot; The same promotion can still work for orders entered in NetSuite, because Oracle allows any item type there. The <a href={AUTO_LIMITS} className={linkClass}>30 auto-apply limit</a> counts promotions with no date range or no location against every date and location, so old open-ended promotions can block new ones.
      </p>

      <H2>Test it before it goes live</H2>
      <p>
        Test in a sandbox first. Check at least these cases:
      </p>
      <ul>
        <li>A cart just below the minimum amount, then just above it.</li>
        <li>A cart that goes above the minimum, then drops below it when an item is removed.</li>
        <li>A logged-in customer outside the eligible group, if the offer is for one group.</li>
        <li>The gift item already in the cart as a paid item.</li>
        <li>The order in NetSuite after checkout, to confirm the gift line and its 100% discount.</li>
      </ul>
      <p>
        NetSuite has no default terms for promotions. Oracle suggests a page in Site Management Tools for the free gift terms and returns policy, linked from the site footer.
      </p>

      <H2>When the standard promotion is not enough</H2>
      <ul>
        <li>Shoppers should choose one gift from several.</li>
        <li>The gift should change at higher order values, such as a bigger gift above a second amount.</li>
        <li>The gift is a matrix item or has options, such as a size the shopper picks.</li>
        <li>The store uses Multi Ship To.</li>
        <li>You want a cart message, such as how much more to spend to get the gift.</li>
      </ul>
      <p>
        These need custom work in SuiteCommerce, SuiteScript, or both. Related offers often go together, such as free shipping above an order value. Our guide to <Link href="/blogs/suitecommerce-free-shipping-rules" className={linkClass}>SuiteCommerce free shipping rules</Link> covers that side.
      </p>

      <H2>How we approached it</H2>
      <p>
        One store wanted to automate promotional free-item eligibility for customers who meet order thresholds. We built gift-with-purchase logic that adds a promotional item when qualifying cart conditions are met, using SuiteScript and SuiteCommerce Advanced. See <Link href="/case-studies#gift-with-purchase" className={linkClass}>the gift-with-purchase case study</Link>.
      </p>
    </ArticleLayout>
  );
}
