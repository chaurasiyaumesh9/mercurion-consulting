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

const post = getBlogPost("netsuite-item-group-wrong-prices");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const CELIGO_THREAD =
  "https://connective.celigo.com/t/known-issue-netsuite-item-groups-importing-with-incorrect-line-prices-and-totals-shopify-netsuite-and-other-netsuite-integration-apps/6528";
const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[15px] leading-relaxed";

const signsTable = [
  ["Member line prices", "NetSuite list or base price, not the Shopify selling price"],
  ["Order total", "Does not match the Shopify order"],
  ["eTail Order Line ID on member lines", "Present on every line, without the _memberItem_N or _masterItem_N ending"],
  ["eTail Order Line ID on the group line", "Blank"],
];

const faqs = [
  {
    question: "Why does my Shopify order total not match NetSuite?",
    answer:
      "There are several possible reasons, such as tax, discounts or shipping. If only orders with item groups are wrong, and the member lines show NetSuite base prices, the cause is likely the item group problem described here.",
  },
  {
    question: "What does Store With Item Groups do in NetSuite?",
    answer:
      "It is a setting on a custom transaction line field. When it is checked, NetSuite keeps the field's value on the item group line. When it is cleared, NetSuite clears the value from the group line. In both cases, NetSuite copies the value to member lines where that field is empty.",
  },
  {
    question: "Has the Celigo item group issue been fixed?",
    answer:
      "Celigo's post of October 24, 2026 said NetSuite was working on it. When we checked on December 21, 2026, we found no public notice of a fix. Ask Celigo support for the current status before you import or correct orders.",
  },
  {
    question: "Does this affect kits as well as item groups?",
    answer:
      "Celigo's notice is about item groups only. A kit is one line on the sales order, while an item group adds a line for each member. If kit orders are wrong, look for a different cause.",
  },
];

export default function NetsuiteItemGroupWrongPricesPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Item group orders with the wrong total?"
      ctaText="We check the flow, the item group fields and the scripts behind them, find the orders that are wrong, and fix the custom logic that caused it."
      ctaButton="Tell us what you see"
      service={{
        href: "/services/shopify-netsuite-integration",
        label: "Shopify NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> If Shopify orders with item groups arrive in NetSuite at list or base prices, the likely cause is a change in how NetSuite handles custom line fields on item groups. Celigo says it came with the October 2026 update. The value its app needs is cleared from the group line, so the Shopify price is never spread across the members. Do not fulfill or bill those orders until you have checked them.
      </p>

      <H2>What the problem looks like</H2>
      <p>
        Celigo described these signs in a <a href={CELIGO_THREAD} className={linkClass}>known issue notice</a> on October 24, 2026:
      </p>
      <DataTable
        label="Signs of the item group price problem on a NetSuite sales order"
        headers={["Where to look", "What you see"]}
        rows={signsTable}
      />
      <p>
        The order imports without stopping, so you may not see an error in Celigo. Often the first sign is a total that does not match.
      </p>

      <H2>Why item group prices go wrong</H2>
      <p>
        An item group is one product to the shopper but several lines in NetSuite: a group line, its member items, and an end line. Shopify sends one price for the whole product. Something has to divide that price between the members.
      </p>
      <p>
        In Celigo&apos;s Shopify app, that happens after the order is created. The app reads a custom field on the group line and uses it to spread the price. If the field is empty, that step does not run, and the members keep their NetSuite prices.
      </p>
      <Diagram
        name="netsuite-item-group-wrong-price-diagram"
        alt="Diagram of a $90 Shopify bundle in NetSuite. Expected: the group line keeps the value and the members come to $90. With the problem: the group line value is cleared, the members keep their NetSuite prices and the total is $110."
        caption="Example with made-up prices: the same bundle before and after the change, with the price split in proportion to the NetSuite prices."
        desktop={{ width: 800, height: 543 }}
        mobile={{ width: 360, height: 967 }}
      />
      <p>
        Oracle&apos;s help page on <a href={`${ORACLE}/section_N2828307.html`} className={linkClass}>custom transaction line fields</a> now describes two rules:
      </p>
      <ul>
        <li><strong>Copying:</strong> NetSuite copies the value from the group line to a member line only if that field on the member line is empty.</li>
        <li><strong>Keeping:</strong> The <strong>Store With Item Groups</strong> setting decides whether the value also stays on the group line. If the setting is cleared, NetSuite clears the value from the group line.</li>
      </ul>
      <p>
        Celigo says the value used to stay on the group line, and that the change was not announced in advance. NetSuite Support logged it as a defect, according to Celigo. But because Oracle&apos;s help describes the same behavior, we would not build custom work that depends on it being reversed.
      </p>

      <H2>Who is affected</H2>
      <ul>
        <li><strong>Celigo Shopify to NetSuite app:</strong> customers whose setting <strong>Manage NetSuite item group using</strong> is Member component or Master component. You find it under Settings, then General.</li>
        <li><strong>Custom Celigo flows:</strong> flows that write a custom line field to the group line and read it back later.</li>
        <li><strong>Your own SuiteScript:</strong> by the same logic, any script that expects a custom field value to stay on the group line can fail in the same way, even without Celigo.</li>
      </ul>

      <H2>How to check your account</H2>
      <ol>
        <li>Open a recent Shopify order in NetSuite that contains an item group. Compare each member price and the total with Shopify.</li>
        <li>Check the group line. Is the eTail Order Line ID blank there, but filled on the members?</li>
        <li>Compare with an order from before October 2026 that has the same item group. If the old one is right and the new one is wrong, this is a strong sign.</li>
        <li>For your own fields, go to <strong>Customization &gt; Lists, Records, &amp; Fields &gt; Transaction Column Fields</strong>, open the field, and see whether <strong>Store With Item Groups</strong> is checked.</li>
        <li>Build a saved search of sales orders with item groups created since the start of October 2026, so you know how many need a check.</li>
      </ol>

      <H2>What to do with affected orders</H2>
      <p>
        If you use Celigo&apos;s app, its notice gives this advice:
      </p>
      <ul>
        <li>Where you can, hold back orders with item groups until the problem is solved.</li>
        <li>Do not fulfill, bill or process the affected orders. Later transactions block the delete that is needed afterwards.</li>
        <li>Once there is a fix, delete the affected orders and import them again.</li>
      </ul>
      <p>
        The notice said there was no immediate workaround for the app. It also said Celigo was preparing a script to delete large numbers of orders. Ask Celigo support where both stand today. If customers are waiting and you cannot hold the orders, agree with your finance team how to correct prices by hand, and keep a list of every order you change.
      </p>

      <H2>How to fix a custom flow or script</H2>
      <p>
        Here you control the logic, so you do not need to wait. There are two ways:
      </p>
      <ul>
        <li><strong>Keep the value on the group line.</strong> Check Store With Item Groups on your own custom field. Members with an empty field still receive a copy, so make sure nothing counts the value twice.</li>
        <li><strong>Stop depending on the group line.</strong> Change the script to look at the members when the group line is empty.</li>
      </ul>
      <p>
        This SuiteScript 2.1 example shows the second way. It reads the group line first, then the members of that group:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="SuiteScript example that reads a custom field from an item group">
        <code>{`const readGroupValue = (rec, groupLine, fieldId) => {
  const get = (field, line) =>
    rec.getSublistValue({ sublistId: 'item', fieldId: field, line });

  const groupValue = get(fieldId, groupLine);
  if (groupValue) return groupValue;

  const count = rec.getLineCount({ sublistId: 'item' });
  for (let line = groupLine + 1; line < count; line++) {
    if (get('itemtype', line) === 'EndGroup') break;
    const value = get(fieldId, line);
    if (value) return value;
  }
  return null;
};`}</code>
      </pre>
      <p>
        It returns the first value it finds, so it suits a field where every member gets the same copy. If your members carry their own values, you need a stricter rule. Treat it as a starting point and test it in a sandbox with your own field.
      </p>
      <p>
        Do not change the fields that Celigo&apos;s app installs without asking Celigo first. Its notice does not list that as a fix.
      </p>

      <H2>What to test before you go live</H2>
      <ul>
        <li>One item group, quantity one, sold at full price.</li>
        <li>The same group with a quantity of two or more.</li>
        <li>A discounted order, and an order with tax.</li>
        <li>Two different item groups in one order, plus a normal item.</li>
        <li>A price that does not divide evenly, to see where the last cent goes.</li>
        <li>An order that is edited and saved again after import.</li>
      </ul>
      <p>
        For each one, compare the total in NetSuite with the total in Shopify, not only the lines.
      </p>

      <H2>How to catch it earlier next time</H2>
      <p>
        An order with a wrong price can import as a success, so error alerts will not catch it. Send the Shopify order total to a custom field on the sales order, then use a saved search to list orders where that total and the NetSuite total differ. Check it every day, and after every NetSuite update.
      </p>

      <H2>When you need a developer</H2>
      <ul>
        <li>A script or custom flow reads fields from the item group line.</li>
        <li>Affected orders are already fulfilled or billed.</li>
        <li>You need your own rule for dividing the price between members.</li>
        <li>Totals are still wrong, and item groups are not the reason.</li>
      </ul>

      <H2>Related reading</H2>
      <p>
        For errors that stop an order from importing, see <Link href="/blogs/celigo-netsuite-errors" className={linkClass}>Common Celigo NetSuite Errors and How to Fix Them</Link>. For custom scripts, see our <Link href="/services/suitescript-development" className={linkClass}>SuiteScript development service</Link>.
      </p>
    </ArticleLayout>
  );
}
