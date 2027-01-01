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

const post = getBlogPost("suitecommerce-secure-domain-https");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const DOMAINS = `${ORACLE}/section_N2484898.html`;
const SECURE = `${ORACLE}/article_0603043411.html`;
const CONVERT = `${ORACLE}/section_4837415242.html`;
const TROUBLESHOOT = `${ORACLE}/bridgehead_1516105912.html`;
const SSL_PATCH = `${ORACLE}/section_1492441269.html`;
const SITE_BUILDER = `${ORACLE}/section_1548867280.html`;
const REMOVE_ITEM = `${ORACLE}/article_2091250966.html`;
const PRICE_LOGIN = `${ORACLE}/article_163532753352.html`;

const typesTable = [
  ["Single Domain for Web Store and Checkout", "Shopping and checkout on one HTTPS domain", "Not available in Site Builder. Required for SuiteCommerce MyAccount"],
  ["Web Store Only + Checkout Only", "Secure shopping domain plus a separate secure checkout domain", "Use a preset checkout domain or your own"],
];

const issuesTable = [
  ["Single secure domain on SCA before Elbrus", "Denali, Mont Blanc, Vinson", "Apply Oracle's SSL patch for your release"],
  ["ERR_WS_REQUIRE_CUSTOMER_LOGIN from setPurchaseNumber", "Elbrus", "Apply Oracle's Elbrus SSL patch"],
  ["Log In to See Price link opens Page Not Found", "Elbrus, single secure domain", "Override product_views_price.tpl"],
  ["Removing a cart item sends guests to the login page", "Site Builder Reference Checkout 2.05, secure shopping domain", "Change the check in live-order-line.ss"],
];

const faqs = [
  {
    question: "Does NetSuite still support HTTP domains for web stores?",
    answer:
      "No. Oracle says NetSuite no longer supports non-secure domains, and the Domains list flags HTTP domains with an error in the Encryption column. Secure every domain.",
  },
  {
    question: "Does an SSL certificate cost extra in NetSuite?",
    answer:
      "Not if you use an automatic certificate. Oracle says automatic domain validated certificates are provided at no extra cost and NetSuite handles renewal. You can also use a certificate from your own certificate authority.",
  },
  {
    question: "Can shopping and checkout run on one domain?",
    answer:
      "Yes, with the Single Domain for Web Store and Checkout type. It is supported from the Elbrus release of SuiteCommerce Advanced and in SuiteCommerce, but not in Site Builder.",
  },
  {
    question: "How do I move a Web Store Only domain to a single domain?",
    answer:
      "Secure the Web Store Only domain first. Then edit the domain record and choose Single Domain for Web Store and Checkout as the Domain Type. Oracle documents this for SuiteCommerce and SCA Elbrus, Kilimanjaro and Aconcagua.",
  },
  {
    question: "Where do I see what is wrong with a domain?",
    answer:
      "On the Domains list page, the Deployment, DNS, Certificate and Encryption columns show status icons. Click View next to the domain; the Status section names the problem.",
  },
];

