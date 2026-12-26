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

const post = getBlogPost("netsuite-invalid-fld-value");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const SET_VALUE = `${ORACLE}/section_4273155868.html`;
const SET_TEXT = `${ORACLE}/section_4273157034.html`;
const FORMAT_PARSE = `${ORACLE}/section_4388837989.html`;
const CSV_TRANSACTION = `${ORACLE}/section_4570011199.html`;
const CSV_GENERAL = `${ORACLE}/section_4568642498.html`;
const CSV_COST = `${ORACLE}/section_1534429970.html`;
const CSV_EVENTS = `${ORACLE}/section_3754448437.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const typesTable = [
  ["Date and DateTime", "Date object"],
  ["Integer, Float, Currency, Percent", "number"],
  ["Checkbox", "boolean"],
  ["Text and Radio", "string"],
  ["Select", "string or number (the internal ID)"],
  ["Multi-Select", "array of strings or numbers"],
];

const csvTable = [
  ["Invalid Field Value x/x/xxxx for the following field: trandate", "The Date column is not in the date format NetSuite expects"],
  ["Invalid Field Value for [CostEstimate]", "The amount has a $ symbol; NetSuite stores the amount without it"],
  ["Date errors on event imports", "A date not in the importing user's format, or a missing End Date"],
];

const dateCode = `// Wrong: a string in a date field
rec.setValue({ fieldId: 'trandate', value: '12/25/2026' });

// Right: convert it to a Date first
const tranDate = format.parse({ value: dateText, type: format.Type.DATE });
if (!(tranDate instanceof Date)) {
  throw new Error('Not a valid date: ' + dateText);
}
rec.setValue({ fieldId: 'trandate', value: tranDate });`;

const numberCode = `// Wrong: text with a currency symbol
rec.setValue({ fieldId: 'custbody_deposit', value: '$1,250.00' });

