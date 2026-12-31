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

const post = getBlogPost("netsuite-rcrd-locked-by-wf");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const LOCK_ACTION = `${ORACLE}/section_N2743672.html`;
const CONTEXTS = `${ORACLE}/section_4080817850.html`;
const EXEC_LOG = `${ORACLE}/section_4471795340.html`;
const APPROVAL_LOCK = `${ORACLE}/section_53132710234.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const factsTable = [
  ["What it does", "Removes the Edit button from the record while it is in that workflow state"],
  ["Default trigger", "Before Record Load (Oracle's recommended trigger)"],
  ["Scripts and SOAP", "Loading a locked record throws an error and the record is not loaded"],
  ["Record lists", "The Edit link still shows in the list, but the record cannot be edited once opened"],
  ["Time entry records", "The action is not available on Before Record Load"],
];

const fixTable = [
  ["The script should never be blocked", "On the Lock Record action, set Contexts to the contexts you want locked, such as User Interface"],
  ["Only some records should lock", "Add a condition to the Lock Record action, for example on status"],
  ["The record should stay locked", "Leave the lock. Change the script so it skips locked records and logs them"],
  ["Approval rules lock the record", "Review the record locking setting in the approval rule"],
];

const catchCode = `try {
  const rec = record.load({ type: record.Type.PURCHASE_ORDER, id: poId });
  // ... update and save
} catch (e) {
  if (e.name === 'RCRD_LOCKED_BY_WF') {
    log.audit('Skipped: locked by workflow', poId);
    return;
  }
  throw e;
}`;

const faqs = [
  {
    question: "What does RCRD_LOCKED_BY_WF mean?",
    answer:
      "“This record has been locked by a user defined workflow.” A workflow with a Lock Record action has the record in a state where it is locked, so SuiteScript or SOAP web services cannot load it.",
  },
  {
    question: "Why can users open the record but my script cannot?",
    answer:
      "Oracle says that loading a locked record through SuiteScript or SOAP web services throws an error. In the browser, the Edit option still shows in lists, but the record cannot be edited once loaded.",
  },
  {
    question: "How do I let a script update a record that a workflow locks?",
    answer:
      "Limit the Lock Record action with its Contexts field, so it applies only in the contexts you want, such as the user interface, or add a condition. Test in a sandbox and check the workflow execution log.",
  },
  {
    question: "How do I find which workflow locked the record?",
    answer:
      "Open the record's Workflow History or the workflow execution log. Look for a workflow on that record type with a Lock Record action in the record's current state.",
  },
  {
    question: "Is this the same as an approval lock?",
    answer:
      "Not exactly. Approval rules for vendor bills, purchase orders, expense reports and journal entries have their own record locking setting. Check both the workflows and the approval rule.",
  },
];

export default function RcrdLockedByWfPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Scripts blocked by workflow locks?"
      ctaText="Send us the error, the record type and the script. We find the workflow, decide with you what should stay locked, and make the script and workflow agree."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">RCRD_LOCKED_BY_WF</code> means a workflow&apos;s <strong>Lock Record</strong> action has locked the record, and NetSuite will not let SuiteScript or SOAP web services load it. Find the workflow, then either limit the lock with the action&apos;s <strong>Contexts</strong> field or a condition, or make the script skip locked records.
      </p>

      <Diagram
        name="rcrd-locked-by-wf-fixes"
        alt="RCRD_LOCKED_BY_WF: what to do. Script fails, users can open the record: a workflow Lock Record action is active in this state. The script should never be blocked: set the action's Contexts to User Interface only. Only some records should lock: add a condition to the Lock Record action. The record must stay locked: catch the error, skip and log the record. Vendor bill, PO or journal: check the approval rule's record locking setting."
        caption="Find the workflow first, then decide who the lock is for. Based on Oracle's Lock Record action and execution context pages."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1120 }}
      />

      <H2>What the error means</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error list</a> gives the message: &quot;This record has been locked by a user defined workflow.&quot; The cause is the <a href={LOCK_ACTION} className={linkClass}>Lock Record action</a> in SuiteFlow. Oracle&apos;s guidelines for it explain why scripts are hit harder than users:
      </p>
      <DataTable
        label="How the NetSuite workflow Lock Record action behaves"
        headers={["Point", "What Oracle says"]}
        rows={factsTable}
      />
      <p>
        The lock lasts only while the record is in the state that has the action. That is why the same script can work on one record and fail on another: they are in different workflow states.
      </p>

      <H2>Step 1: find the workflow</H2>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Open the record and check its <strong>Workflow History</strong> to see which workflows it is in and which state.</li>
        <li>Open that workflow and find the state with a <strong>Lock Record</strong> action.</li>
        <li>Turn on the <a href={EXEC_LOG} className={linkClass}>workflow execution log</a> while you test. Each line shows the trigger, event and context, for example <code className="[overflow-wrap:anywhere]">BEFORELOAD (Event: CREATE; Context: USERINTERFACE)</code>.</li>
      </ol>
      <p>
        Also check approval rules. For vendor bills, purchase orders, expense reports and journal entries, Oracle&apos;s <a href={APPROVAL_LOCK} className={linkClass}>approval rule settings</a> include &quot;Lock Record for Editing Based on Status&quot;.
      </p>

      <H2>Step 2: decide who the lock is for</H2>
      <p>
        Most locks are meant to stop people from editing a record during approval, not to stop integrations. Ask the business owner before you change it.
      </p>
      <DataTable
        label="Ways to fix RCRD_LOCKED_BY_WF depending on what the lock is for"
        headers={["What you need", "What to change"]}
        rows={fixTable}
      />

      <H2>Fix A: limit the lock by context</H2>
      <p>
        Oracle&apos;s <a href={CONTEXTS} className={linkClass}>Execution Contexts and Workflows</a> page says you can set the context for workflow actions with the <strong>Contexts</strong> field on the action definition. Open the Lock Record action and select only the contexts where the lock should apply, such as User Interface. Scripts and integrations running in other contexts are then not affected by that action.
      </p>
      <p>
        Test this in a sandbox with the execution log on. Run the script, then open the record as a user, and confirm the lock behaves as intended in both cases.
      </p>

      <H2>Fix B: make the script handle locked records</H2>
      <p>
        If the lock must stay, the script should expect it. Catch this one error, skip the record and log it, and let any other error fail as normal:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that skips records locked by a workflow">
        <code>{catchCode}</code>
      </pre>
      <p>
        In a map/reduce script, log the skipped IDs so someone can process them once the record leaves the locked state. Better still, filter locked records out in the search that feeds the script, for example by status.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><Link href="/blogs/netsuite-workflow-vs-suitescript" className={linkClass}>Workflow vs SuiteScript</Link>: when a workflow is enough and when you need a script.</li>
        <li><Link href="/blogs/netsuite-insufficient-permission" className={linkClass}>INSUFFICIENT_PERMISSION</Link>: the role cannot see or edit the record.</li>
        <li><Link href="/blogs/netsuite-rcrd-dsnt-exist" className={linkClass}>RCRD_DSNT_EXIST</Link>: the record ID does not exist for that type.</li>
        <li><Link href="/blogs/netsuite-rcrd-has-been-changed" className={linkClass}>RCRD_HAS_BEEN_CHANGED</Link>: someone else saved the record first.</li>
        <li><Link href="/blogs/netsuite-record-cannot-be-deleted" className={linkClass}>Record cannot be deleted (CANT_DELETE)</Link>: other records depend on it.</li>
      </ul>
    </ArticleLayout>
  );
}
