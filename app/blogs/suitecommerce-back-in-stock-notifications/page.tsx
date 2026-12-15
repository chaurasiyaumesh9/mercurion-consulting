import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("suitecommerce-back-in-stock-notifications");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const SN = `${ORACLE}/chapter_1550851854.html`;

const behaviorTable = [
  ["Default", "No"],
  ["Disallow back orders but display out-of-stock message", "Yes"],
  ["Allow back orders but display out-of-stock message", "Yes"],
  ["Remove item when out-of-stock", "No. The item is removed from the store"],
  ["Allow back orders with no out-of-stock message", "No"],
];

const searchTable = [
  ["Stock Notifications Customers Waitlist", "Which customers are waiting for an item"],
  ["Stock Notifications TOP 10 Requested items", "Which products are requested most"],
  ["Stock Notifications Sent Mails", "Which notification emails have been sent"],
  ["Stock Subscriptions Newsletter", "Who also signed up for your newsletter"],
];

const faqs = [
  {
    question: "Does SuiteCommerce have back-in-stock notifications?",
    answer:
      "Yes. Oracle's Stock Notifications extension lets shoppers sign up on the product page for an email when an out-of-stock item is available again. It needs SuiteCommerce or SuiteCommerce Advanced Aconcagua or later, and it must be provisioned and activated for your domain.",
  },
  {
    question: "Why is the notify me option not showing on the product page?",
    answer:
      "Check the item's Out of Stock Behavior. Oracle says the option appears only with the two settings that display an out-of-stock message. With Default, Remove item when out-of-stock, or Allow back orders with no message, it does not appear.",
  },
  {
    question: "Can shoppers subscribe to one size or color?",
    answer:
      "Yes, if you turn on Subscribe to Matrix Options in the extension settings. Shoppers can then sign up for each matrix item variation.",
  },
  {
    question: "Can we see which products shoppers are waiting for?",
    answer:
      "Yes. The extension creates saved searches, including a waitlist by customer and the top 10 requested items. These help with buying and marketing decisions.",
  },
];

export default function SuiteCommerceBackInStockPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Want shoppers to come back when stock does?"
      ctaText="We set up back-in-stock emails in SuiteCommerce, fix them when they do not appear, and build custom versions when the standard extension is not enough."
      ctaButton="Discuss your store"
      service={{
        href: "/services/suitecommerce-development",
        label: "SuiteCommerce development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> SuiteCommerce has a Stock Notifications extension. Shoppers sign up on the product page, and NetSuite emails them when the item is back. To make it work, set each item&apos;s Out of Stock Behavior to one that shows an out-of-stock message, create the email template, and select it in the website configuration.
      </p>

      <H2>Why back-in-stock emails matter</H2>
      <p>
        When an item sells out, most shoppers leave and do not come back. A &quot;notify me&quot; option keeps them. You also learn which products people are waiting for, which helps you decide what to reorder first.
      </p>

      <H2>What the Stock Notifications extension does</H2>
      <p>
        Oracle&apos;s <a href={SN} className={linkClass}>Stock Notifications extension</a> adds a sign-up option to the product details page. Shoppers enter an email address, and they get an email when the item is available again. Logged-in customers also get a Stock Notifications tab in My Account, where they can see their subscriptions, check the status and cancel them.
      </p>
      <p>
        It needs SuiteCommerce, or SuiteCommerce Advanced Aconcagua or later. Like all Commerce extensions, it must be provisioned, installed and activated for your domain.
      </p>

      <H2>Step 1: set the out-of-stock behavior</H2>
      <p>
        This is the step most stores miss. The sign-up option only appears for some settings of the item&apos;s <strong>Out of Stock Behavior</strong> field, on the Web Store tab of the item record. Oracle gives this table:
      </p>
      <DataTable
        label="When the Stock Notifications option appears on the product page"
        headers={["Out of Stock Behavior", "Sign-up shown?"]}
        rows={behaviorTable}
      />
      <p>
        You can choose the setting per item, so stock notifications do not have to work the same way across the whole store. For more on these settings and how they affect overselling, see our guide to <Link href="/blogs/suitecommerce-out-of-stock-overselling" className={linkClass}>SuiteCommerce out-of-stock settings</Link>.
      </p>

      <H2>Step 2: create the email template</H2>
      <p>
        The extension does not work until you create its email template. In short, from Oracle&apos;s steps:
      </p>
      <ol>
        <li>In the File Cabinet, open the Stock Notifications bundle folder and download <code className="[overflow-wrap:anywhere]">stock_notifications_email.template.ftl</code> from Email Templates.</li>
        <li>Go to <strong>Documents &gt; Templates &gt; Email Templates &gt; New</strong>.</li>
        <li>Give it a name, and set Record Type to <strong>Custom Record</strong>.</li>
        <li>Enter a subject, set Create Template From to <strong>File</strong>, and select the file you downloaded.</li>
        <li>Save.</li>
      </ol>
      <p>
        The template uses FreeMarker, so a developer can change the design and content to match your other store emails.
      </p>

      <H2>Step 3: configure the extension</H2>
      <p>
        Go to <strong>Commerce &gt; Websites &gt; Configuration</strong>, select the website and domain, then open the <strong>Stock Notifications</strong> subtab on the Extensions tab. The settings that matter most:
      </p>
      <ul>
        <li><strong>Email Template</strong> is required. Select the template from step 2.</li>
        <li><strong>Email Employee Sender</strong> decides which employee the email comes from.</li>
        <li><strong>Subscribe to Matrix Options</strong> lets shoppers sign up for one size or color, not the whole item.</li>
        <li>Name fields can be optional or required, and there is a newsletter opt-in label.</li>
      </ul>
      <p>
        The settings include a default first and last name for the Lead record, used when a shopper leaves them blank. So expect sign-ups from new shoppers to appear in NetSuite as leads.
      </p>

      <H2>Step 4: use the saved searches</H2>
      <p>
        The extension creates these saved searches when it is installed. Find them under Reports &gt; Saved Searches &gt; All Saved Searches.
      </p>
      <DataTable
        label="Saved searches created by the Stock Notifications extension"
        headers={["Saved search", "What it shows"]}
        rows={searchTable}
      />
      <p>
        The top 10 list is worth a look every week. It is real demand from your own shoppers, not a guess.
      </p>

      <H2>Common problems</H2>
      <ul>
        <li><strong>The sign-up option does not appear.</strong> Check the item&apos;s Out of Stock Behavior first, then check that the extension is activated for that domain.</li>
        <li><strong>Shoppers sign up but get no email.</strong> Check that an email template is selected in the configuration, and check the sender.</li>
        <li><strong>Subscribers get an email before stock arrives.</strong> Oracle notes that switching an item to Allow back orders with no out-of-stock message, after notifications were showing, emails subscribers that the item is ready to order. Change this setting only when you mean it.</li>
      </ul>

      <H2>How we approached it</H2>
      <p>
        One store wanted to capture demand and re-engage customers when unavailable products returned to inventory. We added back-in-stock email subscription functionality for out-of-stock products in SuiteCommerce Advanced.
      </p>

      <H2>When you need a developer</H2>
      <ul>
        <li>Your store runs an older SuiteCommerce Advanced release that cannot use extensions.</li>
        <li>The email must match your brand, or include more than the standard template shows.</li>
        <li>The sign-up needs to fit a custom product page or theme.</li>
        <li>You want the waitlist in another system, such as your email marketing tool.</li>
      </ul>
    </ArticleLayout>
  );
}
