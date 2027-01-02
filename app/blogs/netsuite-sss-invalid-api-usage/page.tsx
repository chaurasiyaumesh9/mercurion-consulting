import Link from "next/link";
import {
  ArticleLayout,
  Diagram,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("netsuite-sss-invalid-api-usage");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const MODES = `${ORACLE}/section_1524156901.html`;
const GET_TEXT = `${ORACLE}/section_4273156769.html`;
const GET_VALUE = `${ORACLE}/section_4273154686.html`;
const GET_SUBLIST_VALUE = `${ORACLE}/section_4273166148.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const ueWrong = `// beforeSubmit on CREATE: fails with SSS_INVALID_API_USAGE
const rec = context.newRecord;               // always standard mode
const terms = rec.getText({ fieldId: 'terms' });`;

const ueRight = `// Works: read the internal ID instead of the text
const termsId = rec.getValue({ fieldId: 'terms' });

// Or look the text up when you really need it
const name = search.lookupFields({
  type: search.Type.TERM, id: termsId, columns: ['name']
}).name;`;

const orderWrong = `// Loaded record: fails, getText after setValue on the same field
const so = record.load({ type: record.Type.SALES_ORDER, id: 123 });
so.setValue({ fieldId: 'location', value: 5 });
const loc = so.getText({ fieldId: 'location' });`;

const orderRight = `// Works: read the text first, then change the value
const oldLoc = so.getText({ fieldId: 'location' });
so.setValue({ fieldId: 'location', value: 5 });

// Or open the record in dynamic mode
const soDyn = record.load({ type: record.Type.SALES_ORDER, id: 123, isDynamic: true });`;

const faqs = [
  {
    question: "What does SSS_INVALID_API_USAGE mean in NetSuite?",
    answer:
      "A record method was called in an order that standard mode does not allow, such as getText on a field the script has not set yet. Oracle lists it on Record.getText, getValue and getSublistValue.",
  },
  {
    question: "Why does it happen in user event scripts?",
    answer:
      "Oracle says context.newRecord and context.oldRecord always use standard mode. You cannot switch them to dynamic mode, so the order of getText, setText and setValue matters.",
  },
  {
    question: "Does dynamic mode fix SSS_INVALID_API_USAGE?",
    answer:
      "For records you create, copy, load or transform yourself, yes in most cases: Oracle says getText works without limitation in dynamic mode. Set isDynamic: true. Dynamic mode also sources and validates fields as you set them, so test the rest of the script.",
  },
  {
    question: "Can I mix getValue and getText on the same field?",
    answer:
      "Not freely in standard mode. Oracle's getValue page lists SSS_INVALID_API_USAGE when you use setText or getText on a field and then getValue on the same field.",
  },
];

export default function InvalidApiUsagePost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Script still failing with SSS_INVALID_API_USAGE?"
      ctaText="Send us the error and the script. We fix the call order or the record mode, and check the rest of the script."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_INVALID_API_USAGE</code> means the script used a record method in an order that <strong>standard mode</strong> does not allow. The usual case is <code>getText</code> on a field the script has not set yet, often on <code>context.newRecord</code> in a user event. Use <code>getValue</code> instead, read the text before you change the value, or open the record with <code>isDynamic: true</code>.
      </p>

      <H2>What Oracle says</H2>
      <p>
        Oracle&apos;s page on <a href={MODES} className={linkClass}>standard and dynamic record modes</a> says <code>record.create</code>, <code>copy</code>, <code>load</code> and <code>transform</code> use standard mode by default, and that <code>context.newRecord</code> and <code>context.oldRecord</code> in user event scripts always do. The error tables on <a href={GET_TEXT} className={linkClass}>Record.getText</a>, <a href={GET_VALUE} className={linkClass}>Record.getValue</a> and <a href={GET_SUBLIST_VALUE} className={linkClass}>Record.getSublistValue</a> list the cases:
      </p>
      <ul>
        <li>On a new or transformed record, <code>getText</code> without first calling <code>setText</code> on the same field.</li>
        <li>On a loaded or copied record, <code>setValue</code> on a field and then <code>getText</code> on the same field.</li>
        <li><code>getValue</code> on a field where the script used <code>setText</code> or <code>getText</code>.</li>
        <li><code>getSublistValue</code> before <code>setSublistValue</code> in standard mode.</li>
      </ul>

      <H2>What to check</H2>
      <Diagram
        name="netsuite-sss-invalid-api-usage-fix"
        alt="SSS_INVALID_API_USAGE: what to check. If a user event reads getText on a new record, call setText first, or use getValue. If the script calls setValue, then getText on that field, read the text before you change the value. If getValue fails after setText or getText, use one style per field: value or text. If getSublistValue fails in standard mode, call setSublistValue first, or use dynamic mode. If you need UI-like behaviour, load or create the record with isDynamic: true."
        caption="What to check for SSS_INVALID_API_USAGE. Based on Oracle's N/record and record mode pages."
        desktop={{ width: 800, height: 622 }}
        mobile={{ width: 360, height: 1143 }}
      />

      <H2>Case 1: getText in a user event on create</H2>
      <p>This is the most common one. On create, the new record is in standard mode and you cannot change that:</p>
      <pre className={codeClass} tabIndex={0} aria-label="getText on a new record in a user event">
        <code>{ueWrong}</code>
      </pre>
      <pre className={codeClass} tabIndex={0} aria-label="Using getValue and a lookup instead">
        <code>{ueRight}</code>
      </pre>
      <p>The lookup costs governance units, so do it once, not inside a loop over lines.</p>

      <H2>Case 2: getText after setValue on a loaded record</H2>
      <pre className={codeClass} tabIndex={0} aria-label="getText after setValue">
        <code>{orderWrong}</code>
      </pre>
      <pre className={codeClass} tabIndex={0} aria-label="Reading the text first, or dynamic mode">
        <code>{orderRight}</code>
      </pre>
      <p>
        In dynamic mode the record behaves like the UI: fields source and validate as you set them. That fixes the error, but it can change values the rest of the script relies on, and setting sublist lines works differently. Test the whole script, not only the line that failed.
      </p>

      <H2>Case 3: mixing value and text on one field</H2>
      <p>
        In standard mode, pick one style per field. If you set a field with <code>setText</code>, read it with <code>getText</code>. If you work with internal IDs, use <code>setValue</code> and <code>getValue</code> throughout. Internal IDs are usually the safer choice, because display text can change.
      </p>

      <H2>Related errors</H2>
      <ul className="[overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-sss-invalid-sublist-operation" className={linkClass}>SSS_INVALID_SUBLIST_OPERATION</Link>: a sublist line that does not exist, or an action the sublist does not allow.</li>
        <li><Link href="/blogs/netsuite-sss-missing-reqd-argument" className={linkClass}>SSS_MISSING_REQD_ARGUMENT</Link>: a required argument such as fieldId is missing.</li>
        <li><Link href="/blogs/suitescript-2-0-vs-2-1" className={linkClass}>SuiteScript 2.0 vs 2.1</Link>: what changes when you move scripts to 2.1.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link> we have written about.</li>
        <li><Link href="/blogs/netsuite-failed-to-submit-job-request-1" className={linkClass}>FAILED_TO_SUBMIT_JOB_REQUEST_1</Link>: a script could not start a background job.</li>
      </ul>
    </ArticleLayout>
  );
}