export default function SecureDomainPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Moving your store to one secure domain?"
      ctaText="Tell us your release and current domains. We plan the switch, apply the patches your release needs and test login, cart and checkout before go-live."
      ctaButton="Plan the switch with us"
      service={{
        href: "/services/suitecommerce-support",
        label: "SuiteCommerce support",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> Every NetSuite web store domain must be HTTPS now. Secure it at Commerce &gt; Hosting &gt; Domains with an automatic certificate, which NetSuite provides and renews at no extra cost. A single secure domain for shopping and checkout works from SuiteCommerce Advanced Elbrus onward; older releases need Oracle&apos;s SSL patch, and Site Builder cannot use one.
      </p>

      <Diagram
        name="suitecommerce-secure-domain-checks"
        alt="SuiteCommerce secure domain: what to check. The domain is still on HTTP: check Use SSL Certificate and choose an automatic certificate. You want shopping and checkout on one domain: use Single Domain for Web Store and Checkout, Elbrus or later. SCA before Elbrus: apply Oracle's SSL patch for your release. Login or cart errors after the switch: check the Elbrus and Site Builder patches. Error icons on the Domains list: click View and read the Status section."
        caption="Secure first, then pick the domain type your release supports. Based on Oracle's domain and SCA patch pages."
        desktop={{ width: 800, height: 622 }}
        mobile={{ width: 360, height: 1143 }}
      />

      <H2>Why every domain must be HTTPS</H2>
      <p>
        Oracle&apos;s <a href={TROUBLESHOOT} className={linkClass}>domain troubleshooting page</a> is direct: NetSuite no longer supports non-secure domains, and the Encryption column on the Domains list shows an error for any HTTP domain. Oracle&apos;s <a href={SECURE} className={linkClass}>Secure Your Domain</a> page adds that search engines often rank secure sites higher. Shoppers also see browser warnings on non-secure pages, which is the last thing you want next to a checkout button.
      </p>

      <H2>How to secure a domain</H2>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Go to <strong>Commerce &gt; Hosting &gt; Domains</strong> and edit the domain.</li>
        <li>In the <strong>Certificate</strong> section, check <strong>Use SSL Certificate to Secure Domain</strong>.</li>
        <li>Choose <strong>Automatic</strong> and accept the terms, or use a manual certificate from your own certificate authority.</li>
        <li>Deploy the domain, and set up the CNAME records for web hosting and DNS verification with your domain provider.</li>
      </ol>
      <p>
        Automatic certificates are domain validated, free, and renewed by NetSuite, so there is no expiry date to remember. Single Domain and Checkout Only domains are always secure, so the checkbox does not appear for them; the certificate fields show straight away.
      </p>

      <H2>Which domain setup to use</H2>
      <p>
        Oracle&apos;s <a href={DOMAINS} className={linkClass}>Set Up Domains for Web Stores</a> page describes two setups for a store:
      </p>
      <DataTable
        label="NetSuite web store domain setups"
        headers={["Domain type", "What it does", "Notes"]}
        rows={typesTable}
        cardsOnPhone
      />
      <p>
        A single domain gives shoppers one address from home page to order confirmation. To move to it from a secure Web Store Only domain, edit the domain record and change the Domain Type, as Oracle describes in <a href={CONVERT} className={linkClass}>Convert a Web Store Only Domain</a>. Oracle documents that step for SuiteCommerce and SCA Elbrus, Kilimanjaro and Aconcagua.
      </p>

      <H2>Older SuiteCommerce Advanced releases</H2>
      <p>
        A single secure domain is supported from Elbrus. For Denali, Mont Blanc and Vinson, Oracle&apos;s <a href={SSL_PATCH} className={linkClass}>Secure Shopping Domains patch</a> adds it. The patch centralises the domain checks in <code>Utils.js</code> with helpers such as <code>isShoppingDomain()</code>, <code>isCheckoutDomain()</code> and <code>isSingleDomain()</code>, instead of testing whether the URL contains https. Back up the bundle first. If you applied an older version of the patch, Oracle says to apply only the difference.
      </p>
      <p>
        Site Builder is different: it can secure the shopping part under a separate HTTPS domain, but cannot use a single domain for shopping and checkout. See Oracle&apos;s <a href={SITE_BUILDER} className={linkClass}>Site Builder secure shopping</a> page.
      </p>

      <H2>Known issues after the switch</H2>
      <DataTable
        label="Known issues with secure and single domains in SuiteCommerce and Site Builder"
        headers={["What you see", "Where", "Fix"]}
        rows={issuesTable}
        cardsOnPhone
      />
      <p>
        Oracle pages: <a href={SSL_PATCH} className={linkClass}>SSL patches, including the Elbrus login error</a>; <a href={PRICE_LOGIN} className={linkClass}>Page Not Found on the price login link</a>; <a href={REMOVE_ITEM} className={linkClass}>cart item removal on Site Builder</a>. More on the price login issue in our guide to <Link href="/blogs/suitecommerce-login-to-see-prices" className={linkClass}>Require Login for Pricing</Link>.
      </p>

      <p>
        If custom code on your store breaks after the switch, a <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce developer</Link> can find and fix it.
      </p>

      <H2>Test before and after</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li>Browse, add to cart and remove an item as a guest and as a logged-in customer.</li>
        <li>Log in and out from the header, the cart and checkout.</li>
        <li>Place a test order with each payment method, including external ones.</li>
        <li>Check that the old HTTP and secondary domain URLs redirect to the primary HTTPS domain.</li>
        <li>Check the Domains list for warning or error icons.</li>
      </ul>
      <p>
        A domain change touches every URL Google has indexed. Set one primary domain, keep redirects in place, regenerate the sitemap, and watch Search Console for the following weeks. Our guides to <Link href="/blogs/suitecommerce-item-urls" className={linkClass}>canonical domains and item URLs</Link> and <Link href="/blogs/suitecommerce-pages-not-indexed" className={linkClass}>pages not indexed</Link> cover what to check.
      </p>
    </ArticleLayout>
  );
}
