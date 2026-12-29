import Link from "next/link";
import {
  ArticleLayout,
  Diagram,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("netsuite-invalid-initialize-ref");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERROR_CODES = `${ORACLE}/section_N3539978.html`;
const TRANSFORM = `${ORACLE}/section_4267258715.html`;
const REST_TRANSFORM = `${ORACLE}/section_157901123882.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const checkCode = `// Check the order before you bill it
const so = search.lookupFields({
  type: search.Type.SALES_ORDER,
  id: orderId,
  columns: ['status']
});
const status = so.status && so.status[0] && so.status[0].value;
log.debug('Order status', status);

if (status === 'pendingBilling' || status === 'pendingBillingPartFulfilled') {
  const invoice = record.transform({
    fromType: record.Type.SALES_ORDER,
    fromId: orderId,
    toType: record.Type.INVOICE
  });
  invoice.save();
}`;

const faqs = [
  {
    question: "What does INVALID_INITIALIZE_REF mean in NetSuite?",
    answer:
      "NetSuite could not create a record from the source record you named. Oracle's message is 'You can not initialize {1}: invalid reference {2}', and other versions say the sales order is invalid, already billed or already closed.",
  },
  {
    question: "Why do I get it when I create an invoice from a sales order?",
    answer:
      "Oracle's error list gives two cases: the sales order ID is not valid, or the order is already billed or closed. Check the order's status before you transform it.",
  },
  {
    question: "Why does it happen on customer payments?",
    answer:
      "Oracle lists it when a customer payment is initialized with an invalid customer or invoice reference. Check that the invoice exists, belongs to that customer and is still open.",
  },
  {
    question: "Does it happen in Celigo and other integrations?",
    answer:
      "It can. Integrations that create invoices or payments from orders can hit it too, for example when they retry an order that was already billed.",
  },
];

export default function InvalidInitializeRefPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Invoices or payments still failing?"
      ctaText="Send us the error and the order. We check why the source record cannot be used and fix the script or flow that creates it."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">INVALID_INITIALIZE_REF</code> means NetSuite would not create a record from the source record you gave it, for example an invoice from a sales order that is already billed or closed, or a payment for an invoice that does not match. Check that the source ID exists, is the right type, and is still in a status that allows the next step.
      </p>

      <H2>What Oracle says</H2>
      <p>
        Oracle&apos;s <a href={ERROR_CODES} className={linkClass}>error code list</a> has several messages for this code:
      </p>
      <ul>
        <li>&quot;You can not initialize {"{1}"}: invalid reference {"{2}"}.&quot;</li>
        <li>&quot;You have an invalid sales order {"{1}"} or the order is already billed.&quot;</li>
        <li>&quot;You have an invalid sales order {"{1}"} or the order is already closed.&quot;</li>
        <li>&quot;Can not initialize customerPayment: invalid customer reference&quot; and &quot;invalid invoice reference&quot;.</li>
      </ul>
      <p>
        In SuiteScript the step that &quot;initializes&quot; a record from another is <a href={TRANSFORM} className={linkClass}>record.transform</a>, which Oracle describes as the way to create item fulfillments and invoices from orders. REST web services use the same <a href={REST_TRANSFORM} className={linkClass}>transform action</a>.
      </p>

      <H2>What to check</H2>
      <Diagram
        name="netsuite-invalid-initialize-ref-fix"
        alt="INVALID_INITIALIZE_REF: what to check. If the sales order is already billed, find the existing invoice and do not bill again. If the sales order is closed, find out why it closed before you bill it. If the source ID does not exist in this account, check the internal ID and its record type. If a customer payment names an invoice, check the invoice is this customer's and still open. If an integration retries an old order, check status before it transforms again."
        caption="What to check for INVALID_INITIALIZE_REF. Based on Oracle's error code list and record.transform page."
        desktop={{ width: 800, height: 599 }}
        mobile={{ width: 360, height: 1143 }}
      />

      <H2>Cause 1: the order is already billed or closed</H2>
      <p>
        This is the most common case: a script, workflow or integration tries to invoice an order that was invoiced already, often on a retry, or that someone closed. Read the status first and only transform orders that are waiting for billing:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Checking the order status before transforming">
        <code>{checkCode}</code>
      </pre>
      <p>Log the status values you see in your account before you rely on them, because which ones allow billing depends on your setup.</p>

      <H2>Cause 2: the ID is wrong for this account</H2>
      <p>
        An internal ID copied from a sandbox, a test or another subsidiary&apos;s data may not exist, or may belong to a different record type. Check the ID by opening the record, and pass the matching <code>fromType</code>.
      </p>

      <H2>Cause 3: payments that do not match the invoice</H2>
      <p>
        When a customer payment is created for an invoice, the invoice must exist and belong to the customer on the payment. Check the invoice&apos;s customer and status before you create the payment.
      </p>

      <H2>Related errors</H2>
      <ul className="[overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-invalid-rcrd-transfrm" className={linkClass}>INVALID_RCRD_TRANSFRM</Link>: the transformation itself, or one of its default values, is not allowed.</li>
        <li><Link href="/blogs/netsuite-invalid-rcrd-initialize" className={linkClass}>INVALID_RCRD_INITIALIZE</Link>: a default value used to create a record was not accepted.</li>
        <li><Link href="/blogs/netsuite-rcrd-dsnt-exist" className={linkClass}>RCRD_DSNT_EXIST</Link>: no record with that ID for that record type.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link> we have written about.</li>
      </ul>
    </ArticleLayout>
  );
}
