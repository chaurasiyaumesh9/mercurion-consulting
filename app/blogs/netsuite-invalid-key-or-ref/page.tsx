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

const post = getBlogPost("netsuite-invalid-key-or-ref");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const SET_VALUE = `${ORACLE}/section_4273155868.html`;
const SET_TEXT = `${ORACLE}/section_4273157034.html`;
const CSV_ITEM = `${ORACLE}/section_1534426643.html`;
const CSV_ACCOUNT = `${ORACLE}/section_1534428980.html`;
const CSV_PARENT = `${ORACLE}/section_1534429813.html`;
const CONNECTOR_ACCOUNT = `${ORACLE}/section_163782016300.html`;
const CONNECTOR_PAYMENT = `${ORACLE}/section_162997079245.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const messageTable = [
  ["The specified key is invalid.", "A key or ID was not accepted"],
  ["Invalid {field} reference key {value}.", "The field and the value it rejected"],
  ["Invalid {field} reference key {value} for {field} {value}.", "The value is not valid together with another field on the record"],
];

const checksTable = [
  ["The ID does not exist here", "Sandbox and production IDs differ, or the record was deleted"],
  ["Text was sent instead of an ID", "A name like “Net 30” passed to setValue on a select field"],
  ["The value is not an option on this record", "It is missing from the field’s dropdown when you open the same record in the UI"],
  ["The value depends on another field", "The message ends with “for {field} {value}”: check that other field too"],
];

const csvTable = [
  ["Invalid Item Reference Key", "Related items: the Name reference type was used with an ID, a wrong name, or an item that has a Web Store Display Name"],
  ["Invalid assetaccount or cogsaccount reference key", "The account is not in the format NetSuite uses, or the reference type should be Internal ID"],
  ["Invalid parent reference key", "The parent item is a different item type from the items you import"],
];

const idCode = `// setValue on a select field expects the internal ID
rec.setValue({ fieldId: 'terms', value: 2 });

// To set it by the text the user sees, use setText
rec.setText({ fieldId: 'terms', text: 'Net 30' });`;

const logCode = `const fieldId = 'paymentmethod';
const value = order.paymentMethodId;
log.debug('Setting ' + fieldId, value);

