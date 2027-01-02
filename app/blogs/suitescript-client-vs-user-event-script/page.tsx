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

const post = getBlogPost("suitescript-client-vs-user-event-script");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const CS_TYPE = `${ORACLE}/section_4387798404.html`;
const CS_ENTRY = `${ORACLE}/section_4489981198.html`;
const CS_BEST = `${ORACLE}/chapter_N3361924.html`;
const CS_ROLES = `${ORACLE}/section_1512507167.html`;
const UE_TYPE = `${ORACLE}/section_4387799721.html`;
const UE_EXEC = `${ORACLE}/section_1512409310.html`;
const UE_BEST = `${ORACLE}/chapter_N3361453.html`;
const GOVERNANCE = `${ORACLE}/section_N3351480.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const compare = [
  ["Where it runs", "In the user's browser", "On the NetSuite server"],
  ["What triggers it", "Form events: page load in edit mode, field changes, sublist lines, Save", "Record events: create, load, update, copy, delete, submit"],
  ["Entry points", "pageInit, fieldChanged, postSourcing, validateField, lineInit, validateLine, validateInsert, validateDelete, sublistChanged, saveRecord, localization entry points", "beforeLoad, beforeSubmit, afterSubmit"],
  ["Runs in view mode?", "No. Oracle says client scripts run only in edit mode", "Yes, beforeLoad runs when a record is read"],
  ["Sources of the change", "A user working in a form", "UI, SOAP and REST web services, CSV import, server SuiteScript"],
  ["Usage limit", "1,000 units", "1,000 units"],
  ["Can show alerts and dialogs", "Yes", "No. Oracle notes alerts only work in client scripts"],
  ["Permissions", "Runs with the user's role", "Can run as admin with the Execute As Admin preference on the deployment"],
  ["Order", "Record-level client scripts run after form-based ones and before user event scripts", "Set the order on the Scripted Records page"],
];

const csCode = `/**
 * @NApiVersion 2.1
 * @NScriptType ClientScript
 */
