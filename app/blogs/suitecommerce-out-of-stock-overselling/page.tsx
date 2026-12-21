import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("suitecommerce-out-of-stock-overselling");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";

const behaviorTable = [
  ["Default", "Uses Include Out of Stock Items in Website on the Website Setup record"],
  ["Disallow back orders but display out-of-stock message", "Item stays on the site with a message. Shoppers should not be able to order more than you have"],
  ["Allow back orders but display out-of-stock message", "Shoppers can order it, and they see that it is out of stock"],
  ["Allow back orders with no out-of-stock message", "Shoppers can order it, with no warning"],
  ["Remove items when out of stock", "Item is hidden from the site until stock returns"],
];

const layerTable = [
  ["Product page", "Show the real stock status, and stop the Add to Cart button when nothing can be sold"],
  ["Cart", "Check quantities when an item is added or changed, not only at the end"],
  ["Checkout", "Check again before the order is placed, because stock can change while the shopper browses"],
  ["Other ways into the cart", "Quick order, reorder and saved lists should follow the same rules"],
];

const faqs = [
  {
    question: "Where do I set out-of-stock behavior in SuiteCommerce?",
    answer:
      "For one item, edit the item and open Web Store > Stock and Pricing Behavior. For the whole site, edit the website under Commerce > Websites > Website List and use Include Out of Stock Items on the Shopping subtab.",
  },
  {
    question: "Why can shoppers add more than we have in stock?",
    answer:
      "SuiteCommerce shows its out-of-stock error on the checkout review page. Before that point, a shopper can add a larger quantity to the cart. Oracle also notes that some order methods can add out-of-stock items to the cart, and the order then fails when it is placed.",
  },
  {
    question: "Can we show how many items are left?",
    answer:
      "Yes. In the website configuration, the Quantity Stock Message subtab under Checkout can show the quantity available in the out-of-stock error. The Inventory Display extension can also show stock status and quantity on the product page.",
  },
  {
    question: "Do we need a developer to stop overselling?",
    answer:
      "Not for the basic settings. You usually need one when you want stock checks earlier in the cart, different rules per location or customer type, or the same rules on a separate wholesale site.",
  },
];

export default function SuiteCommerceOverSellingPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Is your store still selling stock you do not have?"
      ctaText="We check your out-of-stock settings, find the gaps between product page, cart and checkout, and add the checks your store needs."
      ctaButton="Discuss your store"
      service={{
        href: "/services/suitecommerce-development",
        label: "SuiteCommerce development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> Set each item&apos;s Out of Stock Behavior in NetSuite, and make sure only the right locations feed your web store. Then remember that SuiteCommerce shows its own out-of-stock error on the checkout review page, which is late. To stop overselling properly, check stock on the product page, in the cart and again at checkout.
      </p>

      <H2>What overselling looks like</H2>
      <p>
        A shopper orders 10 units when you have 4. Or an item that sold out this morning is still taking orders. Each one ends with a cancelled order, a refund or an awkward email. The causes are usually settings, timing, or a way into the cart that skips the checks.
      </p>

      <H2>Step 1: check which locations feed the web store</H2>
      <p>
        Oracle lists the fields that decide stock on your site in <a href={`${ORACLE}/section_4456262230.html`} className={linkClass}>order of precedence</a>. The first is <strong>Make Inventory Available in Web Store</strong> on each location. If a location is not set to show in the web store, its stock is not counted, whatever other settings say.
      </p>
      <p>
        So if a store or a returns location holds stock that should not be sold online, leave it out. If your site shows less stock than you have, a location may be missing.
      </p>
      <p>
        Next in line, drop ship and special order items can be treated as always in stock if <strong>Drop Ship/Special Order Items are Always in Stock</strong> is checked. That is useful, but make sure your suppliers can really deliver.
      </p>

      <H2>Step 2: set the out-of-stock behavior</H2>
      <p>
        Each item has an <strong>Out of Stock Behavior</strong> field under Web Store &gt; Stock and Pricing Behavior. It overrides the website setting. Oracle lists these options:
      </p>
      <DataTable
        label="SuiteCommerce out-of-stock behavior options"
        headers={["Option", "What the shopper gets"]}
        rows={behaviorTable}
      />
      <p>
        If you never want to sell what you do not have, use <strong>Disallow back orders</strong> or <strong>Remove items when out of stock</strong>. If some items can be ordered ahead, see our guide to <Link href="/blogs/suitecommerce-preorders-backorders" className={linkClass}>preorders and backorders in SuiteCommerce</Link>.
      </p>
      <p>
        Oracle notes that this field controls the product list and product pages. Checkout has its own message, covered next.
      </p>

      <H2>Step 3: know where SuiteCommerce checks stock</H2>
      <p>
        Oracle says the out-of-stock error appears on the <a href={`${ORACLE}/article_0304044915.html`} className={linkClass}>review page of checkout</a> when a shopper orders more of an item than you have. The shopper can then go back and lower the quantity. If there is no stock at all, the item cannot be added to the cart.
      </p>
      <p>
        That means a shopper can put 10 units in the cart when 4 are left, and only find out at the last step. You can make the message more useful: the <a href={`${ORACLE}/section_0314024910.html`} className={linkClass}>Quantity Stock Message</a> setting under Checkout shows how many are available. Oracle says it works with SuiteCommerce and with SuiteCommerce Advanced from the 2023.2.4 release.
      </p>
      <p>
        There is one more gap to know about. Oracle&apos;s <a href={`${ORACLE}/section_N2506263.html`} className={linkClass}>order methods documentation</a> warns that, with back orders disallowed, out-of-stock items might still be added to the cart through the addItem and addItems methods. The order then fails when the shopper tries to place it. Custom features that add items, such as quick order or reorder buttons, should check stock themselves.
      </p>

      <H2>Step 4: show stock on the product page</H2>
      <p>
        Oracle&apos;s <a href={`${ORACLE}/chapter_1550863167.html`} className={linkClass}>Inventory Display extension</a> shows stock status and available quantity on the product page. You can set different messages for regular, special order and drop ship items, and a message for low stock. For matrix items it shows stock for each option. If you activate it and see no change, check <Link href="/blogs/suitecommerce-extension-not-showing" className={linkClass}>why a SuiteCommerce extension is not showing</Link>.
      </p>
      <p>
        Showing &quot;Only 3 left&quot; before the shopper adds 10 to the cart prevents most of the surprise at checkout.
      </p>

      <H2>Step 5: check stock in the cart</H2>
      <p>
        For stricter rules, SuiteCommerce supports Scriptable Cart. Oracle&apos;s <a href={`${ORACLE}/section_0517085825.html`} className={linkClass}>validateLine function</a> runs before a cart line changes, when a shopper adds an item, changes a quantity or removes an item. It returns true to allow the change or false to block it. Oracle gives the example of stopping a shopper from raising a quantity over a set amount.
      </p>
      <p>
        That is the place for rules the standard settings cannot express, such as a maximum per order, stock from one location only, or different limits for wholesale customers.
      </p>

      <H2>Check stock at every step</H2>
      <DataTable
        label="Where to check stock in SuiteCommerce"
        headers={["Step", "What to check"]}
        rows={layerTable}
      />
      <p>
        No single check is enough. Stock can change between the product page and the payment, and two shoppers can buy the last unit at the same time. Checking at each step keeps most problems early, where they are easy to explain.
      </p>

      <H2>How we approached it</H2>
      <p>
        A specialty retail business with a companion wholesale site needed to prevent overselling. We implemented SuiteCommerce Advanced inventory rules that validate inventory consistently across the product page, cart and checkout, using SuiteScript and Scriptable Cart.
      </p>

      <H2>When you need a developer</H2>
      <ul>
        <li>Shoppers find out about stock problems only at the last step of checkout.</li>
        <li>You run more than one site, such as retail and wholesale, with different stock rules.</li>
        <li>Custom features like quick order or reorder skip the normal checks.</li>
        <li>Stock should come from some locations only, or differ by customer type.</li>
      </ul>
    </ArticleLayout>
  );
}
