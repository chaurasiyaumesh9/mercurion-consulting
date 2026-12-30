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

const post = getBlogPost("netsuite-exceeded-max-field-length");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const FIELD_TYPES = `${ORACLE}/section_N2842731.html`;
const FIELD_LENGTHS = `${ORACLE}/section_N3438979.html`;
const CONNECTOR = `${ORACLE}/section_164076281185.html`;
const CSV_CUSTOMER = `${ORACLE}/section_4568672490.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const messages = [
  ["Address line 1 cannot exceed 35 characters. Please check the shipper and recipient address …", "A shipping label address line is too long."],
  ["Address line 2 cannot exceed 35 characters. …", "The same for Address 2."],
  ["The field {1} contained more than the maximum number ( {2} ) of characters allowed.", "The field and its limit are in the message."],
  ["The string \"{1}\" contained more than the maximum number of characters allowed.", "The value is shown; find the field it went to."],
  ["Too many characters for a field", "A value is too long; check your mapping."],
];

const limits = [
  ["Free-Form Text", "Up to 300 characters"],
  ["Email Address", "Up to 254 characters"],
  ["Hyperlink", "Up to 999 characters"],
  ["Text Area", "Up to 4,000 characters (a 4,000-byte limit)"],
  ["Long Text", "Up to 1,000,000 characters in the UI; 100,000 with SuiteScript"],
  ["Rich Text", "Up to 1,000,000 characters"],
];

const trimCode = `// Trim values to the field's limit before you set them
// 35 for label address lines; 300 for a Free-Form Text custom field
const LIMITS = { addr1: 35, addr2: 35, custbody_note: 300 };

function fit(fieldId, value) {
  const max = LIMITS[fieldId];
  const s = String(value ?? '');
  if (!max || s.length <= max) return s;
  log.audit('Trimmed ' + fieldId, s.length + ' > ' + max);
  return s.slice(0, max);
}

addr.setValue({ fieldId: 'addr1', value: fit('addr1', order.address1) });`;

const faqs = [
  {
    question: "What does EXCEEDED_MAX_FIELD_LENGTH mean in NetSuite?",
    answer:
      "A value is longer than the field allows. Oracle's Field Lengths page says most string fields have a maximum character limit, and the error tells you which field went over and the maximum it allows.",
  },
  {
    question: "Why does a shipping label fail with “Address line 1 cannot exceed 35 characters”?",
    answer:
      "Oracle's error list gives this as an EXCEEDED_MAX_FIELD_LENGTH message for the shipper and recipient address. Keep Address 1 and Address 2 to 35 characters each: move the extra to Address 2, or shorten words such as Street or Suite.",
  },
  {
    question: "How many characters does a free-form text field allow?",
    answer:
      "Oracle's Field Type Descriptions for Custom Fields page says Free-Form Text holds up to 300 characters, Text Area up to 4,000, and Long Text up to 1,000,000 in the UI (100,000 with SuiteScript). Limits are lower for non-English text, up to 4 bytes per character.",
  },
  {
    question: "How do I fix this for orders from Shopify or another store?",
    answer:
      "Oracle's NetSuite Connector page gives two ways: change the custom field to a type with a higher limit and remap it, or truncate the value in the mapping so it never exceeds the NetSuite field length.",
  },
  {
    question: "What about “The field vatregnumber contained more than the maximum number ( 20 )”?",
    answer:
      "Oracle's customer import errors page says vatregnumber is the Tax Reg. Number field, it allows 20 characters, and you should edit the CSV so it is no longer than that.",
  },
];

export default function ExceededMaxFieldLengthPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Long values breaking your imports?"
      ctaText="Send us the error and the data source. We map long values to the right fields, trim what must be trimmed, and stop the failures."
      ctaButton="Send us the error"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> EXCEEDED_MAX_FIELD_LENGTH means a value is longer than the NetSuite field allows. The message usually names the field and its limit, such as &quot;Address line 1 cannot exceed 35 characters&quot; for shipping labels. Shorten or split the value, truncate it in your import or connector mapping, or move it to a custom field type with a higher limit.
      </p>

      <Diagram
        name="exceeded-max-field-length-fixes"
        alt="EXCEEDED_MAX_FIELD_LENGTH: what is too long. Address line 1 or 2 over 35 characters for shipping: move the rest to Address 2 or shorten it. The field contained more than the maximum: cut the value to the number in the message. Store or connector sends long text: truncate in the mapping before it reaches NetSuite. Custom field is too short for the data: use Text Area or Long Text instead. Non-English text hits the limit early: count bytes, not letters, up to 4 per character."
        caption="The message names the field and its limit. Based on Oracle's error list and field type pages."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1165 }}
      />

      <H2>What Oracle says</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error status codes</a> list has these messages for EXCEEDED_MAX_FIELD_LENGTH. Oracle&apos;s <a href={FIELD_LENGTHS} className={linkClass}>Field Lengths</a> page adds that most string fields have a maximum character limit and the error names the field and its maximum.
      </p>
      <DataTable
        label="EXCEEDED_MAX_FIELD_LENGTH messages in Oracle's error list and what each means"
        headers={["Oracle's message", "What it means"]}
        rows={messages}
        cardsOnPhone
      />

      <H2>Custom field limits</H2>
      <p>
        From Oracle&apos;s <a href={FIELD_TYPES} className={linkClass}>Field Type Descriptions for Custom Fields</a>. Oracle notes the limits are for English letters (1 byte each); other languages can use up to 4 bytes per character, so the limit is reached sooner.
      </p>
      <DataTable
        label="Character limits of NetSuite custom field types from Oracle's field type page"
        headers={["Field type", "Limit"]}
        rows={limits}
        cardsOnPhone
      />

      <H2>Fix it in imports and integrations</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Shipping addresses:</strong> keep Address 1 and Address 2 to 35 characters each for labels.</li>
        <li><strong>CSV imports:</strong> edit the file so the value fits. Oracle&apos;s <a href={CSV_CUSTOMER} className={linkClass}>customer import errors</a> page gives the Tax Reg. Number example: 20 characters.</li>
        <li><strong>NetSuite Connector:</strong> Oracle&apos;s <a href={CONNECTOR} className={linkClass}>character limit troubleshooting</a> page says change the custom field to a type with a higher limit and remap, or truncate the value with a Substring logic mapping.</li>
        <li><strong>Scripts:</strong> trim values to the limit and log what you trimmed:</li>
      </ul>
      <pre className={codeClass} tabIndex={0} aria-label="Script that trims values to a field's character limit before setting them">
        <code>{trimCode}</code>
      </pre>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-cant-create-ship-label" className={linkClass}>CANT_CREATE_SHIP_LABEL</Link>: a shipping label is missing an address field or weight.</li>
        <li><Link href="/blogs/netsuite-invalid-fld-value" className={linkClass}>INVALID_FLD_VALUE</Link>: a value the field does not accept.</li>
        <li><Link href="/blogs/netsuite-csv-import-errors" className={linkClass}>NetSuite CSV import errors</Link>.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link>, with a search box.</li>
      </ul>
    </ArticleLayout>
  );
}