define(['N/ui/dialog'], (dialog) => {
  // Instant feedback while the user types
  const fieldChanged = (ctx) => {
    if (ctx.fieldId !== 'custbody_po_ref') return;
    const value = ctx.currentRecord.getValue({ fieldId: 'custbody_po_ref' });
    if (value && value.length > 20) {
      dialog.alert({ title: 'PO reference', message: 'Use 20 characters or fewer.' });
    }
  };

  // Last check in the browser; return false to stop the save
  const saveRecord = (ctx) => {
    const po = ctx.currentRecord.getValue({ fieldId: 'custbody_po_ref' });
    if (!po) {
      dialog.alert({ title: 'Missing PO', message: 'Enter the PO reference.' });
      return false;
    }
    return true;
  };

  return { fieldChanged, saveRecord };
});`;

const ueCode = `/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(['N/error'], (error) => {
  // The same rule, enforced for every source: UI, CSV, web services, scripts
  const beforeSubmit = (ctx) => {
    if (ctx.type === ctx.UserEventType.DELETE) return;
    const po = ctx.newRecord.getValue({ fieldId: 'custbody_po_ref' });
    if (!po) {
      throw error.create({ name: 'MISSING_PO_REF', message: 'Enter the PO reference.' });
    }
  };

  // Work that needs the saved record goes here
  const afterSubmit = (ctx) => {
    if (ctx.type !== ctx.UserEventType.CREATE) return;
    log.audit('Order saved', ctx.newRecord.id);
  };

  return { beforeSubmit, afterSubmit };
});`;

const faqs = [
  {
    question: "What is the difference between a client script and a user event script in NetSuite?",
    answer:
      "Oracle says client scripts run in the user's browser on form events such as field changes and Save, and only in edit mode. User event scripts run on the NetSuite server when a record is created, loaded, updated, copied, deleted or submitted, whatever the source: the UI, web services, CSV import or server SuiteScript.",
  },
  {
    question: "Should I validate in a client script or a user event script?",
    answer:
      "Often both. A client script gives the user instant feedback in the form. A rule that must hold for every record, including imports and integrations, belongs in a user event beforeSubmit, because it runs on the server for those sources too. Oracle lists custom validation as a use of user event scripts.",
  },
  {
    question: "Can a user event script trigger another user event script?",
    answer:
      "No. Oracle says user event scripts can't be triggered by other user event scripts, or by workflows with a context of User Event Script, so they can't be chained. They can run from scheduled scripts, portlet scripts or Suitelets. Oracle suggests putting shared code in a module instead.",
  },
  {
    question: "Why does my client script not run when I view the record?",
    answer:
      "Oracle says client scripts only execute in edit mode. A pageInit entry point does not run when you view the form; it runs when you click Edit. For logic that must run on view, use a user event beforeLoad.",
  },
  {
    question: "What are the usage limits for client and user event scripts?",
    answer:
      "Oracle's Script Type Usage Unit Limits page lists 1,000 usage units for both client scripts and user event scripts. Oracle also suggests keeping user event script execution under 5 seconds, because they run often.",
  },
];

export default function ClientVsUserEventPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Not sure where your logic should run?"
      ctaText="Tell us what the rule or automation needs to do. We decide between client, user event and other script types, write it, and test it in a sandbox."
      ctaButton="Talk to us about your script"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> a client script runs in the user&apos;s browser while they edit a form, so use it for instant feedback, defaults and field-by-field checks. A user event script runs on the NetSuite server every time a record is loaded or saved, from any source, so use it for rules that must always hold and for work after the save. For important rules, use both: a client script for the user, a user event beforeSubmit as the real guard.
      </p>

      <Diagram
        name="client-vs-user-event-choice"
        alt="Client script or user event script? Check or fill fields while a user edits the form: client script. Rule must hold for imports, integrations and scripts too: user event script, beforeSubmit. Change the form or set defaults before it shows: user event script, beforeLoad. Work that needs the record saved first: user event script, afterSubmit. Quick warning before the user clicks Save: client script, saveRecord."
        caption="Start from where the change comes from and when the logic must run. Based on Oracle's client script and user event script pages."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1098 }}
      />

      <H2>What Oracle says about each</H2>
      <p>
        <a href={CS_TYPE} className={linkClass}>Client scripts</a>: run by predefined event triggers in the client browser. Oracle says they validate user-entered data and auto-populate fields or sublists during form events, and that they run only in edit mode. Triggers include loading a form for editing, changing a field, selecting or adding a sublist line, and saving the form.
      </p>
      <p>
        <a href={UE_TYPE} className={linkClass}>User event scripts</a>: run on the NetSuite server whenever a record is created, loaded, updated, copied, deleted or submitted. Oracle lists custom validation, data integrity and business rules, permission checks, real-time data sync, follow-up actions and form customization as typical uses.
      </p>

      <H2>Side by side</H2>
      <p>
        From Oracle&apos;s <a href={CS_ENTRY} className={linkClass}>client script entry points</a>, <a href={UE_EXEC} className={linkClass}>How User Event Scripts are Executed</a>, <a href={CS_ROLES} className={linkClass}>Client Script Role Restrictions</a> and <a href={GOVERNANCE} className={linkClass}>script type usage limits</a> pages:
      </p>
      <DataTable
        label="Client scripts and user event scripts compared, from Oracle's SuiteScript pages"
        headers={["", "Client script", "User event script"]}
        rows={compare}
        cardsOnPhone
      />

      <H2>When does each user event entry point run?</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>beforeLoad:</strong> when a record is read, before it goes back to the client. Use it to change the form or set values the user sees. Oracle notes you can&apos;t source standard records here; use pageInit in a client script for that.</li>
        <li><strong>beforeSubmit:</strong> before the record is written. Oracle says the data hasn&apos;t been saved yet, so this is the place to change fields or block bad data.</li>
        <li><strong>afterSubmit:</strong> after the record is saved. Oracle lists emails, creating child records and assigning tasks as examples. Anything that needs the saved record belongs here.</li>
      </ul>

      <H2>The same rule, done both ways</H2>
      <p>
        A required PO reference on sales orders. The client script warns the user before they save:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Client script that checks a PO reference field">
        <code>{csCode}</code>
      </pre>
      <p>
        The user event script enforces it on the server, so orders from CSV imports, integrations and other scripts follow the rule too:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="User event script that enforces a PO reference in beforeSubmit">
        <code>{ueCode}</code>
      </pre>

      <H2>Rules that catch people out</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>No chaining:</strong> a user event script can&apos;t trigger another one. Oracle&apos;s <a href={UE_BEST} className={linkClass}>user event best practices</a> say to put common code in a module.</li>
        <li><strong>Too many scripts slow the record:</strong> Oracle warns that many beforeLoad scripts on one record type can make it load much slower. Count bundled scripts too.</li>
        <li><strong>Keep user events fast:</strong> Oracle suggests under 5 seconds.</li>
        <li><strong>Limit the scope:</strong> check context.type with context.UserEventType, and use execution context filtering on the deployment, so the script runs only when it must.</li>
        <li><strong>Client scripts follow the user&apos;s role:</strong> a lookup on a record the role can&apos;t see throws an error. Oracle suggests a user event script with Execute As Admin when that fits.</li>
        <li><strong>Sourcing is asynchronous in the browser:</strong> Oracle&apos;s <a href={CS_BEST} className={linkClass}>client script best practices</a> say to use postSourcing or forceSyncSourcing when your logic depends on sourced values.</li>
        <li><strong>Transaction lines in beforeSubmit:</strong> Oracle says line totals, taxes and discounts must still match the summary totals.</li>
      </ul>

      <H2>Related guides</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-workflow-vs-suitescript" className={linkClass}>Workflow vs SuiteScript</Link>: when a workflow is enough and when you need a script.</li>
        <li><Link href="/blogs/suitescript-map-reduce-vs-scheduled-script" className={linkClass}>Map/reduce vs scheduled script</Link>: choosing between the two server scripts for batch work.</li>
        <li><Link href="/blogs/suitescript-governance-calculator" className={linkClass}>SuiteScript governance calculator</Link>: add up usage units per script type.</li>
        <li><Link href="/blogs/netsuite-sss-usage-limit-exceeded" className={linkClass}>SSS_USAGE_LIMIT_EXCEEDED</Link>: when a script runs out of units.</li>
        <li><Link href="/blogs/netsuite-saved-search-vs-suiteql" className={linkClass}>Saved search vs SuiteQL</Link>: choosing how a script reads data.</li>
        <li><Link href="/blogs/suitescript-2-0-vs-2-1" className={linkClass}>SuiteScript 2.0 vs 2.1</Link>.</li>
        <li><Link href="/blogs/netsuite-next-customizations" className={linkClass}>NetSuite Next and your customizations</Link>: which scripts to test first.</li>
      </ul>
    </ArticleLayout>
  );
}
