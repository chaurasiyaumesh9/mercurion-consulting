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

const post = getBlogPost("netsuite-invalid-rcrd-type");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const RECORD_TYPE = `${ORACLE}/section_4273205732.html`;
const SUPPORTED = `${ORACLE}/chapter_N3170023.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const messageTable = [
  ["Invalid Record Type", "The type is not valid"],
  ["{method}: type argument {type} is not a valid record or is not available in your account.", "The type is wrong, or this account cannot use it"],
  ["The record type [{type}] is invalid.", "Names the type that was rejected"],
  ["The record type is invalid.", "Short form of the same error"],
];

const causesTable = [
  ["A typed string with a mistake", "“salesOrder” or “sales_order” instead of “salesorder”"],
  ["The custom record is not in this account", "Created in sandbox, but not yet deployed to production"],
  ["The custom record script ID is wrong", "A typo in the customrecord_ ID, or the ID of a different record"],
  ["The feature is turned off", "The record exists in NetSuite, but this account has not enabled the feature it needs"],
  ["The record is not scriptable", "Not every NetSuite record can be used in SuiteScript"],
];

const enumCode = `// Risky: a typed string
record.create({ type: 'salesOrder' });

// Better: the enum for standard records
record.create({ type: record.Type.SALES_ORDER });

// Custom records use their script ID
record.create({ type: 'customrecord_delivery_slot' });`;

const paramCode = `// Keep custom record IDs in one place
const RECORDS = {
  DELIVERY_SLOT: 'customrecord_delivery_slot',
};

log.debug('Creating record', RECORDS.DELIVERY_SLOT);
const slot = record.create({ type: RECORDS.DELIVERY_SLOT });`;

const faqs = [
  {
    question: "What does INVALID_RCRD_TYPE mean in NetSuite?",
    answer:
      "NetSuite did not recognise the record type your script, search or integration asked for. Oracle's longer message says the type argument “is not a valid record or is not available in your account”, so either the name is wrong or the account cannot use that record.",
  },
  {
    question: "Why does it work in sandbox but fail in production?",
    answer:
      "Usually a custom record type or a feature exists in one account and not the other. Deploy the custom record to production, for example with SDF or a bundle, or enable the same feature, then test again.",
  },
  {
    question: "Should I use record.Type or a string?",
    answer:
      "For standard records, use the record.Type enum. Oracle says custom record types use their string script ID, such as customrecord_myrecord. Keep those IDs in one place in your code.",
  },
  {
    question: "Where do I find the right record ID?",
    answer:
      "Oracle's SuiteScript Supported Records list gives the record ID for every scriptable record, and the SuiteScript Records Browser has the details. For custom records, open the record type in NetSuite and copy its ID.",
  },
  {
    question: "Can a disabled feature cause INVALID_RCRD_TYPE?",
    answer:
      "Yes. The message says the type may not be available in your account, and Oracle's record.Type page notes that you must adjust your account settings for the record types your scripts use. Check that the feature behind the record is enabled.",
  },
];

export default function InvalidRcrdTypePost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Script failing with INVALID_RCRD_TYPE?"
      ctaText="Send us the message and the account it fails in. We check the record type, the custom record deployment and the features, and fix the script."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">INVALID_RCRD_TYPE</code> means NetSuite did not accept the record type in your script or integration. Either the type name is wrong, or the account cannot use it: a custom record that is not deployed there, or a feature that is turned off. Use the <code>record.Type</code> enum for standard records and check custom record IDs in the failing account.
      </p>

      <Diagram
        name="invalid-rcrd-type-fixes"
        alt="INVALID_RCRD_TYPE: where to look. The type is a typed string: use the record.Type enum instead. A custom record type: check its script ID exists in this account. Works in sandbox, fails in production: deploy the custom record or enable the feature. A standard record: check the feature it needs is turned on. Still not found: check SuiteScript Supported Records."
        caption="Wrong name or not available in this account. Based on Oracle's record.Type and SuiteScript Supported Records pages."
        desktop={{ width: 800, height: 599 }}
        mobile={{ width: 360, height: 1098 }}
      />

      <H2>The messages you may see</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error list</a> has four forms of this error:
      </p>
      <DataTable
        label="Forms of the INVALID_RCRD_TYPE message in NetSuite"
        headers={["Message", "What it tells you"]}
        rows={messageTable}
      />
      <p>
        The second form is the most useful. &quot;Not a valid record&quot; points to the name. &quot;Not available in your account&quot; points to the account: a feature or a custom record that is missing there.
      </p>

      <H2>Common causes</H2>
      <DataTable
        label="Common causes of INVALID_RCRD_TYPE in SuiteScript"
        headers={["Cause", "Example"]}
        rows={causesTable}
      />

      <H2>Fix 1: use record.Type for standard records</H2>
      <p>
        Oracle&apos;s <a href={RECORD_TYPE} className={linkClass}>record.Type reference</a> holds the string values for supported standard record types. Using the enum avoids typos in strings like <code>salesorder</code>. Custom record types are different: Oracle says to use the custom record type&apos;s string ID.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that uses record.Type for a standard record and a script ID for a custom record">
        <code>{enumCode}</code>
      </pre>
      <p>
        A misspelled enum key, such as <code>record.Type.SALESORDER</code>, gives <code>undefined</code>, so you will usually see <Link href="/blogs/netsuite-sss-missing-reqd-argument" className={linkClass}>SSS_MISSING_REQD_ARGUMENT</Link> instead of this error.
      </p>

      <H2>Fix 2: check custom records in this account</H2>
      <p>
        When the type is a custom record, open Customization &gt; Lists, Records, &amp; Fields &gt; Record Types in the account where the script fails, and check the record&apos;s ID. If the record type was built in sandbox and never deployed, production does not have it. Deploy it with the rest of the project, through SDF or a bundle, before the script.
      </p>
      <p>
        Keep custom record IDs in one place so a rename means one change, and log the type before you use it:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that keeps custom record IDs in one object and logs the type">
        <code>{paramCode}</code>
      </pre>

      <H2>Fix 3: check features and scripting support</H2>
      <p>
        Some standard records only exist when a feature is enabled. Oracle&apos;s record.Type page notes that you must adjust your account settings according to the record types your scripts use. If a script that works elsewhere fails in one account, compare the enabled features at Setup &gt; Company &gt; Enable Features.
      </p>
      <p>
        Also check that the record can be scripted at all. Oracle&apos;s <a href={SUPPORTED} className={linkClass}>SuiteScript Supported Records</a> list gives each scriptable record, its record ID, its scripting level and whether it works in client or server scripts.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><Link href="/blogs/netsuite-sss-record-type-mismatch" className={linkClass}>SSS_RECORD_TYPE_MISMATCH</Link>: the type is valid, but the ID belongs to another type.</li>
        <li><Link href="/blogs/netsuite-rcrd-dsnt-exist" className={linkClass}>RCRD_DSNT_EXIST</Link>: the type is valid, but no record has that ID.</li>
        <li><Link href="/blogs/netsuite-invalid-fld-value" className={linkClass}>INVALID_FLD_VALUE</Link>: the record is fine, but a field value is not.</li>
      </ul>
    </ArticleLayout>
  );
}