try {
  rec.setValue({ fieldId, value });
  rec.save();
} catch (e) {
  if (e.name === 'INVALID_KEY_OR_REF') {
    log.error('Value not valid for ' + fieldId, value + ': ' + e.message);
  }
  throw e;
}`;

const faqs = [
  {
    question: "What does INVALID_KEY_OR_REF mean in NetSuite?",
    answer:
      "NetSuite did not accept the value you set in a reference field, such as a select field that points to another record. The message usually names the field and the value, for example “Invalid paymentmethod reference key 7”.",
  },
  {
    question: "The record exists. Why do I still get INVALID_KEY_OR_REF?",
    answer:
      "Existing is not enough. The value must also be one the field allows on this record. Oracle's advice for NetSuite Connector applies to scripts too: open the same record in the UI with the same details and check whether the value appears in the field's dropdown.",
  },
  {
    question: "Should I use setValue or setText for a select field?",
    answer:
      "setValue takes the internal ID. setText sets the field by its text, the name you see in the UI. Sending a name to setValue is a common cause of this error.",
  },
  {
    question: "How do I fix INVALID_KEY_OR_REF in a CSV import?",
    answer:
      "On the Field Mapping page, check the reference type for the field: Internal ID or Name. If you use names, they must match the format NetSuite shows on the record, for example the full parent and child account path.",
  },
  {
    question: "Is INVALID_KEY_OR_REF the same as Invalid Field Value?",
    answer:
      "They are close. Both mean NetSuite would not accept a value. INVALID_KEY_OR_REF is about reference keys, the IDs that point to other records. In both cases, the field name in the message tells you where to look.",
  },
];

export default function InvalidKeyOrRefPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Script, import or integration failing on INVALID_KEY_OR_REF?"
      ctaText="Send us the full message and where the value comes from. We find why NetSuite rejects it and fix the script, mapping or data."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">INVALID_KEY_OR_REF</code> means NetSuite did not accept the value in a reference field, such as a customer, item, account or payment method. Read the field and value in the message, then check that the ID exists in this account, that you sent an internal ID and not a name, and that the value is one the field allows on this record.
      </p>

      <Diagram
        name="invalid-key-or-ref-fixes"
        alt="INVALID_KEY_OR_REF: where to look. The ID does not exist in this account: look the value up per account, not hard-coded. A name or text was sent as the value: send the internal ID, or use setText. The value is missing from the field's dropdown: fix the record it points to, then retry. CSV import fails on a reference: pick the right reference type in field mapping. A connector sync fails: map a valid value in the connector."
        caption="Start with the field name and value in the message. Based on Oracle's CSV import, NetSuite Connector and N/record pages."
        desktop={{ width: 800, height: 622 }}
        mobile={{ width: 360, height: 1098 }}
      />

      <H2>The messages you may see</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>SuiteScript error list</a> has three forms of this error:
      </p>
      <DataTable
        label="Forms of the INVALID_KEY_OR_REF message in NetSuite"
        headers={["Message", "What it tells you"]}
        rows={messageTable}
      />
      <p>
        The middle form is the one most people see, for example <code className="[overflow-wrap:anywhere]">Invalid paymentmethod reference key 7</code>. The field is <code>paymentmethod</code> and <code>7</code> is the value NetSuite rejected. According to Oracle&apos;s <a href={CONNECTOR_PAYMENT} className={linkClass}>NetSuite Connector page</a>, that number is the internal ID of the record in NetSuite.
      </p>

      <H2>What to check</H2>
      <DataTable
        label="What to check when NetSuite returns INVALID_KEY_OR_REF"
        headers={["Check", "What it looks like"]}
        rows={checksTable}
      />

      <H2>Test it in the UI first</H2>
      <p>
        The quickest test comes from Oracle&apos;s own troubleshooting steps for NetSuite Connector. Create the same record by hand in NetSuite with the same customer, subsidiary, items and other key fields, then open the dropdown for the failing field.
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>The value is not in the dropdown:</strong> NetSuite will reject it from a script too. Fix the record it points to, or send a different value.</li>
        <li><strong>The value is there and the record saves:</strong> the problem is in what the script or integration sends. Log the field and value just before the save.</li>
      </ul>
      <p>
        To match the number in the message to a record, turn on the Show Internal IDs preference. For payment methods, Oracle also suggests editing the referenced record and saving it with no changes. If NetSuite asks for missing details at that point, add them and try again.
      </p>

      <H2>In SuiteScript: internal ID or text</H2>
      <p>
        <a href={SET_VALUE} className={linkClass}>Record.setValue</a> sets a select field by its internal ID. <a href={SET_TEXT} className={linkClass}>Record.setText</a> sets it by the text you see in the UI. Passing a name to <code>setValue</code> sends the wrong kind of key:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that sets a select field by internal ID or by text">
        <code>{idCode}</code>
      </pre>
      <p>
        Hard-coded IDs cause the same error after a deployment, because internal IDs are not the same in sandbox and production. Put them in script parameters set per account, or look them up by a stable value.
      </p>
      <p>
        When the value comes from data, log it with the field name before you save, so the log shows what NetSuite rejected:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that logs the field and value when INVALID_KEY_OR_REF is thrown">
        <code>{logCode}</code>
      </pre>

      <H2>In CSV imports</H2>
      <p>
        Oracle documents several import errors of this kind for items:
      </p>
      <DataTable
        label="INVALID_KEY_OR_REF style errors in NetSuite item CSV imports"
        headers={["Error", "Cause according to Oracle"]}
        rows={csvTable}
      />
      <p>
        The fix is usually on the Field Mapping page: click the edit icon beside the field and choose the right reference type, Internal ID or Name. See Oracle&apos;s pages for <a href={CSV_ITEM} className={linkClass}>related items</a>, <a href={CSV_ACCOUNT} className={linkClass}>asset and COGS accounts</a> and <a href={CSV_PARENT} className={linkClass}>parent items</a>.
      </p>

      <H2>In integrations</H2>
      <p>
        For NetSuite Connector, Oracle covers <a href={CONNECTOR_ACCOUNT} className={linkClass}>invalid account</a> and <a href={CONNECTOR_PAYMENT} className={linkClass}>invalid payment method</a> errors. An account can also come from the original order, for example on a refund, so the fix is to map a valid value in the connector. The same idea applies to other tools: find which mapping sends the field, then send a value NetSuite allows. For Celigo, see our post on <Link href="/blogs/celigo-invalid-field-value" className={linkClass}>Invalid Field Value errors</Link>.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><Link href="/blogs/netsuite-transaction-subsidiary-not-valid" className={linkClass}>Transaction subsidiary is not valid</Link>: the record is not shared with the transaction&apos;s subsidiary.</li>
        <li><Link href="/blogs/netsuite-csv-import-errors" className={linkClass}>NetSuite CSV import errors</Link>: the common import messages and their fixes in one place.</li>
        <li><Link href="/blogs/netsuite-rcrd-dsnt-exist" className={linkClass}>RCRD_DSNT_EXIST</Link>: the record you load is not found for that type.</li>
        <li><Link href="/blogs/netsuite-sss-record-type-mismatch" className={linkClass}>SSS_RECORD_TYPE_MISMATCH</Link>: the record exists, but it is a different type.</li>
        <li><Link href="/blogs/netsuite-invalid-fld-value" className={linkClass}>INVALID_FLD_VALUE</Link>: a value has the wrong type or format for its field.</li>
        <li><Link href="/blogs/netsuite-insufficient-permission" className={linkClass}>INSUFFICIENT_PERMISSION</Link>: the role cannot use that record.</li>
      </ul>
    </ArticleLayout>
  );
}
