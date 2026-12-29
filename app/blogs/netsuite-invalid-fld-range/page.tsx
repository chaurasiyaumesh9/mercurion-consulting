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

const post = getBlogPost("netsuite-invalid-fld-range");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const VALIDATION = `${ORACLE}/section_N2830711.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const settingsTable = [
  ["Minimum Value", "The record cannot be saved if the value is less than the minimum.", "For a percent field with no minimum set, the minimum is 0. You can set a minimum below 0."],
  ["Maximum Value", "The record cannot be saved if the value is more than the maximum.", "For a percent field with no maximum set, the maximum is 100. You can set a maximum above 100."],
  ["Maximum Length", "The record cannot be saved if the text is longer than the limit.", "This limits characters, not numbers."],
];

const checkCode = `// Check the value against the field's limits before saving
const value = Number(input.discountPct);
const MIN = 0;    // copy from the custom field's Validation & Defaulting subtab
const MAX = 100;

if (Number.isNaN(value) || value < MIN || value > MAX) {
  log.error('Out of range', { orderId: input.id, value });
  // skip this record, or send it back to the source system
} else {
  rec.setValue({ fieldId: 'custbody_discount_pct', value });
}`;

const faqs = [
  {
    question: "What does INVALID_FLD_RANGE mean in NetSuite?",
    answer:
      "Oracle's error list gives the message “Value outside of valid min/max range for this field.” The number you sent is lower than the field's minimum or higher than its maximum.",
  },
  {
    question: "Where do I find a custom field's minimum and maximum?",
    answer:
      "Open the custom field (Customization > Lists, Records, & Fields, then the field type) and click the Validation & Defaulting subtab. Minimum Value and Maximum Value are set there.",
  },
  {
    question: "Why does a percent field reject 150%?",
    answer:
      "Oracle says a percent field with no maximum set defaults to 100, and with no minimum set defaults to 0. You can set a maximum above 100 or a minimum below 0 if the business needs it.",
  },
  {
    question: "Can I just remove the limit?",
    answer:
      "You can change it, but check first why it was set. A limit on a discount, quota or spending field often protects a business rule. If the value is right and the limit is old, update the limit. If the value is wrong, fix the source.",
  },
  {
    question: "Does this error appear in CSV imports and integrations too?",
    answer:
      "Yes. The limit lives on the field, so any way of saving the record checks it: the user interface, scripts, CSV imports and integration tools such as Celigo.",
  },
];

export default function InvalidFldRangePost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Records failing on a field limit?"
      ctaText="Send us the error and where the data comes from. We find the field, the limit and the records that break it, and fix the script, import or mapping."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">INVALID_FLD_RANGE</code> means the number you are saving is outside the minimum or maximum set for that field. Open the custom field, check Minimum Value and Maximum Value on the Validation &amp; Defaulting subtab, and either fix the value or change the limit. Percent fields without limits accept 0 to 100 only.
      </p>

      <Diagram
        name="invalid-fld-range-fixes"
        alt="INVALID_FLD_RANGE: where to look. The custom field has a Minimum Value: send a value at or above it. The custom field has a Maximum Value: send a value at or below it. A percent field with no limits set: Oracle says the defaults are 0 to 100. The limit is wrong for the business: change it on Validation and Defaulting. The value comes from an import or integration: check the source data and the mapping."
        caption="Find the field's limits first. Based on Oracle's custom field validation page."
        desktop={{ width: 800, height: 599 }}
        mobile={{ width: 360, height: 1056 }}
      />

      <H2>What Oracle says about INVALID_FLD_RANGE</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error status codes</a> list gives the message &quot;Value outside of valid min/max range for this field.&quot; The limits come from the field&apos;s settings. Oracle&apos;s page on <a href={VALIDATION} className={linkClass}>validation and defaulting properties</a> describes them:
      </p>
      <DataTable
        label="Custom field validation settings, according to Oracle"
        headers={["Setting", "What it does", "Note"]}
        rows={settingsTable}
        cardsOnPhone
      />

      <H2>Step 1: find the field</H2>
      <p>
        The error does not always name the field. Look at the values you send and pick the numbers: amounts, quantities, percents, scores. A custom field (its ID starts with <code>custbody</code>, <code>custcol</code>, <code>custentity</code> or <code>custrecord</code>) with a limit is the usual cause. In a script, log the values just before you save so the failing one is easy to see.
      </p>

      <H2>Step 2: read the limits</H2>
      <p>
        Open the custom field and click the <strong>Validation &amp; Defaulting</strong> subtab. Note <strong>Minimum Value</strong> and <strong>Maximum Value</strong>. If it is a percent field and both are empty, Oracle says the range is 0 to 100.
      </p>

      <H2>Step 3: decide which side is wrong</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>The value is wrong.</strong> A unit mix-up is common: 15 sent as 1500, or a percent sent as 0.15 to a field that expects 15. Fix the script, the CSV column or the integration mapping.</li>
        <li><strong>The limit is wrong.</strong> The business now allows a bigger discount or a higher quota. Change the limit on the custom field, after checking with the person who owns that rule.</li>
      </ul>

      <H2>Step 4: check before you save</H2>
      <p>
        If the data comes from another system, check the range in the script so one bad value does not stop the whole run:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that checks a number against the field's minimum and maximum before setting it">
        <code>{checkCode}</code>
      </pre>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-invalid-fld-value" className={linkClass}>INVALID_FLD_VALUE</Link>: the value has the wrong type or format, not the wrong size.</li>
        <li><Link href="/blogs/netsuite-please-enter-values-for" className={linkClass}>Please enter value(s) for</Link>: a required field is empty.</li>
        <li><Link href="/blogs/netsuite-csv-import-errors" className={linkClass}>NetSuite CSV import errors</Link>: how to read the import error file.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link> we have written about.</li>
      </ul>
    </ArticleLayout>
  );
}
