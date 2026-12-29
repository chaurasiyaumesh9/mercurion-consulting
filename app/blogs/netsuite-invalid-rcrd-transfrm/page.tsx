import Link from "next/link";
import {
  ArticleLayout,
  Diagram,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("netsuite-invalid-rcrd-transfrm");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERROR_CODES = `${ORACLE}/section_N3539978.html`;
const TRANSFORM = `${ORACLE}/section_4267258715.html`;
const RECORDS_BROWSER = `${ORACLE}/chapter_N3169369.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const wrongCode = `// Fails: a pair that is not in the supported list
record.transform({
  fromType: record.Type.INVOICE,
  fromId: 456,
  toType: record.Type.ITEM_FULFILLMENT
});`;

const rightCode = `// Works: sales order to item fulfillment is a supported pair
const fulfillment = record.transform({
  fromType: record.Type.SALES_ORDER,
  fromId: 123,
  toType: record.Type.ITEM_FULFILLMENT
});

// Set extra fields after the transform, not in defaultValues
fulfillment.setValue({ fieldId: 'memo', value: 'Shipped from warehouse 2' });
fulfillment.save();`;

const faqs = [
  {
    question: "What does INVALID_RCRD_TRANSFRM mean in NetSuite?",
    answer:
      "The record transformation you asked for is not allowed, or one of its default values is not valid. Oracle's error list has three messages for it.",
  },
  {
    question: "Where is the list of supported transformations?",
    answer:
      "On Oracle's record.transform page, in the Supported Transformation Types table. The SuiteScript Records Browser also lists the transformations each record supports.",
  },
  {
    question: "Can I transform a sales order into an invoice?",
    answer:
      "Yes. Sales order to invoice and sales order to item fulfillment are both in Oracle's list of supported transformation types.",
  },
  {
    question: "What is the difference from INVALID_INITIALIZE_REF?",
    answer:
      "INVALID_RCRD_TRANSFRM is about the transformation itself. INVALID_INITIALIZE_REF means the transformation is fine, but the source record cannot be used, for example an order that is already billed.",
  },
];

export default function InvalidRcrdTransfrmPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Transform still failing?"
      ctaText="Send us the error and the script. We check the transformation, its default values and the source record."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">INVALID_RCRD_TRANSFRM</code> means NetSuite would not run the <code>record.transform</code> you asked for. Either the pair of record types is not supported, the types are not valid, or a value in <code>defaultValues</code> is not accepted. Check the pair in Oracle&apos;s Supported Transformation Types table, then remove <code>defaultValues</code> and set those fields after the transform.
      </p>

      <H2>What Oracle says</H2>
      <p>Oracle&apos;s <a href={ERROR_CODES} className={linkClass}>error code list</a> has three messages for this code:</p>
      <ul>
        <li>&quot;That type of record transformation is not allowed. Please see the documentation for a list of supported transformation types.&quot;</li>
        <li>&quot;That is not a valid record transformation.&quot;</li>
        <li>&quot;You have entered an invalid default value for this record transformation operation.&quot;</li>
      </ul>
      <p>
        The <a href={TRANSFORM} className={linkClass}>record.transform</a> page holds the Supported Transformation Types table. For example, a sales order can become an invoice, a cash sale, an item fulfillment or a return authorization.
      </p>

      <H2>What to check</H2>
      <Diagram
        name="netsuite-invalid-rcrd-transfrm-fix"
        alt="INVALID_RCRD_TRANSFRM: what to check. If the message says that type of record transformation is not allowed, check the pair in Supported Transformation Types. If it says that is not a valid record transformation, check the fromType and toType values. If it says invalid default value for this transformation, remove defaultValues, then add them back one at a time. If the pair is supported but still fails, check the source is open and not already billed. If you only need the new record's fields, transform first, then setValue."
        caption="What to check for INVALID_RCRD_TRANSFRM. Based on Oracle's error code list and record.transform page."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1143 }}
      />

      <H2>Cause 1: the pair is not supported</H2>
      <pre className={codeClass} tabIndex={0} aria-label="An unsupported transform">
        <code>{wrongCode}</code>
      </pre>
      <pre className={codeClass} tabIndex={0} aria-label="A supported transform">
        <code>{rightCode}</code>
      </pre>
      <p>
        If the pair you need is not in the table, there is usually another path, such as transforming from the original order instead of from the invoice. The <a href={RECORDS_BROWSER} className={linkClass}>SuiteScript Records Browser</a> also lists the transformations each record supports.
      </p>

      <H2>Cause 2: a default value is not accepted</H2>
      <p>
        <code>defaultValues</code> is for the few values NetSuite needs while it builds the new record, not for normal fields. When the message names a default value, remove the whole <code>defaultValues</code> object, check the transform works, then add the values back one at a time. Fields such as memo or dates can be set with <code>setValue</code> after the transform.
      </p>

      <H2>Cause 3: the types are wrong</H2>
      <p>
        Use the <code>record.Type</code> enum instead of typed strings, so a spelling mistake cannot slip in. Custom transaction types need their own type IDs; check them in the Records Browser or on the transaction type record.
      </p>

      <H2>Related errors</H2>
      <ul className="[overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-invalid-initialize-ref" className={linkClass}>INVALID_INITIALIZE_REF</Link>: the transform is allowed, but the source record cannot be used.</li>
        <li><Link href="/blogs/netsuite-invalid-rcrd-initialize" className={linkClass}>INVALID_RCRD_INITIALIZE</Link>: a default value used to create a record was not accepted.</li>
        <li><Link href="/blogs/netsuite-invalid-rcrd-type" className={linkClass}>INVALID_RCRD_TYPE</Link>: NetSuite did not accept the record type.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link> we have written about.</li>
      </ul>
    </ArticleLayout>
  );
}
