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

const post = getBlogPost("shopify-2027-deadlines-netsuite");

export const metadata = getPostMetadata(post);

const DEV = "https://shopify.dev";
const TOKENS = `${DEV}/changelog/posts/migrate-to-expiring-offline-access-tokens-before-january-2027`;
const CUSTOM_TOKENS = `${DEV}/changelog/posts/expiring-offline-access-tokens-required-for-new-custom-apps-as-of-december-1-2026`;
const SECURITY = `${DEV}/docs/apps/build/security`;
const VERSIONING = `${DEV}/docs/api/usage/versioning`;
const IDS = `${DEV}/changelog/posts/shopify-ids-are-opaque-strings-and-will-no-longer-imply-order`;
const SCRIPT_TAGS = `${DEV}/changelog/posts/online-store-script-tags-deprecation`;
const SCRIPT_TAG_GUIDE = `${DEV}/docs/apps/build/online-store/script-tag-deprecation/storefront`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const dates = [
  ["January 1, 2027: tokens", "Public apps still on non-expiring offline tokens are delisted and blocked from new installs", "Public apps"],
  ["January 1, 2027: IP allowlist", "Custom apps installed on stores outside your organization need an IP allowlist", "Agencies and developers"],
  ["January 15, 2027", "Public apps without an IP allowlist lose API access and are uninstalled", "Public apps"],
  ["January 16, 2027", "API version 2026-01 stops being accessible (15:00 UTC)", "Any app still calling it"],
  ["January 18, 2027", "Earliest date new Shopify IDs can stop increasing", "Every API version"],
  ["March 1, 2027", "Script tags stop running on storefronts", "Apps that inject storefront scripts"],
  ["April 1, 2027", "Admin API calls with non-expiring tokens from public apps return HTTP 403", "Public apps"],
];

const syncCode = `// Risky: treats a higher ID as a newer order
if (Number(order.id) > lastSyncedId) {
  createSalesOrder(order);
}

// Safer: use the creation time to pick orders, and the ID only to match them
const createdAt = new Date(order.created_at);
const shopifyId = String(order.id);
if (createdAt >= checkpoint && !alreadyInNetSuite(shopifyId)) {
  createSalesOrder(order);
}`;

const faqs = [
  {
    question: "Will my Shopify NetSuite integration stop on January 1, 2027?",
    answer:
      "Not because of the token rule. Shopify says existing installs of public apps keep working after January 1. Affected Admin API requests return HTTP 403 from April 1, 2027. The January 15 IP allowlist rule is more urgent, because it uninstalls public apps that don't have one.",
  },
  {
    question: "Do custom Shopify apps need expiring tokens?",
    answer:
      "Custom apps and merchant-created apps created on or after December 1, 2026 do. Shopify says apps created before that date can keep using their existing offline tokens.",
  },
  {
    question: "What happens if my app still calls Shopify API version 2026-01?",
    answer:
      "After January 16, 2027, Shopify answers with the oldest accessible stable version instead. The X-Shopify-API-Version response header shows which version was used.",
  },
  {
    question: "Are existing Shopify order IDs changing?",
    answer:
      "No. Shopify says existing IDs stay valid and don't change. New IDs from January 18, 2027 at the earliest may no longer increase, so a lower ID does not mean an older record.",
  },
  {
    question: "Do these Shopify changes affect SuiteCommerce stores?",
    answer:
      "They are Shopify platform changes, so they apply to Shopify stores and the apps and integrations that call Shopify. A store that runs only on SuiteCommerce is not part of them.",
  },
];

