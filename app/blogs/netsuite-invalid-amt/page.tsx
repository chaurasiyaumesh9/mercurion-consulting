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

const post = getBlogPost("netsuite-invalid-amt");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const APPLYING = `${ORACLE}/section_N1288824.html`;
const PAYMENT_RECORD = `${ORACLE}/section_N3193748.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const messages = [
  ["Amount applied greater than total payments and credits", "The apply lines add up to more than the payment plus the credits used."],
  ["Foreign currency transactions that use Revenue Commitments cannot have a non-discount line with a negative amount. Please use a non-posting discount item instead.", "A negative line on a foreign currency transaction with Revenue Commitments."],
  ["Amount Error (credit) Insufficient Funds (debit). Transaction amount is 0 or too long. Re-submit transaction with a valid amount.", "A card processor rejected the amount."],
  ["No Action Taken (credit) PIN entry necessary (debit). Reversal amount larger then original amount. …", "A card refund or reversal is larger than the original charge."],
  ["Base and consumer amounts are inconsistent with the FX rate. Correct provided amounts.", "The two currency amounts sent do not match the exchange rate."],
];

const applyCode = `// Apply a payment only up to what is still due
const pay = record.transform({
  fromType: record.Type.INVOICE, fromId: invoiceId,
  toType: record.Type.CUSTOMER_PAYMENT, isDynamic: true,
});
pay.setValue({ fieldId: 'payment', value: amountReceived });

const n = pay.getLineCount({ sublistId: 'apply' });
let left = amountReceived;
for (let i = 0; i < n; i++) {
  pay.selectLine({ sublistId: 'apply', line: i });
  const isTarget = pay.getCurrentSublistValue({ sublistId: 'apply', fieldId: 'internalid' }) == invoiceId;
  const due = pay.getCurrentSublistValue({ sublistId: 'apply', fieldId: 'due' });
  const amt = isTarget ? Math.min(due, left) : 0;
  pay.setCurrentSublistValue({ sublistId: 'apply', fieldId: 'apply', value: amt > 0 });
  if (amt > 0) pay.setCurrentSublistValue({ sublistId: 'apply', fieldId: 'amount', value: amt });
  pay.commitLine({ sublistId: 'apply' });
  left -= amt;
}
pay.save();`;

const faqs = [
  {
    question: "What does “Amount applied greater than total payments and credits” mean?",
    answer:
      "On a customer payment, the amounts on the Apply subtab add up to more than the payment amount plus any credits applied. Oracle lists the message under INVALID_AMT. Lower the applied amounts, or raise the payment amount.",
  },
  {
    question: "Why does my integration get INVALID_AMT on payments?",
    answer:
      "Typical causes are applying the full payment to an invoice that is already partly paid, or applying to several invoices without checking the total. Read the amount due on each apply line first, and apply no more than that.",
  },
  {
    question: "What happens if the customer paid more than they owe?",
    answer:
      "Oracle's customer payment page says that if a payment is larger than the amount owed, a customer deposit is created for the rest. So leave the extra unapplied instead of applying it to an invoice.",
  },
  {
    question: "What do the card messages under INVALID_AMT mean?",
    answer:
      "Some INVALID_AMT messages come from card processing, such as an amount that is 0 or too long, or a reversal larger than the original charge. Check the amount sent to the gateway and the original transaction.",
  },
];

export default function InvalidAmtPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Payment sync failing on amounts?"
      ctaText="Send us the error and how payments reach NetSuite. We fix how the integration applies payments and credits so they save the first time."
      ctaButton="Send us the error"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> INVALID_AMT most often reads &quot;Amount applied greater than total payments and credits&quot;: on a customer payment, the applied amounts add up to more than the payment plus credits. Apply no more than each invoice&apos;s amount due, keep the total within the payment, and leave any extra unapplied so NetSuite creates a customer deposit.
      </p>

      <Diagram
        name="invalid-amt-fixes"
        alt="INVALID_AMT: what the amount problem is. Amount applied greater than total payments and credits: apply no more than the payment plus credits. Integration applies to an invoice already paid: read the amount due before you apply. Payment larger than what is owed: leave the rest unapplied, NetSuite makes a deposit. Card processor message: read the gateway reason and resend a valid amount. Base and consumer amounts don't match the FX rate: send amounts that match the exchange rate."
        caption="Most cases are about the Apply subtab. Based on Oracle's error list and customer payment pages."
        desktop={{ width: 800, height: 689 }}
        mobile={{ width: 360, height: 1187 }}
      />

      <H2>What Oracle says</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error status codes</a> list has these messages for INVALID_AMT:
      </p>
      <DataTable
        label="INVALID_AMT messages in Oracle's error list and what each means"
        headers={["Oracle's message", "What it means"]}
        rows={messages}
        cardsOnPhone
      />

      <H2>How payments are applied</H2>
      <p>
        On <a href={APPLYING} className={linkClass}>Applying a Payment on the Customer Payment Page</a>, Oracle says you can enter the payment amount and tick Auto Apply, or tick invoices yourself, and that you can check only the invoices the payment amount can cover. If the payment is larger than what is owed, a customer deposit is created for the rest.
      </p>
      <p>
        In SuiteScript and web services the same rules apply to the <a href={PAYMENT_RECORD} className={linkClass}>customer payment record</a>&apos;s apply sublist. Oracle notes the Amt. Due field may show as Amount Remaining.
      </p>

      <H2>Fix it in a script or integration</H2>
      <p>Read what is still due on each line, apply only up to that, and keep the total within the payment:</p>
      <pre className={codeClass} tabIndex={0} aria-label="Script that applies a customer payment only up to the amount due">
        <code>{applyCode}</code>
      </pre>
      <ul className="list-disc pl-6 space-y-2">
        <li>Do not apply the same payment twice when a sync retries.</li>
        <li>When credits are applied too, count them in the total.</li>
        <li>Round amounts to the currency precision.</li>
      </ul>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-trans-unbalncd" className={linkClass}>TRANS_UNBALNCD</Link>: the transaction&apos;s debits and credits do not add up.</li>
        <li><Link href="/blogs/netsuite-rcrd-has-been-changed" className={linkClass}>RCRD_HAS_BEEN_CHANGED</Link>: the invoice changed while you were saving.</li>
        <li><Link href="/blogs/stripe-netsuite-integration" className={linkClass}>Stripe and NetSuite integration</Link>: how payments reach NetSuite.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link>, with a search box.</li>
      </ul>
    </ArticleLayout>
  );
}
