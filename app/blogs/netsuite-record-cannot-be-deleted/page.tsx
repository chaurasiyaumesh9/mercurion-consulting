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

const post = getBlogPost("netsuite-record-cannot-be-deleted");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const codes = [
  ["CANT_DELETE_RCRD", "This record cannot be deleted because it is referenced by other records or it is used by one or more transactions.", "Make it inactive, or remove the references first"],
  ["CANT_DELETE_CHILD_RCRD_FOUND", "This {1} record cannot be deleted because it is referenced by other records.", "Find the records that point to it"],
  ["CANT_DELETE_CUSTOMER", "This customer or job cannot be deleted because it has child entities.", "Delete or move the sub-customers and projects first"],
  ["CANT_DELETE_ITEM", "This item cannot be deleted because it has child items.", "Delete or move the child items, or make the item inactive"],
  ["CANT_DELETE_VENDOR", "This vendor cannot be deleted because there are dependent items, such as a pending payment.", "Delete the dependent items first, or make it inactive"],
  ["CANT_DELETE_TRANS", "This transaction cannot be deleted because it is referred to by other transactions. It may be a bill or an invoice that has been paid or an expense that has been reimbursed.", "Delete or unapply the payment or the linked transaction first"],
  ["CANT_DELETE_ACCT", "This account cannot be deleted because it is used by one or more transactions or it has child accounts or it is used by one or more items.", "Make the account inactive"],
  ["CANT_DELETE_ACCT_PRD", "You may not delete an accounting period with transactions posted to it.", "Move the transactions to another period first"],
  ["CANT_DELETE_CSTM_FIELD", "This custom field cannot be deleted because it is referred to by other custom fields.", "Remove it from the fields that source or filter on it"],
  ["CANT_DELETE_CSTM_LIST", "This custom list cannot be deleted because it is referred to by custom fields.", "Change or delete the fields that use the list"],
  ["CANT_DELETE_CSTM_RCRD", "This custom record cannot be deleted because it is referred to by custom fields.", "Change or delete the fields that use the record type"],
  ["CANT_DELETE_LINE", "This line cannot be deleted, because it is referred to by other records. Before removing this line, remove any discount or markup lines applied to it.", "Remove the discount or markup line first"],
  ["CANT_DELETE_SYSTEM_NOTE", "You cannot alter or delete a system logged note.", "None: system notes are kept on purpose"],
];

const scriptCode = `try {
  record.delete({ type: record.Type.CUSTOMER, id: customerId });
} catch (e) {
  if (e.name && e.name.indexOf('CANT_DELETE') === 0) {
    // The record is in use: make it inactive instead
    record.submitFields({
      type: record.Type.CUSTOMER,
      id: customerId,
      values: { isinactive: true }
    });
    log.audit('Made inactive instead of deleting', { customerId, reason: e.name });
  } else {
    throw e;
  }
}`;

const faqs = [
  {
    question: "Why can't I delete a record in NetSuite?",
    answer:
      "Because other records depend on it. Oracle's error list has more than 60 CANT_DELETE codes, and most of them say the same thing: the record has child records, is used by transactions, or is referred to by other records or custom fields. Deleting it would break those links.",
  },
  {
    question: "What should I do instead of deleting?",
    answer:
      "Make the record inactive. Inactive customers, items, vendors, accounts and list values stay on old transactions and reports, but no longer appear in most dropdowns. This is usually what you want for anything that has been used.",
  },
  {
    question: "How do I find what is using the record?",
    answer:
      "Open the record and look at its subtabs, such as Transactions, Sub-customers or Related Records. For a custom field, list or record type, check which custom fields use it as a source, filter or list. A saved search on the dependent record type, filtered on this record, gives a full list.",
  },
  {
    question: "Can I delete a paid invoice or bill?",
    answer:
      "Not while the payment is applied. Oracle's CANT_DELETE_TRANS message says a transaction cannot be deleted when other transactions refer to it, such as a paid bill or invoice. Remove or unapply the payment first, and check with your accountant, because deleting posted transactions changes closed figures.",
  },
  {
    question: "Why does my script get CANT_DELETE when the user can delete it?",
    answer:
      "Check that the script and the user are deleting the same record, and whether something else changed in between, such as a new transaction. If the record is in use, a script gets the same CANT_DELETE error as a user. Catch it and make the record inactive instead.",
  },
];

export default function RecordCannotBeDeletedPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Cleaning up records that will not delete?"
      ctaText="Tell us what you want to remove. We find what depends on it, and clean up with scripts or imports without breaking your history."
      ctaButton="Discuss the clean-up"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> NetSuite will not delete a record that other records depend on: child records, transactions, payments or custom fields. The error code starts with <code>CANT_DELETE</code>, such as CANT_DELETE_RCRD or CANT_DELETE_TRANS, and the message says what is in the way. For anything that has been used, make it inactive instead. To really delete it, remove or move the dependent records first.
      </p>

      <Diagram
        name="cant-delete-record-fixes"
        alt="NetSuite record cannot be deleted: what to do. Other records point to it: make it inactive instead of deleting it. It has child records: delete or move the children first. A transaction is paid or linked: undo the payment or link before you delete. A custom field, list or record is in use: remove it from the fields that use it. A system record such as a system note: it cannot be deleted at all."
        caption="Most records that cannot be deleted should be made inactive. Grouped from Oracle's CANT_DELETE error codes."
        desktop={{ width: 800, height: 577 }}
        mobile={{ width: 360, height: 1053 }}
      />

      <H2>The CANT_DELETE codes you are most likely to see</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error status codes</a> list has more than 60 codes that start with CANT_DELETE, one or more for each kind of record. These are the common ones, with Oracle&apos;s message:
      </p>
      <DataTable
        label="Common NetSuite CANT_DELETE error codes, Oracle's messages and the usual fix"
        headers={["Code", "Oracle's message", "Usual fix"]}
        rows={codes}
        cardsOnPhone
      />
      <p>
        You can look up any other CANT_DELETE code with the search box on our <Link href="/blogs/netsuite-error-codes" className={linkClass}>NetSuite error codes</Link> page.
      </p>

      <H2>Step 1: decide whether to delete at all</H2>
      <p>
        If the record has been used on transactions, deleting it is rarely what you want, even when NetSuite allows it. History, reports and audits depend on it. Tick Inactive instead. The record stays on old transactions but disappears from most dropdowns, which is what most clean-ups need.
      </p>

      <H2>Step 2: find what depends on it</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Customers, vendors and items:</strong> the Transactions subtab, and child records such as sub-customers, projects or child items.</li>
        <li><strong>Transactions:</strong> the Related Records subtab, which shows payments, credits and fulfilments linked to it.</li>
        <li><strong>Custom fields, lists and record types:</strong> other custom fields that use them as a source, filter or list of values.</li>
        <li><strong>Anything else:</strong> a saved search on the dependent record type, filtered on this record.</li>
      </ul>

      <H2>Step 3: remove the links, then delete</H2>
      <p>
        Work from the bottom up: delete or move child records first, unapply payments before deleting the invoice, and change custom fields before deleting the list they use. On transactions in a closed period, talk to whoever owns the books before you change anything.
      </p>

      <H2>Step 4: in scripts, fall back to inactive</H2>
      <p>
        A clean-up script can try the delete and make the record inactive when NetSuite refuses:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Script that tries to delete a customer and makes it inactive if NetSuite returns a CANT_DELETE error">
        <code>{scriptCode}</code>
      </pre>
      <p>
        Mass deletes cost governance units for every record. Run them in a map/reduce script, and estimate the cost first with our <Link href="/blogs/suitescript-governance-calculator" className={linkClass}>SuiteScript governance calculator</Link>.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-rcrd-locked-by-wf" className={linkClass}>RCRD_LOCKED_BY_WF</Link>: a workflow locked the record.</li>
        <li><Link href="/blogs/netsuite-insufficient-permission" className={linkClass}>INSUFFICIENT_PERMISSION</Link>: the role is not allowed to delete it.</li>
        <li><Link href="/blogs/netsuite-cant-modify-sub" className={linkClass}>CANT_MODIFY_SUB</Link>: the subsidiary cannot change once the entity has transactions.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link>, with a search box.</li>
      </ul>
    </ArticleLayout>
  );
}
