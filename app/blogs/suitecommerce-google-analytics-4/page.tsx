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

const post = getBlogPost("suitecommerce-google-analytics-4");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const GA4_GUIDE = `${ORACLE}/article_6112926539.html`;
const GTM = `${ORACLE}/section_4546835898.html`;
const GTM_SETUP = `${ORACLE}/section_1525975256.html`;
const TRACKED = `${ORACLE}/section_1531508071.html`;
const DATALAYER_BUG = `${ORACLE}/article_1151545068.html`;
const MATRIX_GTM = `${ORACLE}/section_1505762996.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const versionTable = [
  ["SuiteCommerce, SCA 2022.2 and later", "GA4 support is standard"],
  ["SCA 2019.2 to 2022.1", "Follow Oracle's Enable GA4 guide for 2019.2 to 2022.1"],
  ["SCA Vinson to 2019.1", "Follow Oracle's Enable GA4 guide for Vinson to 2019.1"],
  ["SCA Denali and Mont Blanc", "Follow Oracle's Enable GA4 guide for Denali to Mont Blanc"],
];

const problemTable = [
  ["Purchases or add to cart counted twice", "GA4 added directly and through GTM", "Use one. Oracle says GA4 plus GA4 in GTM causes duplicate tracking"],
  ["Add to cart, product views or transactions wrong in GA4", "SCA 2018.2 to 2022.2 with the GTM Commerce Extension", "Match your data layer to the SCA 2023.1 structure"],
  ["No add_shipping_info or add_payment_info events", "Releases before SCA 2023.1.2", "These events are tracked from 2023.1.2. Upgrade or add them yourself"],
  ["Some matrix options missing on product pages with GTM on", "SCA sites using GTM", "Oracle patch: extend trackProductView() in GoogleTagManager.js"],
  ["GTM feature not available", "SCA before Mont Blanc", "Mont Blanc or later is required"],
];

const dataLayerSample = `// Shape Oracle shows for the add to wishlist event (SCA 2023.1 and later)
{
  event: 'addToWishlist',
  data: {
    action: 'Add To Wishlist',
    currencyCode: String,
    sku: String,
    id: String,
    name: String,
    price: Number,
    category: 'Shopping - User Interaction',
    item_category: String
  },
  ecommerce: {
    items: [ /* the same fields per item */ ]
  }
}`;

const faqs = [
  {
    question: "Does SuiteCommerce support Google Analytics 4?",
    answer:
      "Yes. Oracle says GA4 support is standard in SuiteCommerce, SuiteCommerce MyAccount and SuiteCommerce Advanced 2022.2 and later. Older SCA releases have their own GA4 guides.",
  },
  {
    question: "Should I use GA4 directly or through Google Tag Manager?",
    answer:
      "One or the other, not both. Oracle warns that adding GA4 directly when you already run GA4 through GTM causes duplicate tracking.",
  },
  {
    question: "Why are my SuiteCommerce ecommerce events wrong in GA4?",
    answer:
      "If you run SCA 2018.2 to 2022.2 with GA4 and the GTM Commerce Extension, Oracle says the data layer may track add to cart, product click, product view, wishlist and transaction events incorrectly. The fix is to match the SCA 2023.1 data layer structure.",
  },
  {
    question: "What do I need to set up Google Tag Manager on SuiteCommerce?",
    answer:
      "The SC Google Tag Manager Editor SuiteApp, a Google account with a GTM account and container, the Tag Manager API turned on, and a Google OAuth client ID linked to your NetSuite account. SCA needs Mont Blanc or later.",
  },
  {
    question: "Which events does SuiteCommerce send to the data layer?",
    answer:
      "It depends on the release. Oracle's Tracked Events page lists them per version, including addToCart, cartView, checkoutView, login, register and pageView. add_shipping_info and add_payment_info are listed only for SCA 2023.1.2 and later.",
  },
];

export default function Ga4Post() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Can you trust your store's GA4 numbers?"
      ctaText="Send us your release and how GA4 is installed. We check the data layer against Oracle's structure, remove double counting and fix the events."
      ctaButton="Ask us to check"
      service={{
        href: "/services/suitecommerce-development",
        label: "SuiteCommerce development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> GA4 is built into SuiteCommerce and SuiteCommerce Advanced 2022.2 and later; older SCA releases follow one of Oracle&apos;s GA4 guides. Use GA4 directly or through Google Tag Manager, never both. On SCA 2018.2 to 2022.2 with the GTM Commerce Extension, ecommerce events can be wrong until you match the 2023.1 data layer.
      </p>

      <Diagram
        name="suitecommerce-ga4-tracking-checks"
        alt="SuiteCommerce GA4 tracking: what to check. Sales or add to cart counted twice: remove either the direct GA4 setup or GA4 in GTM. Ecommerce events wrong on SCA 2018.2 to 2022.2: match the data layer to SCA 2023.1. No shipping or payment info events: they start in SCA 2023.1.2. Matrix options missing with GTM on: apply Oracle's trackProductView patch. Older SCA release: follow Oracle's GA4 guide for your version."
        caption="Most tracking problems come from the release or a double setup. Based on Oracle's GA4, GTM and patch pages."
        desktop={{ width: 800, height: 622 }}
        mobile={{ width: 360, height: 1101 }}
      />

      <H2>Which GA4 setup your release needs</H2>
      <p>
        Oracle&apos;s <a href={GA4_GUIDE} className={linkClass}>Guide to Enable Google Analytics 4</a> splits it by release:
      </p>
      <DataTable
        label="How to get GA4 on each SuiteCommerce release"
        headers={["Release", "What to do"]}
        rows={versionTable}
      />
      <p>
        Universal Analytics stopped collecting data on July 1, 2023, so a store still sending only UA data has no analytics at all. If you are not sure which release you run, the module version numbers in your source code tell you.
      </p>

      <H2>Do not install GA4 twice</H2>
      <p>
        Oracle&apos;s note is short: do not implement GA4 directly if you already use GA4 with Google Tag Manager, because it causes duplicate tracking. The symptom is easy to spot: purchases and add to cart events roughly double, and conversion rates look too good. Pick one setup and remove the other.
      </p>

      <H2>Common tracking problems</H2>
      <DataTable
        label="Common GA4 and Google Tag Manager tracking problems in SuiteCommerce"
        headers={["What you see", "When it happens", "Fix"]}
        rows={problemTable}
        cardsOnPhone
      />

      <H2>The data layer problem on SCA 2018.2 to 2022.2</H2>
      <p>
        Oracle&apos;s <a href={DATALAYER_BUG} className={linkClass}>patch page</a> says these releases, with GA4 and the Google Tag Manager Commerce Extension, may track these events incorrectly: Add To Wishlist, Add to Cart, Product Click, View Event Data, Product View and Transaction. SCA 2023.1 changed the data layer code to comply with Google.
      </p>
      <p>
        There is no one-click patch. Oracle&apos;s advice is to compare your data layer with the 2023.1 structure and change the GoogleTagManager file to match; its location and extension vary by release. Oracle publishes the expected shape of each event. A short example:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Shape of the add to wishlist data layer event in SCA 2023.1">
        <code>{dataLayerSample}</code>
      </pre>
      <p>
        Check it in the browser before and after the change: open GTM Preview mode, add an item to the cart and place a test order, and compare each event with Oracle&apos;s structure.
      </p>

      <H2>Setting up Google Tag Manager on SuiteCommerce</H2>
      <p>
        Oracle&apos;s <a href={GTM} className={linkClass}>Google Tag Manager</a> feature uses a NetSuite app, Google Tag Manager Editor, which creates the tags, triggers and variables for the services you pick. The <a href={GTM_SETUP} className={linkClass}>setup</a>, in short:
      </p>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Install the <strong>SC Google Tag Manager Editor</strong> SuiteApp.</li>
        <li>Create a GTM account and a Web container, and note the GTM ID.</li>
        <li>Turn on the Tag Manager API in the Google API console.</li>
        <li>Create a Google OAuth client ID with your NetSuite account URL as the origin and redirect URI, and link it to NetSuite. This is a one-time step per account.</li>
        <li>Add the services you want, such as GA4, from Google Tag Manager Editor.</li>
      </ol>
      <p>
        SuiteCommerce Advanced needs Mont Blanc or later for this feature, and Aconcagua and earlier have their own setup steps.
      </p>

      <H2>Which events each release tracks</H2>
      <p>
        Oracle&apos;s <a href={TRACKED} className={linkClass}>Tracked Events</a> page lists the data layer events per release. Events such as addToCart, cartView, checkoutView, login and register are in the list, but which releases have each one varies. The GA4 checkout steps <code>add_shipping_info</code> and <code>add_payment_info</code> are listed only for SCA 2023.1.2 and later. If your checkout funnel in GA4 has gaps between cart and purchase, this is often why.
      </p>
      <p>
        One more known issue: on some sites with GTM, not all selected matrix options show on the product page. Oracle&apos;s <a href={MATRIX_GTM} className={linkClass}>patch</a> extends <code>trackProductView()</code>. For other release-specific bugs, see our list of <Link href="/blogs/suitecommerce-checkout-errors" className={linkClass}>SuiteCommerce checkout errors and Oracle&apos;s patches</Link>, and if several of these apply, read <Link href="/blogs/suitecommerce-advanced-upgrade" className={linkClass}>what to check before a SuiteCommerce Advanced upgrade</Link>.
      </p>
    </ArticleLayout>
  );
}
