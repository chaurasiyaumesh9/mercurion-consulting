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

const post = getBlogPost("netsuite-sss-usage-limit-exceeded");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[15px] leading-relaxed";

const limitsTable = [
  ["User event", "1,000", "Per execution"],
  ["Client", "1,000", "Per script. A form-level and a record-level client script each get their own 1,000"],
  ["Suitelet", "1,000", "Per execution"],
  ["Workflow action", "1,000", "Shared by all actions in the same workflow state"],
  ["Mass update", "1,000", "Per record"],
  ["Portlet, event subscriber, custom tool", "1,000", "Per execution"],
  ["SSP application", "1,000", "Per execution"],
  ["RESTlet", "5,000", "Per call"],
  ["Scheduled", "10,000", "For the whole run. Cannot yield in SuiteScript 2.x"],
  ["Bundle and SDF installation", "10,000", "Per execution"],
  ["Custom plug-in", "10,000", "Per plug-in"],
  ["Map/reduce", "Per stage", "See the map/reduce section below"],
];

const mapReduceTable = [
  ["getInputData", "10,000 units, 60 minutes", "The stage ends and the script goes straight to summarize"],
  ["map", "1,000 units, 5 minutes", "That call ends, even mid-record. You can configure a retry for the same key"],
  ["reduce", "5,000 units, 15 minutes", "That call ends, even mid-record. You can configure a retry for the same key"],
  ["summarize", "10,000 units, 60 minutes", "The script stops"],
];

const costTable = [
  ["record.load, record.create, record.submitFields", "10", "2", "5"],
  ["record.save, record.delete", "20", "4", "10"],
  ["search.lookupFields", "1", "1", "1"],
  ["query.runSuiteQL", "10", "10", "10"],
];

const badCode = `// 30 units per sales order: load (10) + save (20)
ids.forEach((id) => {
  const order = record.load({ type: 'salesorder', id });
  order.setValue({ fieldId: 'memo', value: 'Checked' });
  order.save();
});`;

const goodCode = `// 10 units per sales order
ids.forEach((id) => {
  record.submitFields({
    type: 'salesorder',
    id,
    values: { memo: 'Checked' },
  });
});`;

const logCode = `const script = runtime.getCurrentScript();
log.debug('Units left', script.getRemainingUsage());`;

const faqs = [
  {
    question: "What does SSS_USAGE_LIMIT_EXCEEDED mean in NetSuite?",
    answer:
      "The script used more governance units than its script type allows, so NetSuite stopped it. A user event script has 1,000 units, a RESTlet 5,000 and a scheduled script 10,000.",
  },
  {
    question: "Can I increase the SuiteScript usage limit?",
    answer:
      "The limit is set by the script type. The fix is to use fewer units, or to move the work to a type that suits large jobs, such as a map/reduce script.",
  },
  {
    question: "Does NetSuite undo the work when the limit is reached?",
    answer:
      "Do not count on it. Oracle says the stopped script cannot be resumed and dependent work can be cut off midway. Records saved before the error can stay saved, so check the data before you run the script again.",
  },
  {
    question: "Why does the script only fail sometimes?",
    answer:
      "The units used usually depend on the data. An order with 5 lines may pass and one with 200 lines may fail, because the script does some work for every line.",
  },
  {
    question: "What is the usage limit for a map/reduce script?",
    answer:
      "There is no limit on the whole run. Each call is limited instead: 10,000 units for getInputData and summarize, 1,000 for each map call and 5,000 for each reduce call. Going over one of these throws SSS_USAGE_LIMIT_EXCEEDED for that call.",
  },
  {
    question: "Do all client scripts on a form share 1,000 units?",
    answer:
      "No. Oracle meters client scripts per script. A form-level client script and a record-level client script on the same record each get 1,000 units.",
  },
  {
    question: "Is SSS_USAGE_LIMIT_EXCEEDED the same as yielding in map/reduce?",
    answer:
      "No. Yielding is normal: after a map or reduce job uses 10,000 units in total, or runs longer than the Yield After Minutes setting, NetSuite ends the job cleanly and starts a new one. The error happens when a single map or reduce call goes over its own limit.",
  },
];

