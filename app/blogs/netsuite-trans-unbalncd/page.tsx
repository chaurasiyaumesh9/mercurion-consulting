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

const post = getBlogPost("netsuite-trans-unbalncd");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const PRECISION = `${ORACLE}/section_N1397831.html`;
const JOURNALS = `${ORACLE}/section_N1468996.html`;
const CONNECTOR = `${ORACLE}/section_164017180964.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const messages = [
  ["The debits and credits are not balanced on this transaction because amounts entered include more decimal places than are supported for this currency. Please round off the amount of each line to a maximum of {1} decimal places.", "A line amount has too many decimals for the currency."],
  ["Transaction is not in balance! {1}", "Total debits and credits differ."],
  ["Transaction out of balance for {1} {2} total = {3}.", "The difference for one book, currency or segment."],
  ["Transaction was not in balance. Posting total = {1}", "What the posting lines add up to. It should be 0."],
  ["Transaction was not in balance. Total = {1}", "The same, as a total."],
];

const roundCode = `// Round every amount to the currency precision before you send it
const PRECISION = 2; // 0 for currencies such as JPY
const round = (n) => Number(Math.round(Number(n + 'e' + PRECISION)) + 'e-' + PRECISION);

const lines = order.lines.map((l) => ({
  item: l.itemId,
  quantity: l.qty,
  rate: round(l.price),
  amount: round(l.price * l.qty), // not the raw 19.9966 from the store
}));

// For a journal entry, check the totals before you save
const debit = round(je.lines.reduce((s, l) => s + (l.debit || 0), 0));
const credit = round(je.lines.reduce((s, l) => s + (l.credit || 0), 0));
if (debit !== credit) throw new Error('Out of balance by ' + round(debit - credit));`;

const faqs = [
  {
    question: "What does TRANS_UNBALNCD mean in NetSuite?",
    answer:
      "The transaction's debits and credits do not add up. Oracle's error list gives several messages for it, including one that says the amounts have more decimal places than the currency supports and asks you to round each line.",
  },
  {
    question: "Why does a sales order from Shopify or another store fail with TRANS_UNBALNCD?",
    answer:
      "Usually the amounts sent have more decimals than the currency allows, or tax and discount lines do not add up to the total. Oracle's NetSuite Connector troubleshooting page also lists “TRANS_UNBALNCD - Transaction was not in balance” and points to the Avalara tax setup as one cause.",
  },
  {
    question: "How many decimal places does a NetSuite currency allow?",
    answer:
      "Oracle's currency precision page says the Currency Precision field shows it, for example 2 for US dollars and 0 for Japanese yen, and the only values supported are 0 and 2. The field is read-only; to change it you contact NetSuite Customer Support.",
  },
  {
    question: "How do I fix an unbalanced journal entry?",
    answer:
      "Oracle's journal entries page says the total of debit lines must equal the total of credit lines. Add up both sides after rounding each line, find the difference, and correct the line or add the missing one.",
  },
  {
    question: "What about TRANS_AMTS_UNBALNCD?",
    answer:
      "It is a separate code with a similar name. The same checks help: compare each line amount, the rounding and the totals with the transaction it was created from.",
  },
];

export default function TransUnbalncdPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Orders failing as out of balance?"
      ctaText="Send us the error and a sample order. We find the line that does not add up, fix the rounding or tax mapping, and get the orders syncing again."
      ctaButton="Send us the error"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> TRANS_UNBALNCD means the debits and credits on the transaction do not add up. The most common cause is line amounts with more decimals than the currency allows (2 for US dollars, 0 for yen). Round each line to the currency precision, check that tax and discount lines add up, and for journal entries make total debits equal total credits.
      </p>

      <Diagram
        name="trans-unbalncd-fixes"
        alt="TRANS_UNBALNCD: why the transaction is not in balance. Amounts have more decimals than the currency allows: round each line to the currency precision, 0 or 2. A journal entry's debits and credits differ: make total debits equal total credits. Tax from Avalara or a connector does not add up: check the tax setup and the tax lines sent. Integration sends its own line totals: round before sending and let NetSuite total the lines. Still out by a cent: add a rounding line, or fix rate times quantity."
        caption="Start with the decimals. Based on Oracle's error list, currency precision and journal entry pages."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1199 }}
      />

      <H2>What Oracle says</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error status codes</a> list has these messages for TRANS_UNBALNCD:
      </p>
      <DataTable
        label="TRANS_UNBALNCD messages in Oracle's error list and what each means"
        headers={["Oracle's message", "What it means"]}
        rows={messages}
        cardsOnPhone
      />

      <H2>Cause 1: too many decimal places</H2>
      <p>
        Oracle&apos;s <a href={PRECISION} className={linkClass}>Currency Decimal Precision</a> page says each currency record shows its precision: 2 for US dollars, 0 for Japanese yen, and only 0 and 2 are supported. When a store or script sends 19.9966 as a line amount, NetSuite rounds it and the totals no longer match.
      </p>
      <p>Round every rate, amount, tax and discount to the currency precision before you send it:</p>
      <pre className={codeClass} tabIndex={0} aria-label="Script that rounds line amounts to the currency precision and checks journal totals">
        <code>{roundCode}</code>
      </pre>

      <H2>Cause 2: a journal entry that does not balance</H2>
      <p>
        Oracle&apos;s <a href={JOURNALS} className={linkClass}>Journal Entries Overview</a> says the total of debit lines must equal the total of credit lines. Imports from spreadsheets and payroll or bank tools often miss a line, or round each line so the sides end up one cent apart.
      </p>

      <H2>Cause 3: tax and connector orders</H2>
      <p>
        Oracle&apos;s <a href={CONNECTOR} className={linkClass}>NetSuite Connector order sync troubleshooting</a> page lists &quot;TRANS_UNBALNCD - Transaction was not in balance&quot; and says it appears when setting up Avalara to handle taxes, pointing to Avalara&apos;s documentation. For any connector, compare the order total in the store with the lines, tax and shipping sent to NetSuite.
      </p>

      <H2>Checklist</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li>Read the total in the message. It is the difference you need to find.</li>
        <li>Check the transaction currency and its precision.</li>
        <li>Round each line, not only the order total.</li>
        <li>Check tax, discount, shipping and gift card lines add up to the store total.</li>
        <li>For journal entries, add up debits and credits separately after rounding.</li>
      </ul>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-closed-tran-prd" className={linkClass}>CLOSED_TRAN_PRD</Link>: the save would change a closed accounting period.</li>
        <li><Link href="/blogs/netsuite-invalid-amt" className={linkClass}>INVALID_AMT</Link>: amount applied greater than total payments and credits.</li>
        <li><Link href="/blogs/netsuite-user-error" className={linkClass}>USER_ERROR</Link>: such as &quot;Inventory items must have a positive amount&quot;.</li>
        <li><Link href="/blogs/netsuite-invalid-fld-value" className={linkClass}>INVALID_FLD_VALUE</Link>: a value the field does not accept.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link>, with a search box.</li>
      </ul>
    </ArticleLayout>
  );
}
