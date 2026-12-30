import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  Diagram,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { GovernanceCalculator } from "@/app/blogs/components/GovernanceCalculator";
import { getBlogPost } from "@/app/lib/blogPosts";
import { govApis } from "@/app/lib/governanceData";

const post = getBlogPost("suitescript-governance-calculator");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const API_GOVERNANCE = `${ORACLE}/section_157072844224.html`;
const SCRIPT_LIMITS = `${ORACLE}/section_N3351480.html`;
const MR_GOVERNANCE = `${ORACLE}/section_4480364878.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const limitsTable = [
  ["Scheduled script", "10,000", "All actions in one run combined"],
  ["Map/reduce: getInputData", "10,000", "Per call"],
  ["Map/reduce: map", "1,000", "Per call, for one key-value pair"],
  ["Map/reduce: reduce", "5,000", "Per call, for one key"],
  ["Map/reduce: summarize", "10,000", "Per call"],
  ["RESTlet", "5,000", "Per script"],
  ["Suitelet", "1,000", "All actions in one request combined"],
  ["User event script", "1,000", "Per script"],
  ["Client script", "1,000", "Per script; not shared with other client scripts on the form"],
  ["Mass update script", "1,000", "Per record"],
  ["Workflow action script", "1,000", "All actions in one workflow state combined"],
  ["Portlet script", "1,000", "Per script"],
  ["Bundle and SDF installation scripts", "10,000", "Per execution"],
  ["Custom plug-ins", "10,000", "Per plug-in"],
];

const recordTable = [
  ["record.load, create, copy, transform, submitFields", "10", "2", "5"],
  ["Record.save, record.delete", "20", "4", "10"],
];

const commonTable = [
  ["search.lookupFields", "1"],
  ["search.load, Search.runPaged, PagedData.fetch", "5"],
  ["ResultSet.getRange, ResultSet.each", "10"],
  ["query.runSuiteQL, query.runSuiteQLPaged", "10"],
  ["https.get, https.post, https.request", "10"],
  ["file.load", "10"],
  ["File.save, file.delete", "20"],
  ["email.send", "20"],
  ["render.transaction, render.xmlToPdf", "10"],
  ["ScheduledScriptTask.submit, MapReduceScriptTask.submit", "20"],
  ["SearchTask.submit, CsvImportTask.submit, SuiteQLTask.submit", "100"],
];

const usageCode = `const script = runtime.getCurrentScript();
log.debug('Units at start', script.getRemainingUsage());

orders.forEach((id) => {
  record.submitFields({ type: record.Type.SALES_ORDER, id, values: { memo: 'Checked' } });
});

