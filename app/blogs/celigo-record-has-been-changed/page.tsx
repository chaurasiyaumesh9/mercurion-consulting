import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("celigo-record-has-been-changed");

export const metadata = getPostMetadata(post);

const DOCS = "https://docs.celigo.com/hc/en-us/articles";
const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const THREAD =
  "https://connective.celigo.com/t/failed-to-save-record-because-record-has-been-changed/657";

const causeTable = [
  ["Several updates for the same record arrive together", "The NetSuite connection runs more than one call at a time, so two calls save the same record at once"],
  ["Two flows update the same record", "For example, an order status flow and a tracking flow both touch the same sales order"],
  ["NetSuite scripts or workflows save the record again", "A user event script or workflow changes the record while Celigo is saving it"],
];

const fixTable = [
  ["Updates for one record arrive together", "Make sure updates for the same record do not run in parallel. Lower the concurrency level, or follow Celigo's guide to preserving record order"],
  ["Two flows touch the same record", "Run them at different times, or join them into one flow"],
  ["Error appears now and then", "Keep Auto-resolve on, so Celigo retries it as an intermittent error"],
  ["Error appears often", "Check the scripts and workflows on that record type in NetSuite"],
];

const faqs = [
  {
    question: "What does \"Record has been changed\" mean in Celigo?",
    answer:
      "NetSuite returned the error RCRD_HAS_BEEN_CHANGED. The record was changed by something else between the time the call read it and the time the call tried to save it, so NetSuite refused the save.",
  },
  {
    question: "Does Celigo retry this error automatically?",
    answer:
      "Yes, if Auto-resolve is on. In 2023 Celigo said this error is now classified as intermittent, and that integrator.io automatically retries intermittent errors when Auto-resolve is enabled on the flow.",
  },
  {
    question: "Will lowering concurrency fix it?",
    answer:
      "It often helps when several updates for the same record arrive together, because they stop running at the same time. It also makes the flow slower, so check whether the cause is concurrency or a NetSuite script first.",
  },
  {
    question: "Can a NetSuite script cause this error?",
    answer:
      "Yes. A user event script or workflow that loads and saves the same record again can collide with the save that Celigo is making. Busy sales orders with many scripts are the most common place to see it.",
  },
];

