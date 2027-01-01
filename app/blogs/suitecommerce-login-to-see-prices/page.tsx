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

const post = getBlogPost("suitecommerce-login-to-see-prices");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const PRICING = `${ORACLE}/section_4527004533.html`;
const RESTRICT = `${ORACLE}/section_4527004110.html`;
const BUG_LOGGED_IN = `${ORACLE}/section_1508160400.html`;
const BUG_QTY = `${ORACLE}/section_1556893818.html`;
const BUG_DOMAIN = `${ORACLE}/article_163532753352.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const methodTable = [
  ["Require Login for Pricing", "Hide prices from visitors who are not logged in", "One checkbox. Visitors can browse, but must log in to see prices or buy"],
  ["Personalized Catalog Views", "Different visitors see different items, prices or actions", "Finer control: buy, see details and prices, or see details only"],
  ["Password-protect Entire Site", "Only logged-in customers see anything", "Require Login for Pricing then does not apply"],
];

const bugTable = [
  ["Logged-in shoppers still asked to log in to see prices", "Elbrus", "Override SC.Configuration.js with Oracle's patch"],
  ["Quantity pricing shows to visitors who are not logged in", "Kilimanjaro, Vinson, Elbrus", "Extend initialize in QuantityPricing.View.js"],
  ["Log In to See Price link opens Page Not Found", "Elbrus, single secure domain", "Override product_views_price.tpl so the link skips in-app navigation"],
];

const tplFix = `{{!-- Before --}}
{{translate '<a href="$(0)">Log in</a> to see price' urlLogin}}