export default function UsageLimitPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Script stopping halfway through?"
      ctaText="Send us the error and the script name. We find which calls use the units, then reduce them or move the work to the right script type."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_USAGE_LIMIT_EXCEEDED</code> means your script ran out of governance units. Find the calls that repeat inside a loop, replace load-and-save with cheaper calls, and move large jobs to a map/reduce script.
      </p>

      <H2>What the error means</H2>
      <p>
        NetSuite gives each script a budget of usage units. Calls such as loading or saving a record spend some of it. When the budget runs out, NetSuite stops the script with the message &quot;Script Execution Usage Limit Exceeded&quot;. Oracle lists the <a href={`${ORACLE}/section_N3351480.html`} className={linkClass}>limits by script type</a> and the <a href={`${ORACLE}/section_4480364878.html`} className={linkClass}>map/reduce limits</a>:
      </p>
      <DataTable
        label="SuiteScript usage unit limits by script type"
        headers={["Script type", "Units allowed", "Note"]}
        rows={limitsTable}
        cardsOnPhone
      />
      <p>
        The SuiteScript debugger also stops at 1,000 units, so a long script can fail in the debugger and still run fine when deployed.
      </p>
      <Diagram
        name="sss-usage-limit-fixes"
        alt="SSS_USAGE_LIMIT_EXCEEDED: which fix? Look at where the units run out. If the same call repeats inside a loop, use submitFields instead of load and save, and read many records with one search or SuiteQL query. If a user waits while heavy work runs, let the user event or Suitelet submit a map/reduce task and finish. If a scheduled script has too much data, move it to map/reduce, because SuiteScript 2.x scheduled scripts cannot yield. If a map/reduce stage stops, do less work per key: each map call gets 1,000 units and each reduce call 5,000. Log getRemainingUsage() before and after each block to find the spot."
        caption="Where the units run out decides the fix. Limits from Oracle's SuiteScript governance guide."
        desktop={{ width: 800, height: 666 }}
        mobile={{ width: 360, height: 1075 }}
      />

      <H2>Which calls use the most units</H2>
      <p>
        The cost depends on the call and on the record type. These are common ones from Oracle&apos;s <a href={`${ORACLE}/section_157072844224.html`} className={linkClass}>API governance table</a>:
      </p>
      <DataTable
        label="Usage units for common SuiteScript calls"
        headers={["Call", "Transactions", "Custom records", "Other records"]}
        rows={costTable}
        cardsOnPhone
      />
      <p>
        So a user event script that loads and saves other sales orders spends 30 units on each one. It has used up its 1,000 units by the 34th order.
      </p>

      <H2>Step 1: find where the units go</H2>
      <p>
        Log the remaining units before and after each block of work. The check itself costs nothing.
        To estimate the total before you run the script, use our <Link href="/blogs/suitescript-governance-calculator" className={linkClass}>SuiteScript governance calculator</Link>.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code to log remaining usage units">
        <code>{logCode}</code>
      </pre>
      <p>
        Run it with a record that fails, not with a small test record. Look for a number that drops on every pass of a loop.
      </p>

      <H2>Step 2: replace load and save</H2>
      <p>
        If you only change body fields, you do not need to load the record. This version is costly:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Costly code that loads and saves each order">
        <code>{badCode}</code>
      </pre>
      <p>This one makes the same change for a third of the units:</p>
      <pre className={codeClass} tabIndex={0} aria-label="Cheaper code that uses submitFields">
        <code>{goodCode}</code>
      </pre>
      <p>
        These are simplified examples, so test yours in a sandbox. <a href={`${ORACLE}/section_4267283788.html`} className={linkClass}>record.submitFields</a> works for body fields that support inline editing. It cannot change sublist lines or address subrecords, so those still need a load and a save.
      </p>

      <H2>Step 3: read many records at once</H2>
      <p>
        Looking up one value per line is the other common cause. If a script needs the same three fields from 200 items, do not make 200 calls. Collect the item IDs, run one search or one SuiteQL query, and keep the result in an object that the loop reads from.
      </p>

      <H2>Step 4: move big jobs to map/reduce</H2>
      <p>
        Some jobs will never fit. A scheduled script in SuiteScript 2.x cannot pause and continue, because the yield and recovery point functions from 1.0 are gone. Oracle recommends a <a href={`${ORACLE}/section_164314457772.html`} className={linkClass}>map/reduce script for large amounts of data</a>. It splits the work into small parts, gives each part its own units, and reschedules itself between parts.
      </p>
      <p>
        If the slow work starts when a user saves a record, let the user event script submit a map/reduce task and finish. Submitting costs 20 units, and the user does not have to wait. We used map/reduce for <Link href="/blogs/netsuite-split-sales-order" className={linkClass}>splitting very large sales orders</Link>. To choose between the two, see <Link href="/blogs/suitescript-map-reduce-vs-scheduled-script" className={linkClass}>map/reduce vs scheduled script</Link>.
      </p>

      <H2>SSS_USAGE_LIMIT_EXCEEDED in a map/reduce script</H2>
      <p>
        Map/reduce has no limit on the whole run, but each function call has one. Oracle&apos;s <a href={`${ORACLE}/section_4480364878.html`} className={linkClass}>map/reduce governance</a> lists what happens when a call goes over:
      </p>
      <DataTable
        label="Map/reduce limits per function call and what happens when one is exceeded"
        headers={["Stage", "Limit per call", "What happens"]}
        rows={mapReduceTable}
        cardsOnPhone
      />
      <p>
        So the fix is not a bigger script, but smaller calls. Each map call should handle one record or one small group, and heavy lookups should not repeat inside every call. If getInputData fails, check whether it loads records or runs searches one by one. Returning a search or query is often cheaper than building the list yourself.
      </p>
      <p>
        Do not confuse this with yielding. After a map or reduce job has used 10,000 units in total, or has run longer than the deployment&apos;s Yield After Minutes (60 by default), NetSuite ends it cleanly and starts a new job. That is normal and is not an error.
      </p>

      <H2>Before you run it again</H2>
      <ul>
        <li>Check which records were already updated. The script may have stopped in the middle.</li>
        <li>Make the script safe to run twice, for example by skipping records it has already marked.</li>
        <li>Test with your largest order or customer, not an average one.</li>
      </ul>
      <p>
        A similar error, <Link href="/blogs/netsuite-sss-time-limit-exceeded" className={linkClass}>SSS_TIME_LIMIT_EXCEEDED</Link>, is about seconds, not units. A script can hit one without the other.
      </p>
    </ArticleLayout>
  );
}