export default function Shopify2027DeadlinesPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Not sure your Shopify sync is ready?"
      ctaText="Tell us how Shopify connects to your NetSuite account and which apps and scripts are involved. We check them against these dates."
      ctaButton="Ask our team"
      service={{
        href: "/services/shopify-netsuite-integration",
        label: "Shopify NetSuite integration",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> Shopify has several deadlines between January and April 2027 that can affect a NetSuite integration. Check the IP allowlist on any public app before January 15, and the API version before January 16. Stop sorting or syncing by Shopify ID before January 18. Replace storefront script tags before March 1.
      </p>

      <H2>Which Shopify dates matter in early 2027?</H2>
      <DataTable
        label="Shopify deadlines in early 2027"
        headers={["Date", "What changes", "Who it applies to"]}
        rows={dates}
        cardsOnPhone
      />
      <p>
        Sources: Shopify&apos;s <a href={SECURITY} className={linkClass}>app security deadlines</a>, <a href={VERSIONING} className={linkClass}>API versioning</a>, <a href={IDS} className={linkClass}>ID change</a> and <a href={SCRIPT_TAGS} className={linkClass}>script tag</a> pages, checked on January 2, 2027. Shopify can change dates, so confirm them before you plan work.
      </p>
      <Diagram
        name="shopify-2027-deadline-checks"
        alt="Shopify 2027: what to check. If your integration is a public app, check expiring tokens and an IP allowlist before January 15. If your own app calls API version 2026-01, move to a newer version before January 16. If a sync compares Shopify IDs, use creation time and store IDs as text before January 18. If an app uses a storefront script tag, replace it before March 1. If none of these apply, still watch sync errors around each date."
        caption="Start with the row that matches your setup. Based on Shopify's developer docs."
        desktop={{ width: 800, height: 600 }}
        mobile={{ width: 360, height: 900 }}
      />

      <H2>What should you do before January 15?</H2>
      <p>
        List every app that reads or writes your Shopify store for NetSuite. That includes connectors, order importers, shipping and tax apps, and anything a developer built for you. For each one, note whether it is a public App Store app or a custom app.
      </p>
      <p>
        For public apps, ask the vendor two questions. Does the app have an IP allowlist? Does it use expiring offline access tokens? Shopify says it revokes API access for public apps without an allowlist on January 15, uninstalls them from all stores and removes them from the App Store. Shopify also flags non-compliant apps to merchants under Settings &gt; Apps, so look there too.
      </p>
      <p>
        On tokens, Shopify&apos;s <a href={TOKENS} className={linkClass}>migration notice</a> says existing installs keep working until April 1, 2027. Merchants see a warning in the Shopify admin from January 15. Treat April 1 as a hard stop and fix it well before then.
      </p>

      <H2>What changes for custom apps and SuiteScript calls?</H2>
      <p>
        Custom apps created before December 1, 2026 can keep their existing offline tokens. Apps <a href={CUSTOM_TOKENS} className={linkClass}>created on or after that date</a> must use expiring tokens. This matters when you rebuild a connection: a new app will not give your script a permanent token.
      </p>
      <p>
        An expiring offline token lasts one hour, and your code uses a refresh token to get the next one. Shopify issues a new refresh token each time, so your integration has to save it. If a SuiteScript or middleware job calls Shopify, plan where that token is stored and who can read it. The client credentials grant is another route Shopify lists, and its tokens expire after 24 hours.
      </p>
      <p>
        If you install one custom app on stores outside your own organization, as agencies may, it needs an IP allowlist from January 1. Shopify rejects Admin API requests from addresses that are not on the list with a 403. Before you turn one on, confirm every address your servers call from.
      </p>

      <H2>What happens to API version 2026-01 on January 16?</H2>
      <p>
        Shopify&apos;s release schedule shows 2026-01 as accessible until January 16, 2027 at 15:00 UTC. A request for a retired version does not simply fail. Shopify &quot;falls forward&quot; and answers with the oldest stable version still accessible, which can behave differently from the one you built against.
      </p>
      <p>
        Search your code and connector settings for the version string. Then log the <code>X-Shopify-API-Version</code> response header. If it differs from the version you asked for, Shopify has fallen forward. Move to a supported version and test order, refund and inventory syncs.
      </p>

      <H2>How do the new Shopify IDs affect a NetSuite sync?</H2>
      <p>
        Shopify says IDs will no longer imply the order in which records were created. January 18, 2027 is the earliest date, and some resources switch later. The change applies to all API versions, so staying on an old version does not avoid it. A sync that saves the highest order ID as its checkpoint could skip new orders. <code>since_id</code>, sorting by ID and filtering by ID range are deprecated.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Order sync check by creation time instead of ID">
        <code>{syncCode}</code>
      </pre>
      <p>
        This is a simplified sketch: <code>createSalesOrder</code> and <code>alreadyInNetSuite</code> stand for your own functions. We suggest re-reading a short overlap window on each run, so that a late record is picked up and the ID match stops duplicates.
      </p>
      <p>On the NetSuite side, check these:</p>
      <ul>
        <li>Custom fields that hold Shopify IDs should be text, not integer or decimal.</li>
        <li>Saved searches and scripts should not sort or compare by those fields to find the latest record.</li>
        <li>Code should not turn IDs into numbers. In API version 2027-04, the REST Admin API and JSON webhooks return IDs as strings.</li>
      </ul>

      <H2>Do script tags affect your storefront after March 1?</H2>
      <p>
        If your Shopify store uses an app that injects JavaScript through a script tag, that script stops loading on March 1, 2027. Since October 1, 2026, apps built by partners can&apos;t create or update script tags. Shopify&apos;s <a href={SCRIPT_TAG_GUIDE} className={linkClass}>storefront migration guide</a> points to app embed blocks in a theme app extension, or web pixels for analytics. Admin-created custom apps can&apos;t use app extensions, so move their script into the theme instead.
      </p>
      <p>
        Ask each vendor whose app adds something to your storefront, such as a stock message or a tracking tag. A merchant usually has to turn on an app embed block in the theme editor. Remove the old script once the replacement works, or it may load twice.
      </p>

      <H2>What to test after each date</H2>
      <ol>
        <li>Place a test order and confirm one sales order appears in NetSuite, with the right totals.</li>
        <li>Fulfill it and check that tracking reaches Shopify.</li>
        <li>Run a refund the way your team normally does it.</li>
        <li>Change stock in NetSuite and confirm the quantity updates in Shopify.</li>
        <li>Read the integration error log for 401 and 403 responses.</li>
      </ol>
      <p>
        If you are still choosing how to connect the two, see our <Link href="/services/netsuite-integrations" className={linkClass}>NetSuite integration services</Link> and the comparison below.
      </p>

      <H2>Related guides</H2>
      <ul>
        <li><Link href="/blogs/celigo-vs-netsuite-connector-shopify" className={linkClass}>Celigo vs NetSuite Connector for Shopify</Link></li>
        <li><Link href="/blogs/shopify-refund-not-syncing-netsuite" className={linkClass}>Shopify refund not syncing to NetSuite</Link></li>
        <li><Link href="/blogs/netsuite-item-group-wrong-prices" className={linkClass}>Item group prices wrong on Shopify orders</Link></li>
        <li><Link href="/services/celigo-netsuite-integration" className={linkClass}>Celigo NetSuite integration services</Link></li>
      </ul>
    </ArticleLayout>
  );
}