log.debug('Units after updates', script.getRemainingUsage());`;

const faqs = [
  {
    question: "How many usage units does a scheduled script get?",
    answer:
      "10,000 usage units for all actions in one run combined, according to Oracle's Script Type Usage Unit Limits page. Suitelets and user event scripts get 1,000, and RESTlets 5,000.",
  },
  {
    question: "Why does record.load cost different amounts?",
    answer:
      "Oracle prices record calls by record category. record.load costs 10 units for a standard transaction record, 2 for a custom record and 5 for any other standard record, such as a customer or item. Record.save costs twice that: 20, 4 and 10.",
  },
  {
    question: "What happens when a script runs out of usage units?",
    answer:
      "NetSuite throws SSS_USAGE_LIMIT_EXCEEDED and stops the script or, in a map/reduce script, the current function call. See our guide to SSS_USAGE_LIMIT_EXCEEDED for the fixes.",
  },
  {
    question: "Do map/reduce scripts have a usage limit?",
    answer:
      "Not on the whole deployment. Oracle limits each function call instead: 10,000 units for getInputData and summarize, 1,000 for each map call and 5,000 for each reduce call. That is why large jobs fit better in map/reduce than in one scheduled script.",
  },
  {
    question: "Is this calculator exact?",
    answer:
      "It adds up Oracle's published cost for each call you list. Your real usage can differ if the script makes calls you did not list, or calls that depend on data, such as one search page per thousand results. Log getRemainingUsage() in a sandbox run to confirm.",
  },
];

export default function GovernanceCalculatorPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="A script keeps running out of units?"
      ctaText="Send us the script and the error. We find where the units go and change the design, for example moving the work to map/reduce or replacing load and save calls."
      ctaButton="Send us the script"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> pick your script type and record type, list the SuiteScript 2.1 calls your script makes once and for each record, and the calculator adds up the usage units against the limit. It uses Oracle&apos;s published costs for all {govApis.length} metered APIs, and tells you about how many records one run can handle.
      </p>

      <GovernanceCalculator />

      <H2>How the calculator works</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Script type</strong> sets the limit, from Oracle&apos;s <a href={SCRIPT_LIMITS} className={linkClass}>script type usage unit limits</a>.</li>
        <li><strong>Record type</strong> changes the cost of <code>N/record</code> calls, which Oracle prices by record category.</li>
        <li><strong>Calls made once</strong> are counted one time. <strong>Calls made for each record</strong> are multiplied by the number of records.</li>
        <li>The unit cost of every call comes from Oracle&apos;s <a href={API_GOVERNANCE} className={linkClass}>SuiteScript 2.1 API Governance</a> table. Calls that Oracle lists as free, such as <code>search.create</code> or <code>Record.setValue</code>, are not in the list because they use no units.</li>
      </ul>

      <H2>Usage unit limits by script type</H2>
      <DataTable
        label="SuiteScript usage unit limits by script type, according to Oracle"
        headers={["Script type", "Units", "Applies to"]}
        rows={limitsTable}
        cardsOnPhone
      />
      <p>
        The map/reduce limits come from Oracle&apos;s <a href={MR_GOVERNANCE} className={linkClass}>map/reduce governance</a> page. Each stage also has time and instruction limits, which this calculator does not check. Not sure which type to use? See <Link href="/blogs/suitescript-map-reduce-vs-scheduled-script" className={linkClass}>map/reduce vs scheduled script</Link>.
      </p>

      <H2>What record calls cost</H2>
      <p>
        Oracle groups records into three categories, and custom records are the cheapest:
      </p>
      <DataTable
        label="Usage units for N/record calls by record category, according to Oracle"
        headers={["Call", "Transaction", "Custom record", "Other standard record"]}
        rows={recordTable}
        cardsOnPhone
      />
      <p>
        Oracle&apos;s own example: a scheduled script that calls <code>record.transform</code> twice and <code>email.send</code> once uses 24 to 40 units, depending on the record type.
      </p>

      <H2>Other calls that use units</H2>
      <DataTable
        label="Usage units for common SuiteScript 2.1 calls, according to Oracle"
        headers={["Call", "Units"]}
        rows={commonTable}
      />

      <Diagram
        name="governance-calculator-tips"
        alt="Ways to use fewer usage units. You only read a few fields: search.lookupFields costs 1 unit, not record.load. You change a few body fields: record.submitFields costs 10, not load plus save at 30. A big batch in one scheduled script: in map/reduce each map call gets 1,000 units. You are not sure where units go: log getRemainingUsage() as the script runs. Still over the limit: split the work into smaller runs."
        caption="Unit costs from Oracle's SuiteScript 2.1 API Governance table, for transaction records."
        desktop={{ width: 800, height: 577 }}
        mobile={{ width: 360, height: 1075 }}
      />

      <H2>Check the real usage</H2>
      <p>
        The calculator gives an estimate. To see the real number, log the remaining units before and after each part of the script in a sandbox run:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that logs remaining usage units before and after updating records">
        <code>{usageCode}</code>
      </pre>
      <p>
        If the script already fails, our guide to <Link href="/blogs/netsuite-sss-usage-limit-exceeded" className={linkClass}>SSS_USAGE_LIMIT_EXCEEDED</Link> shows how to find the expensive calls and fix them. For long-running scripts, see also <Link href="/blogs/netsuite-sss-time-limit-exceeded" className={linkClass}>SSS_TIME_LIMIT_EXCEEDED</Link>.
      </p>
    </ArticleLayout>
  );
}
