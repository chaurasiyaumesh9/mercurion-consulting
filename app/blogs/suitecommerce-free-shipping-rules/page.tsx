import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("suitecommerce-free-shipping-rules");

export const metadata = getPostMetadata(post);

const DOCS = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";

const ruleOptions = [
  ["Orders over an amount", "Shipping item: Free if Total Order is Over"],
  [
    "Certain items in the cart",
    "Shipping item: Free Shipping Items, or a shipping promotion",
  ],
  [
    "Certain states or countries",
    "A separate shipping item with Shipping Restrictions",
  ],
  ["Certain customers", "Shipping promotion with the Audience set"],
  ["A coupon code or a date range", "Shipping promotion"],
  [
    "Several conditions that must all be true",
    "Often custom logic with Scriptable Cart",
  ],
];

const faqs = [
  {
    question:
      "How do I offer free shipping over a certain amount in SuiteCommerce?",
    answer:
      "Open the shipping item in NetSuite under Lists > Accounting > Shipping Items. Check the Free if Total Order is Over box, enter the amount and save.",
  },
  {
    question: "Can I offer free shipping to one customer group only?",
    answer:
      "Yes, with a shipping promotion. On the Audience subtab, choose Specific Customers and select the customer group or category.",
  },
  {
    question: "Can I exclude Alaska and Hawaii from free shipping?",
    answer:
      "Yes. Create a free shipping item that is available only to the states you choose, and keep a paid shipping item for the others. Test the checkout with an address in each area.",
  },
  {
    question: "Do I need Scriptable Cart for free shipping?",
    answer:
      "Usually not. Start with shipping items and promotions. Scriptable Cart is for rules that these settings cannot express, such as several conditions that must all be true.",
  },
];

