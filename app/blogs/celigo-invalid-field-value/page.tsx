import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("celigo-invalid-field-value");

export const metadata = getPostMetadata(post);

const DOCS = "https://docs.celigo.com/hc/en-us/articles";
const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[15px] leading-relaxed";

const causeTable = [
  ["Text sent to an internal ID field", "\"US\" mapped to Address: Country (Internal ID)", "Send the internal ID, or map to the name field with a lookup"],
  ["Date NetSuite cannot read", "NaN/NaN/NaN for trandate", "Set the date format and time zone on the mapping"],
  ["Value too short or too long", "\"June\" for Phone", "Clean the value in the source system or in the mapping"],
  ["Wrong data type", "A word sent to a true or false field", "Send the type the field expects"],
  ["Value that does not exist in NetSuite", "A shipping method or price level name with no match", "Add the value in NetSuite, or map it to one that exists"],
];

const faqs = [
  {
    question: "What does \"You have entered an Invalid Field Value\" mean?",
    answer:
      "It is NetSuite's INVALID_FLD_VALUE error. NetSuite refused the value for one field. The message names both the value and the field, so it tells you exactly where to look.",
  },
  {
    question: "Why does Celigo show \"Failed to create, update/transform record because null\"?",
    answer:
      "Sometimes NetSuite does not return a clear reason. Celigo's message then lists possible causes, including an invalid field value. Unmap fields one at a time, or check the request and response, to find the field.",
  },
  {
    question: "Should I map to the internal ID or the name?",
    answer:
      "Either works if the value matches. An internal ID field needs the NetSuite ID. A name field needs the exact name used in your account. A value-to-value lookup in the mapping can convert the incoming value.",
  },
  {
    question: "Will retrying fix this error?",
    answer:
      "No. The same value fails again. Fix the value in the source system or fix the mapping, then retry the record.",
  },
];