export default function CeligoRecordChangedPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Does this error keep coming back?"
      ctaText="We check the Celigo flow and the NetSuite scripts behind it, find what saves the record twice, and fix the cause."
      ctaButton="Send us the error"
      service={{
        href: "/services/celigo-netsuite-integration",
        label: "Celigo integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> &quot;Failed to save record because Record has been changed&quot; means two things tried to save the same NetSuite record at the same time. Usually it is parallel calls from Celigo, two flows updating one record, or a NetSuite script saving the record again. Keep Auto-resolve on for the occasional error, and find the cause if it happens often.
      </p>

      <H2>What the error means</H2>
      <p>
        In NetSuite&apos;s list of <a href={`${ORACLE}/section_N3539978.html`} className={linkClass}>error status codes</a>, this is <code>RCRD_HAS_BEEN_CHANGED</code>, with the message &quot;Record has been changed&quot;. Celigo shows it as &quot;Failed to save record because Record has been changed&quot;.
      </p>
      <p>
        A call reads the record, changes it and saves it. If something else saved the same record in between, NetSuite stops the second save so that it does not overwrite the first change. Nothing is broken in the record itself. The save simply lost the race. If the error comes from your own SuiteScript rather than Celigo, see <Link href="/blogs/netsuite-rcrd-has-been-changed" className={linkClass}>RCRD_HAS_BEEN_CHANGED in SuiteScript</Link>.
      </p>

      <H2>Why does Celigo get &quot;Record has been changed&quot;?</H2>
      <DataTable
        label="Common causes of the Record has been changed error in Celigo"
        headers={["Cause", "What happens"]}
        rows={causeTable}
      />

      <H2>Cause 1: parallel calls to the same record</H2>
      <p>
        In a <a href={THREAD} className={linkClass}>Celigo community thread</a>, Celigo&apos;s CTO explains the most common case. Several events or updates for the same record reach the flow, and the NetSuite connection has a concurrency level above 1. The updates go to NetSuite in parallel, and NetSuite returns this error when two of them collide.
      </p>
      <p>
        The fix is to stop updates for the same record from running at the same time. Celigo&apos;s guide to <a href={`${DOCS}/360050579791-Preserve-the-order-of-records-when-using-concurrency`} className={linkClass}>preserving the order of records when using concurrency</a> covers this. Setting the concurrency level to 1 also works, but every record then waits for the one before it.
      </p>

      <H2>Cause 2: two flows update the same record</H2>
      <p>
        One flow updates the order status, another adds tracking numbers, a third writes payment details. If they run at the same moment, they can collide on the same sales order. Look at which flows import into that record type and when they run. Space them out, or combine the updates into one flow.
      </p>

      <H2>Cause 3: NetSuite scripts and workflows</H2>
      <p>
        This is the cause people miss. In the same thread, an experienced integrator reports hitting the error on about 10% of sales order updates in an account with many user event scripts and workflows. Lowering concurrency in Celigo does not help when NetSuite itself is saving the record again.
      </p>
      <p>
        Two common patterns are worth checking:
      </p>
      <ul>
        <li><strong>An after submit script that saves the same record.</strong> In <a href={`${ORACLE}/section_4407992281.html`} className={linkClass}>afterSubmit</a> the record is read only, so a script that wants to change it must load it and save it again. That second save can collide with other saves.</li>
        <li><strong>A workflow with an after record submit action.</strong> Oracle says that for this trigger NetSuite <a href={`${ORACLE}/section_4103739018.html`} className={linkClass}>reloads the record, runs the action and saves it again</a> if the action changed it.</li>
      </ul>
      <p>
        A common fix is to set the field in a before submit script instead, so the change goes into the original save and no second save is needed. Test this in a sandbox first, because the script may depend on values that only exist after the record is saved.
      </p>

      <H2>How to find which script changes the record</H2>
      <ol>
        <li>In NetSuite, go to <strong>Customization &gt; Scripting &gt; Scripted Records</strong>. Oracle describes the <a href={`${ORACLE}/chapter_N2936246.html`} className={linkClass}>Scripted Records page</a> as the place to see every script and workflow on a record type.</li>
        <li>Open the record type, for example Sales Order, and look at the <a href={`${ORACLE}/subsect_1520896383.html`} className={linkClass}>user event scripts</a> and workflows listed for it.</li>
        <li>Note the time of the Celigo error. Check the execution logs of those scripts and the workflow history on the failed record at that time.</li>
        <li>Look at the record&apos;s system notes. They show which user or script changed the record just before the failed save.</li>
      </ol>

      <H2>How to fix it, step by step</H2>
      <DataTable
        label="How to fix the Record has been changed error in Celigo"
        headers={["What you see", "What to do"]}
        rows={fixTable}
      />
      <p>
        If Auto-resolve is not enough and you need a retry on your own schedule, the same thread suggests a scheduled flow that uses the Celigo <a href={`${DOCS}/7708779714715-Errors-API-endpoints#retry`} className={linkClass}>Errors API</a> to retry errors by their code. Treat this as a safety net, not the fix.
      </p>

      <H2>Should I just retry it?</H2>
      <p>
        For an occasional error, yes. In 2023 Celigo said this error is <a href={THREAD} className={linkClass}>classified as intermittent</a>, and that integrator.io retries intermittent errors automatically when Auto-resolve is enabled on the flow.
      </p>
      <p>
        If the error shows up on many records every day, retries hide the problem. Each retry is another call to NetSuite, and time sensitive updates arrive late. Find the cause.
      </p>

      <H2>When you need a developer</H2>
      <ul>
        <li>The error keeps coming back after concurrency and flow timing are checked.</li>
        <li>The record type has many user event scripts or workflows, and nobody knows what each one does.</li>
        <li>A script needs to move its logic from after submit to before submit.</li>
        <li>Several integrations, not only Celigo, update the same records.</li>
      </ul>

      <H2>Related reading</H2>
      <p>
        For other errors, such as time limits, request limits and duplicate orders, see <Link href="/blogs/celigo-netsuite-errors" className={linkClass}>Common Celigo NetSuite Errors and How to Fix Them</Link>. If you are setting up a store integration, see <Link href="/blogs/celigo-woocommerce-netsuite-integration" className={linkClass}>How to Connect WooCommerce and NetSuite with Celigo</Link>.
      </p>
    </ArticleLayout>
  );
}