export default function FreeShippingRulesPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Is your free shipping rule not working?"
      ctaText="We set up shipping rules in SuiteCommerce and fix checkouts that show the wrong shipping cost."
      ctaButton="Tell us your shipping rule"
      service={{
        href: "/services/suitecommerce-support",
        label: "SuiteCommerce support",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> NetSuite can handle most free shipping rules without code. Use the shipping item for order value, items and location. Use a shipping promotion for customer groups, coupon codes and dates. You usually need custom work only when several conditions must all be true at the same time.
      </p>

      <H2>Which setting fits your rule?</H2>
      <DataTable
        label="Free shipping rules and where to set them"
        headers={["Free shipping for", "Where to set it"]}
        rows={ruleOptions}
      />

      <H2>Free shipping over an order amount</H2>
      <p>
        This is a setting on the <a href={`${DOCS}/section_N1259213.html`} className={linkClass}>shipping item record</a>:
      </p>
      <ol>
        <li>Go to Lists &gt; Accounting &gt; Shipping Items and edit the method.</li>
        <li>Check the Free if Total Order is Over box and enter the amount.</li>
        <li>Make sure Display in Web Site is checked.</li>
        <li>Save, and test with a cart just below and just above the amount.</li>
      </ol>
      <p>
        Oracle notes that an order <a href={`${DOCS}/section_N1262298.html`} className={linkClass}>still qualifies if a promotion lowers the total below the minimum</a>. If your margin depends on the amount after discounts, include this case in your tests.
      </p>

      <H2>Free shipping by state or country</H2>
      <p>
        A shipping item can be limited to the countries and states you choose. So you can create two shipping items:
      </p>
      <ul>
        <li>A free method that is available only in the states where you want to offer it</li>
        <li>A paid method for every other address</li>
      </ul>
      <p>
        The same record lets you show a method only when the order total or weight is over or under a set value. This helps when heavy orders should never ship free.
      </p>

      <H2>Free shipping for certain items</H2>
      <p>
        On the Free Shipping Items subtab, list the products that qualify. By default, any one of them makes shipping free for the <strong>whole order</strong>, not just for that product. Check the All Items Must Be Purchased box if customers need to buy all of them.
      </p>
      <p>
        To make sure customers get this offer on a NetSuite website, Oracle says to set the site&apos;s default shipping method to the one with the promotion. If your offer does not appear, check that first.
      </p>

      <H2>Free shipping for certain customers</H2>
      <p>
        Use a <a href={`${DOCS}/section_1519050891.html`} className={linkClass}>shipping promotion</a>. It makes the shipping method you choose free, and it can apply automatically or with a coupon code. On the <a href={`${DOCS}/section_1519210085.html`} className={linkClass}>Audience subtab</a> you can choose a customer category, a customer group or a single customer.
      </p>
      <p>
        There is one detail that is easy to miss. If you select a category and a group together, a customer needs to match only <strong>one</strong> of them. In Oracle&apos;s example, a promotion for VIPs and for customers in Oklahoma City is open to both, not only to VIPs who live there. For &quot;VIP and in Oklahoma City&quot;, build one customer group from a saved search that contains both conditions.
      </p>
      <p>
        These promotions need SuiteCommerce, or the Kilimanjaro release of SuiteCommerce Advanced or later. Check the <a href={`${DOCS}/section_4713774850.html`} className={linkClass}>known limitations for web stores</a> before you plan a large campaign.
      </p>

      <H2>When you need Scriptable Cart</H2>
      <p>
        Some rules do not fit these settings. For example: free shipping for wholesale customers, only to the lower 48 states, only over $500, and never when the cart has an oversized item.
      </p>
      <p>
        Scriptable Cart lets SuiteScript read the cart and change the shipping cost. Oracle&apos;s own <a href={`${DOCS}/article_0151255693.html`} className={linkClass}>best practices page</a> uses free shipping as an example: the script listens for a change to the shipping cost and sets it to zero when the conditions are met.
      </p>
      <p>Four points to plan for:</p>
      <ul>
        <li><strong>Speed.</strong> Cart functions <a href={`${DOCS}/article_63082620519.html`} className={linkClass}>are called much more often</a> than you may expect. Avoid loading records each time.</li>
        <li><strong>Loops.</strong> Setting the shipping cost is also a field change, so it can start the same script again. Use a flag to stop this.</li>
        <li><strong>Where it runs.</strong> The same script can run when your staff enter an order. Check the context if the rule is only for the website.</li>
        <li><strong>Script version.</strong> Oracle says SuiteScript 2.1 client scripts are not currently supported in Scriptable Cart, while support for older versions <a href={`${DOCS}/article_7161922360.html`} className={linkClass}>is expected to be removed in 2028.2</a>. Ask NetSuite about this before you start a large build.</li>
      </ul>

      <H2>Keep the rules easy to change</H2>
      <p>
        Marketing will want to change the amount, the states or the items. If you build custom logic, keep these values in a NetSuite record and not in the code. Then your team can update an offer without a developer.
      </p>

      <H2>How we approached it</H2>
      <p>
        One store needed free shipping to apply accurately for different customers, locations, order values and products. We configured shipping rules based on the customer address, the cart subtotal and specific cart items, using SuiteCommerce Advanced and Scriptable Cart.
      </p>

      <p>
        If you want a developer to build shipping rules like these, our <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce developer</Link> page explains how we work.
      </p>

      <H2>What to test before launch</H2>
      <ol>
        <li>A cart just below, exactly at and just above the amount</li>
        <li>A coupon that lowers the total below the amount</li>
        <li>Changing the address from a free state to a paid one</li>
        <li>Removing the item that made the order qualify</li>
        <li>Guest checkout and a logged-in customer</li>
        <li>A customer who is in the group, and one who is not</li>
        <li>Two offers that could apply together</li>
        <li>The shipping cost saved on the NetSuite sales order</li>
      </ol>
      <p>
        If you show carrier prices at checkout, also read <Link href="/blogs/shiphawk-live-rates-suitecommerce-checkout" className={linkClass}>how to show live ShipHawk rates in SuiteCommerce</Link>. Your free shipping rule and your live rates must not overwrite each other.
      </p>
    </ArticleLayout>
  );
}
