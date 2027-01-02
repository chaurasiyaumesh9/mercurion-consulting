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

const post = getBlogPost("netsuite-workflow-vs-suitescript");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const KNOW_WHEN = `${ORACLE}/article_163040353694.html`;
const VS_PAGE = `${ORACLE}/subsect_163040404806.html`;
const OVERVIEW = `${ORACLE}/chapter_4068260113.html`;
const BEST_PRACTICES = `${ORACLE}/section_1540490044.html`;
const CUSTOM_ACTION = `${ORACLE}/section_N2752089.html`;
const WA_SCRIPT = `${ORACLE}/section_4460429314.html`;
const USAGE_LIMITS = `${ORACLE}/section_N3351480.html`;
const EXECUTION_MODEL = `${ORACLE}/section_4077993199.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const compareTable = [
  ["Who builds it", "Admins, in the Workflow Manager. No programming needed", "Developers, in JavaScript"],
  ["Best for", "Approvals, reminders, field defaults, record states", "Custom logic, integrations, batch jobs, new screens"],
  ["Calls to other systems", "Not on its own", "Yes (N/https)"],
  ["Dynamic searches", "Uses existing saved searches", "Builds searches and filters in code"],
  ["Sublist fields", "Not available in the Workflow Manager", "Yes"],
  ["Governance", "All actions in one state share 1,000 usage units", "Depends on script type, for example 1,000 for a user event"],
  ["Changes later", "Edited in the UI; hard to change once there are many states", "Code changes, ideally with version control and a sandbox"],
];

const bothList = [
  "Show messages",
  "Validate fields",
  "Set default values",
  "Change how fields display",
  "Make fields required or optional",
  "Send email messages",
  "Create records, including transactions",
  "Redirect the user",
  "Route approvals",
  "Change sublists",
];

const scriptOnly = [
  "Send custom requests to the server from the browser",
  "Redirect the user to a Suitelet",
  "Update related records",
  "Copy, print, delete and attach records",
  "Build searches in code, with dynamic filters and results",
  "Call web services",
  "Build scripted dashboard portlets",
  "Build new applications",
];

const flowBest = [
  "Basic field defaults that admins can change later",
  "Complex approval processes",
  "Approval reminder emails",
  "Lead nurturing (drip marketing)",
  "Automation based on changes to related records",
  "Processing data from an existing saved search",
];

const actionCode = `/**
 * @NApiVersion 2.1
 * @NScriptType WorkflowActionScript
 */
