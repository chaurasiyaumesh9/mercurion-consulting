import Link from "next/link";
import {
  ArticleLayout,
  Diagram,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("netsuite-invalid-rcrd-initialize");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERROR_CODES = `${ORACLE}/section_N3539978.html`;
const RECORD_CREATE = `${ORACLE}/section_4267258059.html`;
const RECORD_TRANSFORM = `${ORACLE}/section_4267258715.html`;
const N_RECORD = `${ORACLE}/section_4267255811.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const wrongCode = `// Can fail: memo is not an initialization default,
// and the customer ID is text from another system
record.create({
  type: record.Type.SALES_ORDER,
  defaultValues: { entity: 'CUST-1001', memo: 'Web order' }
});`;

const rightCode = `// Works: only supported defaults, with internal IDs
const so = record.create({
  type: record.Type.SALES_ORDER,
  isDynamic: true,
  defaultValues: { entity: 107, subsidiary: 1 }
});

// Everything else is set after the record is created
so.setValue({ fieldId: 'memo', value: 'Web order' });`;

const faqs = [
  {
    question: "What does INVALID_RCRD_INITIALIZE mean in NetSuite?",
    answer:
      "A value passed when the record was being created or initialized was not accepted. Oracle's message is 'You have entered an invalid default value for this record initialize operation.'",
  },
  {
    question: "What can I put in defaultValues in record.create?",
    answer:
      "Only the default values NetSuite supports for that record type, listed on Oracle's N/record Default Values page. Oracle's own examples use entity and subsidiary on a sales order. Set other fields with setValue after creating the record.",
  },
  {
    question: "Does INVALID_RCRD_INITIALIZE also happen with record.transform?",
    answer:
      "It can. record.transform and record.copy also accept defaultValues, so check the override values and that the source record can be transformed into that type.",
  },
  {
    question: "How do I find the bad value?",
    answer:
      "Log the defaultValues object right before the call. Then try creating the record with no defaults, and add them back one at a time until the error returns.",
  },
];

export default function InvalidRcrdInitializePost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Record creation still failing?"
      ctaText="Send us the error and the script. We fix the defaults and check the rest of the record logic."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">INVALID_RCRD_INITIALIZE</code> means a default value passed while creating a record was not accepted, usually in <code>defaultValues</code> of <code>record.create</code>, <code>record.copy</code> or <code>record.transform</code>. Check that the field is a supported default for that record type, and that its value is a valid internal ID for this account. Set everything else with <code>setValue</code> after the record is created.
      </p>

      <H2>What Oracle says</H2>
      <p>
        Oracle&apos;s <a href={ERROR_CODES} className={linkClass}>error code list</a>: &quot;You have entered an invalid default value for this record initialize operation.&quot; The <a href={RECORD_CREATE} className={linkClass}>record.create</a> reference describes <code>defaultValues</code> as name-value pairs of default values for the new record, and points to the N/record Default Values page for what each record type supports.
      </p>

      <H2>What to check</H2>
      <Diagram
        name="netsuite-invalid-rcrd-initialize-fix"
        alt="INVALID_RCRD_INITIALIZE: what to check. If the default names a field the record does not take, check N/record Default Values for that type. If the value is an internal ID, check it exists, is active and fits the subsidiary. If the value comes from a variable, log it. If a transform or copy sets defaults, check the source record and the override values. If you are not sure a default is needed, create the record first, then setValue."
        caption="What to check for INVALID_RCRD_INITIALIZE. Based on Oracle's N/record pages."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1124 }}
      />

      <H2>Cause 1: a field that is not an initialization default</H2>
      <p>
        <code>defaultValues</code> is not a general way to fill in fields. It is for the values NetSuite uses to set up a new record, such as the customer on a sales order, which changes the form, currency and other defaults. Oracle&apos;s examples use <code>entity</code> and <code>subsidiary</code>. Put any other field in <code>setValue</code> after the record exists:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Defaults that can fail">
        <code>{wrongCode}</code>
      </pre>
      <pre className={codeClass} tabIndex={0} aria-label="Defaults that work">
        <code>{rightCode}</code>
      </pre>

      <H2>Cause 2: the value is not a valid internal ID</H2>
      <p>
        Defaults such as <code>entity</code> take NetSuite internal IDs, not names or IDs from another system. Check that the record exists in this account (sandbox IDs often differ from production), that it is not inactive, and that it belongs to a subsidiary the new record can use.
      </p>

      <H2>Cause 3: transform and copy</H2>
      <p>
        <a href={RECORD_TRANSFORM} className={linkClass}>record.transform</a> and record.copy also take <code>defaultValues</code>. Oracle&apos;s transform example overrides the bill date when an invoice is made from a sales order. If the error appears there, check the override values and that the source record is in a state that can be transformed, for example a sales order that is not already fully billed.
      </p>

      <H2>How to find the bad value fast</H2>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Log the <code>defaultValues</code> object right before the call.</li>
        <li>Create the record with no defaults. If that works, add them back one at a time.</li>
        <li>For each ID, open the record in NetSuite with that internal ID to confirm it exists and is active.</li>
      </ol>
      <p>
        See the <a href={N_RECORD} className={linkClass}>N/record module</a> overview for the other ways to create and change records.
      </p>

      <H2>Related errors</H2>
      <ul className="[overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-invalid-fld-value" className={linkClass}>INVALID_FLD_VALUE</Link>: NetSuite would not accept a field value.</li>
        <li><Link href="/blogs/netsuite-invalid-key-or-ref" className={linkClass}>INVALID_KEY_OR_REF</Link>: a reference value NetSuite does not accept.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link> we have written about.</li>
      </ul>
    </ArticleLayout>
  );
}