// Right: a number
const amount = Number(String(amountText).replace(/[^0-9.-]/g, ''));
rec.setValue({ fieldId: 'custbody_deposit', value: amount });`;

const faqs = [
  {
    question: "What does INVALID_FLD_VALUE mean in NetSuite?",
    answer:
      "“You have entered an Invalid Field Value {value} for the following field: {field}.” NetSuite would not accept the value for that field. In SuiteScript, Oracle lists it for Record.setValue when the value's type does not match the field type.",
  },
  {
    question: "Why do I get INVALID_FLD_VALUE on a date field?",
    answer:
      "In SuiteScript, Date and DateTime fields take a JavaScript Date object, not a string. In CSV imports, the date must match the date format in the importing user's preferences (Home > Set Preferences).",
  },
  {
    question: "How do I convert a date string for setValue?",
    answer:
      "Use format.parse with format.Type.DATE, which reads the string using the user's date format preference. Oracle notes that if the value cannot be parsed, the original value is returned, so check that you got a Date before calling setValue.",
  },
  {
    question: "Why does an amount field reject my value?",
    answer:
      "Currency, number and percent fields take numbers. Remove currency symbols and thousands separators. Oracle documents this for CSV imports of Item Defined Cost, where the $ symbol causes the error.",
  },
  {
    question: "I use Celigo. Is this the same error?",
    answer:
      "When the message comes from NetSuite, the same field and value checks apply. Celigo also has its own causes, such as mappings and lookups; see our post on Celigo Invalid Field Value errors.",
  },
];

export default function InvalidFldValuePost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Script or import failing on Invalid Field Value?"
      ctaText="Send us the full message, the field and where the value comes from. We find what NetSuite expects and fix the script, import or integration."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">INVALID_FLD_VALUE</code> (&quot;You have entered an Invalid Field Value&quot;) means NetSuite would not accept the value for the field named in the message. In SuiteScript, the usual cause is the wrong type: a string in a date field, or text with a $ in an amount field. In CSV imports, it is usually a date or number format.
      </p>

      <Diagram
        name="invalid-fld-value-fixes"
        alt="INVALID_FLD_VALUE: what to check. Date field in a script: pass a Date object, not a date string. Number or currency field: pass a number, without $ or commas. Rate field with a %: use setText instead of setValue. CSV import with dates: match the date format in Set Preferences. CSV import with amounts: remove currency symbols from the column."
        caption="The message names the value and the field. Based on Oracle's Record.setValue, N/format and CSV import pages."
        desktop={{ width: 800, height: 577 }}
        mobile={{ width: 360, height: 1031 }}
      />

      <H2>Read the message first</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error list</a> gives the message as:
      </p>
      <p className="border-l-4 border-[#2DD4BF] pl-4 italic">
        You have entered an Invalid Field Value {"{1}"} for the following field: {"{2}"}
      </p>
      <p>
        The first part is the value NetSuite rejected and the second is the field ID. For example, <code className="[overflow-wrap:anywhere]">Invalid Field Value 12/25/2026 for the following field: trandate</code> tells you the transaction date was sent in a form NetSuite did not accept.
      </p>

      <H2>In SuiteScript: match the field type</H2>
      <p>
        Oracle&apos;s <a href={SET_VALUE} className={linkClass}>Record.setValue reference</a> lists <code>INVALID_FLD_VALUE</code> for one case: the value type does not match the field type. It also lists what each field type accepts:
      </p>
      <DataTable
        label="Value types Record.setValue accepts for each NetSuite field type"
        headers={["Field type", "Value to pass"]}
        rows={typesTable}
      />
      <p>
        For rate fields where you want to send a string with a &quot;%&quot;, Oracle says to use <a href={SET_TEXT} className={linkClass}>Record.setText</a> instead.
      </p>

      <H2>Dates: pass a Date, not a string</H2>
      <p>
        This is the most common case. Data from a CSV file, a Suitelet form or another system arrives as text. Convert it with <a href={FORMAT_PARSE} className={linkClass}>format.parse</a>, which reads the string using the Date Format in the user&apos;s preferences:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that converts a date string to a Date before setValue">
        <code>{dateCode}</code>
      </pre>
      <p>
        The check matters. Oracle notes that when <code>format.parse</code> cannot read the value, it returns the original value, so a bad date would reach <code>setValue</code> as a string and fail there. If the other system sends dates in a fixed format such as ISO, build the Date from its parts instead of relying on user preferences.
      </p>

      <H2>Numbers and amounts</H2>
      <p>
        Currency, integer, float and percent fields take numbers. Strip symbols and separators first:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that converts an amount string to a number before setValue">
        <code>{numberCode}</code>
      </pre>

      <H2>In CSV imports</H2>
      <p>
        Oracle documents several import errors with this message:
      </p>
      <DataTable
        label="Invalid Field Value errors in NetSuite CSV imports"
        headers={["Error", "Cause according to Oracle"]}
        rows={csvTable}
      />
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Dates:</strong> make the CSV date format match the one at Home &gt; Set Preferences for the person running the import, or change the preference. See Oracle&apos;s <a href={CSV_TRANSACTION} className={linkClass}>transaction import errors</a> and <a href={CSV_EVENTS} className={linkClass}>event import errors</a>.</li>
        <li><strong>Amounts:</strong> remove currency symbols from the column. Oracle&apos;s <a href={CSV_COST} className={linkClass}>Item Defined Cost page</a> also says to set the field&apos;s Currency with Symbol format to None on the mapping page.</li>
        <li><strong>Excel:</strong> Excel can turn text into dates when you reopen a CSV file. Oracle&apos;s <a href={CSV_GENERAL} className={linkClass}>general import errors page</a> shows how to keep the value as text.</li>
      </ul>

      <H2>Select fields and integrations</H2>
      <p>
        For a select field, the value is an internal ID that points to another record. If that ID is not valid for the field, NetSuite may report <Link href="/blogs/netsuite-invalid-key-or-ref" className={linkClass}>INVALID_KEY_OR_REF</Link> instead; that post covers how to test it. In Celigo flows, the same NetSuite message appears with Celigo&apos;s own causes, covered in <Link href="/blogs/celigo-invalid-field-value" className={linkClass}>Celigo Invalid Field Value errors</Link>.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><Link href="/blogs/netsuite-csv-import-errors" className={linkClass}>NetSuite CSV import errors</Link>: the common import messages and their fixes in one place.</li>
        <li><Link href="/blogs/netsuite-sss-missing-reqd-argument" className={linkClass}>SSS_MISSING_REQD_ARGUMENT</Link>: the value was empty or undefined.</li>
        <li><Link href="/blogs/netsuite-invalid-key-or-ref" className={linkClass}>INVALID_KEY_OR_REF</Link>: a reference field got an ID NetSuite will not accept.</li>
        <li><Link href="/blogs/netsuite-invalid-rcrd-type" className={linkClass}>INVALID_RCRD_TYPE</Link>: the record type itself is not valid.</li>
      </ul>
    </ArticleLayout>
  );
}