export default function CeligoInvalidFieldValuePost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Still getting Invalid Field Value errors?"
      ctaText="We check the mappings and the NetSuite fields behind them, fix what is sent, and make the flow handle the next odd value."
      ctaButton="Send us the error"
      service={{
        href: "/services/celigo-netsuite-integration",
        label: "Celigo integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> &quot;You have entered an Invalid Field Value&quot; means NetSuite refused the value Celigo sent for one field. The message names the value and the field. Most often the value is text where NetSuite expects an internal ID, a date in the wrong format, or a value that does not exist in your account. Fix the mapping or the source data, then retry.
      </p>

      <H2>What the error looks like</H2>
      <p>
        In NetSuite&apos;s list of <a href={`${ORACLE}/section_N3539978.html`} className={linkClass}>error status codes</a>, this is <code>INVALID_FLD_VALUE</code>: &quot;You have entered an Invalid Field Value {"{1}"} for the following field: {"{2}"}&quot;. The first gap is the value, the second is the field. A real example from Celigo&apos;s help:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Example of the Invalid Field Value error in Celigo">
        <code>{`Failed to create, update/transform record because You have
entered an Invalid Field Value NaN/NaN/NaN for the following
field: trandate`}</code>
      </pre>
      <p>
        So the first step is simple: read which field is named, and what value was sent.
      </p>

      <H2>Common causes and fixes</H2>
      <DataTable
        label="Common causes of the Invalid Field Value error in Celigo"
        headers={["Cause", "Example", "Fix"]}
        rows={causeTable}
        cardsOnPhone
      />

      <H2>Text sent to an internal ID field</H2>
      <p>
        This is the most common case. Many NetSuite fields, such as country, state, subsidiary, location or shipping method, point to a list. In a <a href="https://connective.celigo.com/t/customer-netsuite-import-error/337" className={linkClass}>Celigo community thread</a>, a customer import failed because &quot;US&quot; was mapped to <strong>Address: Country (Internal ID)</strong>. That field expects an ID, not a country code.
      </p>
      <p>
        Celigo&apos;s answer gives two options. Map to the name field instead, or keep the ID field and use a <strong>static value to value</strong> mapping, found under the mapping&apos;s settings, to turn &quot;US&quot; into the value NetSuite expects. The name field can still fail if your account expects &quot;United States&quot; rather than &quot;US&quot;, so check what NetSuite actually uses.
      </p>

      <H2>Dates NetSuite cannot read</H2>
      <p>
        A value like <code>NaN/NaN/NaN</code> means the date could not be read before it reached NetSuite. In Celigo&apos;s <a href={`${DOCS}/14542475614235-Troubleshoot-Square-NetSuite-sync-errors`} className={linkClass}>Square example</a>, the fix was to open the date mapping, set the date format of the incoming value, and set the right time zone. Without the time zone, an order placed late in the evening can land on the wrong day in NetSuite.
      </p>

      <H2>Values NetSuite does not accept</H2>
      <p>
        Some fields check the value itself. In Celigo&apos;s <a href={`${DOCS}/115000373631-Magento-Order-Import-Error-Code-INVALID-FLD-VALUE`} className={linkClass}>Magento example</a>, an order failed with &quot;Invalid Field Value June for the following field: Phone&quot;, because NetSuite expects at least 7 digits in the phone field. The customer had typed a name into the phone box.
      </p>
      <p>
        Fix the record in the source system and retry. If it happens often, clean the value in the mapping, or leave the field empty when it is not valid, so one bad entry does not stop the order.
      </p>

      <H2>When the error does not name a field</H2>
      <p>
        Sometimes Celigo shows &quot;Failed to create, update/transform record because null&quot;, with &quot;You might have specified an invalid field value&quot; as one possible reason. NetSuite gave no clear answer. In that case:
      </p>
      <ol>
        <li>Open the <a href={`${DOCS}/4415332748699-Review-request-and-response-errors-in-NetSuite`} className={linkClass}>request and response</a> from the Actions menu on the error.</li>
        <li>Unmap fields one at a time in a test, as the person in the community thread did, until the import works. The last field you removed is the problem.</li>
        <li>Check the user event scripts on that record type. Celigo&apos;s product team also suggests checking scripts when this message appears.</li>
      </ol>

      <H2>A related error: Invalid reference key</H2>
      <p>
        NetSuite has a close cousin, <code>INVALID_KEY_OR_REF</code>, with messages like &quot;Invalid {"{1}"} reference key {"{2}"}&quot;. It usually means the ID you sent does not exist, or the connection&apos;s role cannot see it. Check that the record exists in the account the flow points to. Sandbox and production IDs are often different, so mappings copied from one to the other are a common cause. We explain it in detail in <Link href="/blogs/netsuite-invalid-key-or-ref" className={linkClass}>INVALID_KEY_OR_REF in NetSuite</Link>.
      </p>

      <H2>How to stop it coming back</H2>
      <ul>
        <li>Keep lookup tables for values that differ between systems, such as countries, states and shipping methods.</li>
        <li>Set the format and time zone on every date mapping.</li>
        <li>Ask your team to tell you before they rename or remove a list value in NetSuite that a flow uses.</li>
        <li>Add simple checks in the source system, such as a required phone format.</li>
      </ul>

      <H2>When you need a developer</H2>
      <ul>
        <li>The error names a custom field and nobody knows where its value comes from.</li>
        <li>The value needs logic, not just a lookup, for example a different location per warehouse and item.</li>
        <li>The error says &quot;because null&quot; and unmapping fields does not show the cause.</li>
        <li>A NetSuite script changes or checks the field during the save.</li>
      </ul>

      <H2>Related reading</H2>
      <p>
        For other errors, see <Link href="/blogs/celigo-netsuite-errors" className={linkClass}>Common Celigo NetSuite Errors and How to Fix Them</Link>. If the connection itself fails, see <Link href="/blogs/celigo-invalid-login-attempt" className={linkClass}>how to fix Celigo Invalid login attempt</Link>. For the same error in SuiteScript and CSV imports, see <Link href="/blogs/netsuite-invalid-fld-value" className={linkClass}>INVALID_FLD_VALUE in NetSuite</Link>.
      </p>
    </ArticleLayout>
  );
}