{{!-- After: the link leaves the single-page app --}}
{{translate '<a href="$(0)" data-navigation="ignore-click">Log in</a> to see price' urlLogin}}`;

const faqs = [
  {
    question: "How do I hide prices until customers log in on SuiteCommerce?",
    answer:
      "Go to Commerce > Websites > Website List, edit the website, open the Shopping subtab and check Require Login for Pricing. Prices are replaced with a login message and link for visitors who are not logged in.",
  },
  {
    question: "What is the difference between Require Login for Pricing and Personalized Catalog Views?",
    answer:
      "Require Login for Pricing hides all prices from visitors who are not logged in. Personalized Catalog Views controls, per group of visitors, which items they see and whether they can buy, see prices or only see details.",
  },
  {
    question: "Why are customers asked to log in to see prices when they are already logged in?",
    answer:
      "On Elbrus releases of SuiteCommerce Advanced this is a known bug. Oracle's fix overrides the SC.Configuration.js file. On other releases, check custom code and extensions that change the price display.",
  },
  {
    question: "Does Require Login for Pricing work on a password-protected site?",
    answer:
      "No. Oracle says the feature does not apply when you restrict access to the entire site, because nobody sees the site without logging in.",
  },
  {
    question: "How do I turn it on in older SuiteCommerce Advanced releases?",
    answer:
      "Before Vinson there is no checkbox. Create a custom module that depends on the backend Configuration object and set loginToSeePrices to true, then deploy.",
  },
];

export default function LoginToSeePricesPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Prices showing to the wrong people?"
      ctaText="Send us your store URL and who should see prices. We check the settings, your release and the custom code, and fix what leaks or blocks."
      ctaButton="Ask us to check"
      service={{
        href: "/services/suitecommerce-support",
        label: "SuiteCommerce support",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> To hide prices from visitors who are not logged in, check <strong>Require Login for Pricing</strong> on the Shopping subtab of the website record. Prices are replaced with a login link. If logged-in customers still see the login message, or quantity prices show to everyone, your release may have one of three known bugs that Oracle has patches for.
      </p>

      <Diagram
        name="suitecommerce-login-to-see-prices-checks"
        alt="Require Login for Pricing: what to check. Prices show to everyone: check Require Login for Pricing on the Shopping subtab. Logged-in shoppers see the login message: Elbrus bug, apply Oracle's SC.Configuration.js patch. Quantity prices show to visitors: apply Oracle's QuantityPricing.View patch. The login link opens Page Not Found: single secure domain bug, patch the price template. Buyers need different prices or items: use Personalized Catalog Views."
        caption="Start with the setting, then your release. Based on Oracle's pricing access and SCA patch pages."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1143 }}
      />

      <H2>Three ways to control who sees prices</H2>
      <p>
        Oracle&apos;s <a href={PRICING} className={linkClass}>Restrict Access to Pricing Information</a> page describes two methods, and a third setting changes how both behave:
      </p>
      <DataTable
        label="Ways to control price visibility in SuiteCommerce"
        headers={["Method", "Use it when", "How it works"]}
        rows={methodTable}
        cardsOnPhone
      />
      <p>
        Oracle suggests Require Login for Pricing when you do not need the detail of Personalized Catalog Views and simply want to keep prices from unregistered visitors, for example to hide them from competitors or to encourage wholesale buyers to register.
      </p>

      <H2>How to turn on Require Login for Pricing</H2>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Go to <strong>Commerce &gt; Websites &gt; Website List</strong>.</li>
        <li>Edit the website and open the <strong>Shopping</strong> subtab.</li>
        <li>Check <strong>Require Login for Pricing</strong>, and save.</li>
      </ol>
      <p>
        Visitors who are not logged in now see a login message and link where the price was. The link goes to the login and registration page.
      </p>
      <p>
        On SuiteCommerce Advanced before Vinson there is no checkbox. Oracle&apos;s method is a custom module that depends on the backend Configuration object, with <code>loginToSeePrices</code> set to <code>true</code>. Do not edit the original <code>Configuration.js</code>.
      </p>
      <p>
        If the whole site is password protected, this setting does not apply, because nobody sees the site without logging in. See Oracle&apos;s <a href={RESTRICT} className={linkClass}>Restrict Access to Your Entire Site</a>, and our note on how that affects <Link href="/blogs/suitecommerce-guest-checkout-not-allowed" className={linkClass}>guest checkout</Link>.
      </p>

      <H2>Known bugs and Oracle&apos;s fixes</H2>
      <DataTable
        label="Known Require Login for Pricing bugs in SuiteCommerce Advanced and Oracle's fixes"
        headers={["What you see", "Releases", "Fix"]}
        rows={bugTable}
        cardsOnPhone
      />
      <p>
        Oracle patch pages: <a href={BUG_LOGGED_IN} className={linkClass}>login message when logged in</a>; <a href={BUG_QTY} className={linkClass}>quantity pricing shown</a>; <a href={BUG_DOMAIN} className={linkClass}>Page Not Found on a single secure domain</a>.
      </p>
      <p>
        The quantity pricing bug is the one to check first on a B2B store. The main price is hidden, but the quantity price table still shows the price breaks to anyone, which defeats the point of the setting.
      </p>

      <H2>The Page Not Found fix in detail</H2>
      <p>
        On an Elbrus site with a single secure domain, the Log In to See Price link is handled inside the single-page app instead of loading the login page, and the shopper lands on Page Not Found. Oracle&apos;s fix overrides the price template and adds <code>data-navigation=&quot;ignore-click&quot;</code> to the link, in two places in the file. One of them:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Template change that makes the login link leave the single-page app">
        <code>{tplFix}</code>
      </pre>
      <p>
        Override patches replace a whole file, so check whether your theme already changed <code>product_views_price.tpl</code> before you copy Oracle&apos;s version. How patches are applied is covered in our guide to <Link href="/blogs/suitecommerce-checkout-errors" className={linkClass}>SuiteCommerce checkout errors and Oracle&apos;s patches</Link>.
      </p>

      <p>
        If you want a developer to build login-only pricing or a custom B2B flow, see our <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce developer</Link> page.
      </p>

      <H2>Before you go live</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li>Check a product page, a category page and search results in a private window, logged out.</li>
        <li>Check items with quantity pricing and matrix items, logged out.</li>
        <li>Log in as a customer and confirm prices show, then log out and check again.</li>
        <li>Look at what the page sends to search engines: if price is in your product structured data, see our guide to <Link href="/blogs/suitecommerce-structured-data" className={linkClass}>SuiteCommerce structured data</Link>.</li>
      </ul>
    </ArticleLayout>
  );
}
