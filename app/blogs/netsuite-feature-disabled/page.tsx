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

const post = getBlogPost("netsuite-feature-disabled");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const FEATURES = `${ORACLE}/chapter_N232138.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const messages = [
  ["You do not have the correct features enabled to search on {1}.", "A search uses a record or field from a feature that is off."],
  ["The ''{1}'' feature is not enabled in your {2} account.", "The feature named is turned off in this account."],
  ["The feature '{1}' required to access this page is not enabled in this account.", "A page needs a feature that is off."],
];

const subtabs = [
  ["General Company Features", ""],
  ["Accounting Features", "such as Multiple Currencies"],
  ["Tax Features", ""],
  ["Transaction Features", ""],
  ["Items and Inventory Features", "such as Bin Management"],
  ["Employee and Payroll Features", ""],
  ["CRM and SFA Features", ""],
  ["Analytics Features", ""],
  ["Commerce Features", ""],
  ["SuiteCloud Features", "such as server SuiteScript and web services"],
];

const checkCode = `// Check a feature before you use it, so one script works in every account
define(['N/runtime', 'N/search'], (runtime, search) => {
  const columns = ['tranid', 'entity'];
  if (runtime.isFeatureInEffect({ feature: 'MULTICURRENCY' })) {
    columns.push('currency');
  }
  if (runtime.isFeatureInEffect({ feature: 'LOCATIONS' })) {
    columns.push('location');
  }
  return search.create({ type: search.Type.SALES_ORDER, columns });
});`;

const faqs = [
  {
    question: "What does FEATURE_DISABLED mean in NetSuite?",
    answer:
      "Your request needs a NetSuite feature that is turned off in this account. Oracle's error list gives messages such as “The feature '{1}' required to access this page is not enabled in this account” and “You do not have the correct features enabled to search on {1}”.",
  },
  {
    question: "How do I enable a feature in NetSuite?",
    answer:
      "Oracle's Enabling Features page says a user with the Administrator role goes to Setup > Company > Setup Tasks > Enable Features, checks the boxes for the features, and then assigns any new permissions to custom roles.",
  },
  {
    question: "Why does my script work in production but fail in sandbox?",
    answer:
      "The two accounts may have different features enabled. Compare the Enable Features page in both. Oracle notes the page has an Audit Trail that shows who changed a feature and when.",
  },
  {
    question: "What if the feature is not on the Enable Features page?",
    answer:
      "Oracle says some features aren't available, depending on your subscription, and to contact your account representative about availability.",
  },
  {
    question: "How do I write a script that works whether a feature is on or not?",
    answer:
      "Check the feature with runtime.isFeatureInEffect before you use fields or records that depend on it, and skip them when it is off. This matters most for bundles and SuiteApps used in many accounts.",
  },
];

export default function FeatureDisabledPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Script fails in some accounts only?"
      ctaText="Send us the error and where it runs. We find the feature it needs and make the script or integration work with it on or off."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> FEATURE_DISABLED means the page, search or field you used needs a NetSuite feature that is turned off in this account. An administrator can turn it on at Setup &gt; Company &gt; Setup Tasks &gt; Enable Features. If it should stay off, change the script or search so it doesn&apos;t use that feature, or check it first with runtime.isFeatureInEffect.
      </p>

      <Diagram
        name="feature-disabled-fixes"
        alt="FEATURE_DISABLED: which feature is off. The feature is not enabled in your account: an admin enables it in Enable Features. Not the correct features enabled to search on a field: enable the feature, or drop that field or join. Works in production, fails in sandbox: compare Enable Features in both accounts. Script or bundle used in many accounts: check runtime.isFeatureInEffect first. Feature not in your subscription: ask your account representative."
        caption="The message names the feature or field. Based on Oracle's error list and Enabling Features page."
        desktop={{ width: 800, height: 622 }}
        mobile={{ width: 360, height: 1165 }}
      />

      <H2>What Oracle says</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error status codes</a> list has these messages for FEATURE_DISABLED:
      </p>
      <DataTable
        label="FEATURE_DISABLED messages in Oracle's error list and what each means"
        headers={["Oracle's message", "What it means"]}
        rows={messages}
        cardsOnPhone
      />

      <H2>Turn the feature on</H2>
      <p>From Oracle&apos;s <a href={FEATURES} className={linkClass}>Enabling Features</a> page:</p>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Log in with the Administrator role.</li>
        <li>Go to Setup &gt; Company &gt; Setup Tasks &gt; Enable Features.</li>
        <li>Check the box for the feature.</li>
        <li>Give custom roles any permissions the new feature needs.</li>
      </ol>
      <p>
        Oracle notes changes are kept in system notes, and the Audit Trail on the page lists who enabled or disabled each feature and when. Oracle groups the features on the page like this:
      </p>
      <ul className="list-disc pl-6 space-y-1">
        {subtabs.map(([g, ex]) => (
          <li key={g}>
            {g}
            {ex ? `: ${ex}` : ""}
          </li>
        ))}
      </ul>

      <H2>Or make the script work without it</H2>
      <p>
        Turning a feature on changes how the whole account works, so don&apos;t do it only to make one script pass. If the feature should stay off, remove the field, join or record that needs it. For scripts used in several accounts, check the feature first:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Script that adds search columns only when the needed feature is enabled">
        <code>{checkCode}</code>
      </pre>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-insufficient-permission" className={linkClass}>INSUFFICIENT_PERMISSION</Link>: the feature is on, but the role can&apos;t use it.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-srch-col" className={linkClass}>SSS_INVALID_SRCH_COL</Link>: a search column that doesn&apos;t exist.</li>
        <li><Link href="/blogs/netsuite-invalid-rcrd-type" className={linkClass}>INVALID_RCRD_TYPE</Link>: a record type that isn&apos;t available.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link>, with a search box.</li>
      </ul>
    </ArticleLayout>
  );
}