define([], () => {
  // Total the item quantities: sublist logic the Workflow Manager can't do
  const onAction = (context) => {
    const rec = context.newRecord;
    let total = 0;
    const lines = rec.getLineCount({ sublistId: 'item' });
    for (let i = 0; i < lines; i++) {
      total += Number(rec.getSublistValue({
        sublistId: 'item', fieldId: 'quantity', line: i,
      })) || 0;
    }
    return total; // saved with "Store Result In" on the custom action
  };
  return { onAction };
});`;

const faqs = [
  {
    question: "Should I use a workflow or SuiteScript in NetSuite?",
    answer:
      "Oracle's advice is to use SuiteFlow for process automation and common UI or workflow changes, and SuiteScript for custom logic, integrations or behavior beyond what workflows can do. If your team has no JavaScript developers, Oracle suggests SuiteFlow.",
  },
  {
    question: "What can SuiteScript do that a workflow can't?",
    answer:
      "Oracle lists calling web services, redirecting to a Suitelet, updating related records, copying, printing, deleting and attaching records, building dynamic searches, scripted portlets and new applications.",
  },
  {
    question: "Can a workflow run a script?",
    answer:
      "Yes. A workflow action script defines a Custom action that you add to a workflow state. Oracle notes it is useful for sublists, because sublist fields aren't available in the Workflow Manager. The script can return a value to a workflow field.",
  },
  {
    question: "What is the governance limit for a workflow?",
    answer:
      "Oracle's usage limits page says all actions in one workflow state combined cannot exceed 1,000 usage units. A workflow action script counts toward that, so a custom action that uses 990 units leaves very little for the other actions.",
  },
  {
    question: "Are workflows slower than scripts?",
    answer:
      "It depends on how they are built. Oracle's SuiteFlow best practices are to combine workflows with the same logic, filter by execution context and event type, and turn scheduled workflows on static data into event-based ones so they don't run when they don't need to.",
  },
];

export default function WorkflowVsSuiteScriptPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Not sure which one to build?"
      ctaText="Tell us what the process needs to do. We suggest a workflow, a script, or both, and build it."
      ctaButton="Ask our team"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> Use a workflow (SuiteFlow) for approvals, reminders, field defaults and record states that admins should be able to change without code. Use SuiteScript for integrations, dynamic searches, Suitelets, batch jobs and logic a workflow can&apos;t express. When a workflow needs one step it can&apos;t do, such as sublist logic, add a workflow action script as a custom action.
      </p>

      <H2>What each one is</H2>
      <p>
        Oracle&apos;s <a href={OVERVIEW} className={linkClass}>SuiteFlow overview</a> describes a workflow as a custom business process for a record type. It moves the record through states, runs actions in each state (like sending email or adding buttons), and changes state based on triggers and conditions. You build it in the Workflow Manager, under Customization &gt; Workflow &gt; Workflows.
      </p>
      <p>
        SuiteScript is NetSuite&apos;s JavaScript API. Oracle&apos;s guide on <a href={KNOW_WHEN} className={linkClass}>when to use SuiteFlow and SuiteScript</a> sums it up: use SuiteFlow for process automation and common UI or workflow changes, and SuiteScript when you need custom logic, integrations or behavior beyond workflow capabilities. It also says that if your team has no JavaScript developers, use SuiteFlow.
      </p>

      <H2>Workflow vs SuiteScript at a glance</H2>
      <DataTable
        label="NetSuite workflow and SuiteScript compared"
        headers={["", "Workflow (SuiteFlow)", "SuiteScript"]}
        rows={compareTable}
        cardsOnPhone
      />
      <p>
        Sources: Oracle&apos;s <a href={VS_PAGE} className={linkClass}>SuiteFlow vs. SuiteScript</a>, <a href={WA_SCRIPT} className={linkClass}>workflow action script</a> and <a href={USAGE_LIMITS} className={linkClass}>usage unit limits</a> pages. Our <Link href="/blogs/suitescript-governance-calculator" className={linkClass}>governance calculator</Link> lists the limit for each script type.
      </p>

      <H2>What both can do</H2>
      <p>
        Oracle says most tasks you can do in SuiteFlow can also be done in SuiteScript. These are possible in both:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        {bothList.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <H2>When a workflow is the better choice</H2>
      <p>
        Oracle suggests SuiteFlow for:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        {flowBest.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <p>
        The big advantage is ownership. An admin can see the states and change a condition without waiting for a developer. Oracle&apos;s advice is to plan the workflow first, because changing it later is hard once there are many states and actions.
      </p>

      <H2>What only SuiteScript can do</H2>
      <p>
        Oracle lists these as SuiteScript-only features:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        {scriptOnly.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <p>
        In practice this covers anything that talks to another system (a store, a 3PL, a shipping service), anything that processes many records at once, and any custom screen. For batch work, see <Link href="/blogs/suitescript-map-reduce-vs-scheduled-script" className={linkClass}>map/reduce vs scheduled script</Link>.
      </p>

      <H2>How to choose</H2>
      <Diagram
        name="workflow-vs-suitescript-choice"
        alt="Workflow or SuiteScript? For approvals, reminders and field defaults set by admins, use a workflow (SuiteFlow). With no JavaScript developer on the team, use a workflow. If a workflow needs sublist logic or a custom step, use a workflow plus a workflow action script. For calls to other systems, dynamic searches and Suitelets, use SuiteScript. For large batches of records, use SuiteScript: map/reduce or scheduled."
        caption="Many setups use both. Based on Oracle's SuiteFlow vs. SuiteScript pages."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1098 }}
      />

      <H2>The middle path: a workflow with a custom action</H2>
      <p>
        You don&apos;t always have to pick one. Oracle&apos;s <a href={CUSTOM_ACTION} className={linkClass}>Custom action</a> runs a workflow action script inside a workflow state. The workflow keeps the process visible to admins, and the script does the one step the Workflow Manager can&apos;t, such as reading sublist lines. The script can return a value that the workflow stores in a field with <strong>Store Result In</strong>.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Workflow action script example">
        <code>{actionCode}</code>
      </pre>
      <p>
        Two things to keep in mind from Oracle&apos;s pages. The custom action only appears if the script is deployed for the workflow&apos;s record type (or All Records). And all actions in one state share 1,000 usage units, so a heavy script leaves little room for the rest.
      </p>

      <H2>Workflow tips from Oracle</H2>
      <p>
        If you go with a workflow, Oracle&apos;s <a href={BEST_PRACTICES} className={linkClass}>SuiteFlow best practices</a> are:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>Combine workflows that have the same logic into one.</li>
        <li>Filter execution by context and event type, so the workflow doesn&apos;t run when it shouldn&apos;t.</li>
        <li>Change scheduled workflows on data that rarely changes into event-based workflows.</li>
        <li>Pick the right execution context, or workflows can run at the wrong time and cause errors.</li>
      </ul>
      <p>
        Workflows run on server triggers such as Before Record Load, Before Record Submit and After Record Submit. Oracle&apos;s <a href={EXECUTION_MODEL} className={linkClass}>trigger execution model</a> explains which actions run on each one. A script that runs at the same moment as a workflow on the same record is a common source of confusing results, so give each field one owner: either the workflow or the script sets it, not both.
      </p>

      <H2>Related guides</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/suitescript-client-vs-user-event-script" className={linkClass}>Client script vs user event script</Link>: which script type to use.</li>
        <li><Link href="/blogs/netsuite-rcrd-locked-by-wf" className={linkClass}>RCRD_LOCKED_BY_WF</Link>: when a workflow locks the record a script wants to edit.</li>
        <li><Link href="/blogs/suitescript-governance-calculator" className={linkClass}>SuiteScript governance calculator</Link>: check usage units before you build.</li>
        <li><Link href="/blogs/hire-suitescript-developer" className={linkClass}>How to hire a SuiteScript developer</Link>.</li>
        <li><Link href="/blogs/netsuite-next-customizations" className={linkClass}>NetSuite Next and your customizations</Link>: which scripts to test first.</li>
      </ul>
    </ArticleLayout>
  );
}
