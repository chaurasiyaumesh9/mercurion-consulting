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

const post = getBlogPost("netsuite-closed-tran-prd");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERROR_CODES = `${ORACLE}/section_N3539978.html`;
const PERIOD_CLOSE = `${ORACLE}/section_N1452509.html`;
const UNLOCKING = `${ORACLE}/section_N1457300.html`;
const REOPENING = `${ORACLE}/section_N1457543.html`;
const NON_POSTING = `${ORACLE}/section_N1452887.html`;
const PREFERENCES = `${ORACLE}/section_N1385293.html`;
const CONNECTOR = `${ORACLE}/section_164084770075.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const lockedClosedTable = [
  ["What it stops", "G/L changes to posting transactions of the locked type (A/R, A/P, Payroll or All)", "Any G/L posting for dates in the period, by anyone"],
  ["Who can still post", "Roles with Override Period Restrictions", "No one, until the period is reopened"],
  ["Non-G/L changes (memo and similar)", "Allowed if the period has Allow Non-G/L Changes and the user has that permission", "Same as locked"],
  ["How to undo it", "Unlock the module on the Period Close Checklist", "Reopen the period (needs Manage Accounting Periods)"],
];

const codesTable = [
  ["CLOSED_TRAN_PRD", "You cannot move a transaction to or from a closed period.", "The edit would change the posting period to or from a closed one"],
  ["CLOSED_TRAN_PRD", "The G/L impact of a transaction in a closed period cannot be changed.", "An amount, account or similar field changed on a closed-period transaction"],
  ["TRAN_PERIOD_CLOSED", "You cannot change the G/L impact of a transaction in a closed period.", "Same cause, different code in some flows"],
  ["TRAN_PRD_CLOSED", "...requires modification of the transaction in a closed period due to foreign exchange variance...", "A change would post an FX variance into a closed period"],
  ["DATE_PRD_MISMATCH", "Your transaction date does not fall between the start and end dates of your accounting period.", "Transaction date and posting period don't match"],
  ["INVALID_TRANSACTIO_DATE", "There are no Accounting Periods that cover this transaction date.", "No period is set up for that date"],
  ["INVALID_TRANSACTION_DATE", "Transaction date {1} is not valid. Transaction dates may be at most {2} years in the past and {3} years in the future.", "The date is far outside the allowed range, often a typo or bad format"],
  ["CANT_UPDATE_ACCTNG_PRDS", "You cannot update accounting periods using SuiteScript or SOAP web services...", "A script tried to change the period record itself"],
];

const nonPosting = [
  "Estimate",
  "Opportunity",
  "Purchase order",
  "Return authorization",
  "Sales order",
  "Transfer order",
  "Vendor return authorization",
  "Work order",
];

const scriptCode = `// Log period errors so finance can decide, instead of retrying forever
try {
  rec.save();
} catch (e) {
  const periodErrors = ['CLOSED_TRAN_PRD', 'TRAN_PERIOD_CLOSED', 'TRAN_PRD_CLOSED'];
  if (periodErrors.includes(e.name)) {
    log.audit({
      title: 'Closed period: needs a finance decision',
      details: { id: rec.id, type: rec.type, error: e.name, message: e.message },
    });
    return; // move on to the next record
  }
  throw e;
}`;

const faqs = [
  {
    question: "What does CLOSED_TRAN_PRD mean in NetSuite?",
    answer:
      "The save would change a closed accounting period. Oracle's error list has two messages for it: you cannot move a transaction to or from a closed period, and the G/L impact of a transaction in a closed period cannot be changed.",
  },
  {
    question: "What is the difference between a locked and a closed period?",
    answer:
      "Locking stops G/L changes for a type of transaction, such as A/R or A/P, but roles with Override Period Restrictions can still post. Closing stops G/L posting for the period by anyone until the period is reopened.",
  },
  {
    question: "Can I edit a memo on a transaction in a closed period?",
    answer:
      "Yes, if the period record has Allow Non-G/L Changes checked and your role has the Allow Non G/L Changes permission. Changes that affect the general ledger are still blocked.",
  },
  {
    question: "Why does my script or CSV import get this error?",
    answer:
      "Oracle says period locks apply to all transactions whether they come from the user interface, CSV imports, web services, SuiteScript or ODBC. If the script edits or creates a posting transaction dated in a closed period, it fails the same way a user would.",
  },
  {
    question: "Do sales orders get blocked by closed periods?",
    answer:
      "No. Oracle says the restrictions don't apply to non-posting transactions such as sales orders, purchase orders, estimates and return authorizations. The error usually comes from the invoice, fulfillment, payment or journal linked to them.",
  },
];

export default function ClosedTranPrdPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Scripts or integrations hitting closed periods?"
      ctaText="Send us the error and what the script or sync was doing. We change it so old transactions are dated in an open period, or flagged for finance instead of failing."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">CLOSED_TRAN_PRD</code> means the save would change a closed accounting period, either by moving a transaction into or out of it, or by changing its G/L impact. For a new transaction, date it in an open period. For memo-type edits, use Allow Non-G/L Changes. If the period is only locked, a role with Override Period Restrictions can post. A real G/L change in a closed period needs finance to reopen it.
      </p>

      <H2>What the error means</H2>
      <p>
        Oracle&apos;s <a href={ERROR_CODES} className={linkClass}>error code list</a> has two messages for <code>CLOSED_TRAN_PRD</code>: <em>You cannot move a transaction to or from a closed period.</em> and <em>The G/L impact of a transaction in a closed period cannot be changed.</em>
      </p>
      <p>
        Oracle&apos;s <a href={PERIOD_CLOSE} className={linkClass}>accounting period close</a> page explains why: a closed period means its posting transactions are complete, and NetSuite then prevents posting to the general ledger for any date in that period, by anyone. The error is NetSuite protecting books that finance has already closed.
      </p>

      <H2>Locked vs closed: which one are you hitting?</H2>
      <p>
        Periods are usually locked first, then closed at the end of the Period Close Checklist. The two behave differently:
      </p>
      <DataTable
        label="Locked and closed accounting periods compared"
        headers={["", "Locked period", "Closed period"]}
        rows={lockedClosedTable}
        cardsOnPhone
      />
      <p>
        Sources: Oracle&apos;s pages on <a href={UNLOCKING} className={linkClass}>unlocking period transactions</a> and <a href={REOPENING} className={linkClass}>reopening a closed period</a>. Check the period on Setup &gt; Accounting &gt; Manage G/L &gt; Manage Accounting Periods.
      </p>

      <H2>Related period error codes</H2>
      <DataTable
        label="NetSuite accounting period error codes"
        headers={["Error", "Oracle message", "What it usually means"]}
        rows={codesTable}
        cardsOnPhone
      />

      <H2>How to fix it</H2>
      <Diagram
        name="closed-tran-prd-fixes"
        alt="CLOSED_TRAN_PRD: what to do. If it is a new transaction with an old date, date it in an open period. If you only need to change a memo or other non-G/L field, use Allow Non-G/L Changes on the period. If the period is locked, not closed, use a role with Override Period Restrictions, or unlock it. If a script or integration syncs old orders, use the current date, then review. If a G/L change in a closed period is really needed, finance reopens the period."
        caption="Most fixes don't need the period reopened. Based on Oracle's accounting period close pages."
        desktop={{ width: 800, height: 622 }}
        mobile={{ width: 360, height: 1120 }}
      />

      <H2>1. New transaction with an old date: post it in an open period</H2>
      <p>
        If the transaction is new, change its date or posting period to an open period. Two accounting preferences on Oracle&apos;s <a href={PREFERENCES} className={linkClass}>general accounting preferences</a> page control this:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Default Posting Period When Transaction Date in Closed Period</strong>: posts backdated transactions to the current period (the default) or the first open period.</li>
        <li><strong>Allow Transaction Date Outside of Posting Period</strong>: Disallow, Warn or Allow. On Disallow, a date outside the posting period can&apos;t be saved, which is when you may see <code>DATE_PRD_MISMATCH</code>.</li>
      </ul>
      <p>
        These are finance settings. Agree them with whoever owns the close before changing them.
      </p>

      <H2>2. Only changing a memo or other non-G/L field</H2>
      <p>
        If the edit doesn&apos;t touch the general ledger, check <strong>Allow Non-G/L Changes</strong> on the period record. The user also needs the Setup permission Allow Non G/L Changes. Oracle notes that address changes are not allowed in a closed period, because a new address can change the tax rate and so the G/L.
      </p>

      <H2>3. The period is locked, not closed</H2>
      <p>
        Users with the <strong>Override Period Restrictions</strong> permission can add and edit posting transactions in a locked period. Otherwise, unlock the module on the Period Close Checklist (Lock A/R, Lock A/P, Lock Payroll or Lock All, then Unlock). Oracle says you can&apos;t unlock transactions in a closed period: it must be reopened first.
      </p>

      <H2>4. A real G/L change in a closed period</H2>
      <p>
        Only reopening allows this. On the Period Close Checklist, open the Close task and click Reopen Period, with a justification. You need the Manage Accounting Periods permission. Oracle warns that any later closed periods are reopened too, and checklist tasks may need to be redone. This is a decision for finance, not something a script or integration should do. Oracle&apos;s <code>CANT_UPDATE_ACCTNG_PRDS</code> message also says periods can&apos;t be updated with SuiteScript or SOAP web services.
      </p>

      <H2>Why scripts, CSV imports and integrations hit it</H2>
      <p>
        Oracle says period locks apply to all transactions, whether they come from the user interface, CSV imports, web services, SuiteScript or ODBC. Common cases we see:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>A sync creates invoices or payments for old web orders, using the order date from the store.</li>
        <li>A user event or scheduled script edits an amount or account on old transactions.</li>
        <li>A CSV import uses dates from another system that fall in closed periods.</li>
      </ul>
      <p>
        For NetSuite Connector, Oracle&apos;s <a href={CONNECTOR} className={linkClass}>closed period troubleshooting page</a> describes a setting that posts failed orders with the current date instead. For your own scripts, decide the rule with finance, then catch the error and log it for review rather than retrying it again and again:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Catching closed period errors in a script">
        <code>{scriptCode}</code>
      </pre>
      <p>
        For CSV imports, see our <Link href="/blogs/netsuite-csv-import-errors" className={linkClass}>CSV import errors</Link> guide. For Celigo flows, see <Link href="/blogs/celigo-netsuite-errors" className={linkClass}>Celigo NetSuite errors</Link>.
      </p>

      <H2>Which transactions are not affected</H2>
      <p>
        Oracle&apos;s page on <a href={NON_POSTING} className={linkClass}>non-posting transactions in locked and closed periods</a> says these can be added or edited in any period without special permissions:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        {nonPosting.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <p>
        So if a sales order edit fails with this error, look at what the save also changes, such as a linked invoice, fulfillment or deposit.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-trans-unbalncd" className={linkClass}>TRANS_UNBALNCD</Link>: debits and credits don&apos;t add up.</li>
        <li><Link href="/blogs/netsuite-insufficient-permission" className={linkClass}>INSUFFICIENT_PERMISSION</Link>: the role can&apos;t do the action.</li>
        <li><Link href="/blogs/netsuite-rcrd-has-been-changed" className={linkClass}>RCRD_HAS_BEEN_CHANGED</Link>: the record changed while the script had it open.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link> we have guides for.</li>
      </ul>
    </ArticleLayout>
  );
}
