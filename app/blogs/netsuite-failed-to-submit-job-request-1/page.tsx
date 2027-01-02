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

const post = getBlogPost("netsuite-failed-to-submit-job-request-1");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const MR_SUBMIT = `${ORACLE}/section_453639770507.html`;
const SS_SUBMIT = `${ORACLE}/section_460871520995.html`;
const MR_FROM_SCRIPT = `${ORACLE}/section_1508887826.html`;
const MULTIPLE = `${ORACLE}/section_1510974473.html`;
const SS_DEPLOYMENT = `${ORACLE}/section_1508948655.html`;
const MR_DEPLOYMENT = `${ORACLE}/section_1509578980.html`;
const CHECK_STATUS = `${ORACLE}/section_4345805891.html`;
const TASK_STATUS = `${ORACLE}/section_4345807357.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const checkTable = [
  ["Unfinished task", "No earlier run of the same script and deployment is still unfinished", "Map/Reduce or Scheduled Script Status page"],
  ["Deployed box", "Checked", "Script deployment record"],
  ["Status field", "Not Scheduled", "Script deployment record"],
  ["IDs", "scriptId and deploymentId belong together and exist in this account", "Your code and the deployment record"],
  ["Role", "Administrator, or a role with the script scheduling permissions", "The role that runs the calling script"],
];

const submitCode = `/**
 * @NApiVersion 2.1
 */
define(['N/task', 'N/log'], (task, log) => {
  const startImport = () => {
    try {
      const mr = task.create({
        taskType: task.TaskType.MAP_REDUCE,
        scriptId: 'customscript_order_import'
        // no deploymentId: NetSuite picks a free deployment
      });
      const taskId = mr.submit();
      log.audit('Submitted', taskId);
      return taskId;
    } catch (e) {
      // e.message carries the reason NetSuite gave
      log.error(e.name, e.message);
      return null; // the work is still waiting: pick it up later
    }
  };

  return { startImport };
});`;

const queueCode = `// In the triggering script: save the work first
record.submitFields({
  type: record.Type.SALES_ORDER,
  id: orderId,
  values: { custbody_needs_sync: true } // your own checkbox field
});

// Then try to start the job. If it is already running, that is fine:
// the order is still flagged for the next run.
try {
  task.create({
    taskType: task.TaskType.SCHEDULED_SCRIPT,
    scriptId: 'customscript_order_sync',
    deploymentId: 'customdeploy_order_sync'
  }).submit();
} catch (e) {
  log.audit('Sync not submitted', e.name + ': ' + e.message);
}`;

const faqs = [
  {
    question: "What does FAILED_TO_SUBMIT_JOB_REQUEST_1 mean in NetSuite?",
    answer:
      "A script called submit() on a task and NetSuite could not accept it. Oracle's message is Failed to submit job request: {reason}, so read the text after the colon. A common cause is that the same script deployment still has an unfinished run.",
  },
  {
    question: "Can I run the same map/reduce deployment twice at once?",
    answer:
      "No. Oracle says a deployment that is submitted and not finished cannot be submitted again. To run instances side by side, create more deployments of the script and leave deploymentId empty so NetSuite picks a free one.",
  },
  {
    question: "Does raising the Concurrency Limit fix it?",
    answer:
      "No. Oracle says the concurrency limit controls how many processors work on one deployment's jobs. It does not allow more than one unfinished task for the same deployment.",
  },
  {
    question: "Can a script with Status set to Scheduled be submitted from code?",
    answer:
      "For scheduled scripts, Oracle's deployment record page says you cannot submit on demand while the status is Scheduled. Use a deployment set to Not Scheduled for submissions from code.",
  },
  {
    question: "Why does submit() return no task ID?",
    answer:
      "Oracle says that when a scheduled or map/reduce script resubmits its own deployment, the resubmit waits until the current run completes, and no task ID is returned at that moment.",
  },
];

export default function FailedToSubmitJobPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Background jobs failing to start?"
      ctaText="Send us the full error and the script that submits the job. We find why the task is rejected and make sure no work gets lost."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">FAILED_TO_SUBMIT_JOB_REQUEST_1</code> (&quot;Failed to submit job request: {"{reason}"}&quot;) means NetSuite rejected a script&apos;s request to start a scheduled or map/reduce job. Read the reason after the colon first. Then check that the same deployment has no unfinished run, its Deployed box is checked, and its Status is Not Scheduled. If jobs overlap often, add more deployments or queue the work for one job to pick up.
      </p>

      <H2>What the error means</H2>
      <p>
        You see it when a server script uses the N/task module to start another job. Oracle lists the code under both <a href={SS_SUBMIT} className={linkClass}>ScheduledScriptTask.submit()</a> and <a href={MR_SUBMIT} className={linkClass}>MapReduceScriptTask.submit()</a>, with the same message and the note that it is thrown when the task cannot be submitted.
      </p>
      <p>
        The code alone does not say why. The <code>{"{reason}"}</code> part of the message does, so log the whole message before you change anything.
      </p>

      <H2>What should you check first?</H2>
      <DataTable
        label="Checks for a job that cannot be submitted"
        headers={["Check", "What it should be", "Where to look"]}
        rows={checkTable}
        cardsOnPhone
      />

      <Diagram
        name="failed-to-submit-job-request-fixes"
        alt="FAILED_TO_SUBMIT_JOB_REQUEST_1: what to check. If the same deployment is still running, wait for it or add another deployment. If the Deployed box is not checked, check it on the deployment record. If the deployment Status is not Not Scheduled, set it to Not Scheduled. If many records each submit the job, flag the records and let one job collect them. If the cause is still unclear, log the full message and read the reason."
        caption="Common checks before resubmitting. Based on Oracle's N/task and deployment pages."
        desktop={{ width: 800, height: 599 }}
        mobile={{ width: 360, height: 1154 }}
      />

      <H2>Is the same deployment still running?</H2>
      <p>
        Oracle&apos;s guide to <a href={MULTIPLE} className={linkClass}>submitting multiple deployments</a> says a deployment that is already submitted and not finished cannot be submitted again. It also says that trying from a script gives a <code className="[overflow-wrap:anywhere]">MAP_REDUCE_ALREADY_RUNNING</code> error for map/reduce. Scheduled scripts follow the same one-at-a-time rule.
      </p>
      <p>
        This is why a script can work in testing and fail in production. A user event that submits a job runs fine for one record, then fails when an import or integration saves many records close together and the first job has not finished.
      </p>

      <H2>Fix 1: add more deployments</H2>
      <p>
        Create several deployments of the script, each <a href={MR_DEPLOYMENT} className={linkClass}>Deployed and set to Not Scheduled</a>. For map/reduce, leave <code>deploymentId</code> out. Oracle says NetSuite then <a href={MR_FROM_SCRIPT} className={linkClass}>finds an available deployment</a>: one that is Not Scheduled, Deployed and has no unfinished instance.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Submitting a map/reduce task and logging the reason if it fails">
        <code>{submitCode}</code>
      </pre>
      <p>
        More deployments only raise the ceiling. If all of them are busy, the next submit can still fail, so your code has to cope with that. Raising the Concurrency Limit does not help here, because it applies to the processors working on one deployment.
      </p>

      <H2>Fix 2: save the work, then submit</H2>
      <p>
        Our advice for jobs triggered by record saves: do not depend on every submit succeeding. Mark the record as waiting, then try to start the job. The job searches for all marked records and clears each mark when done, so a rejected submit does not lose anything.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Flagging a record before submitting a scheduled script">
        <code>{queueCode}</code>
      </pre>
      <p>
        Pair this with a second deployment of the job that runs on a schedule, to pick up records marked after the last run had already searched. The two runs can overlap, so make the job safe if both see the same record. Oracle also advises running the triggering script or workflow only in the execution contexts where the submission is needed, to avoid duplicate submissions.
      </p>

      <H2>Is the deployment set up for on-demand runs?</H2>
      <p>
        The <a href={SS_DEPLOYMENT} className={linkClass}>scheduled script deployment record</a> has two settings that block a submit from code:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Deployed is not checked:</strong> Oracle says the script cannot be submitted programmatically.</li>
        <li><strong>Status is Scheduled:</strong> the script runs from the Schedule subtab and cannot be submitted on demand.</li>
      </ul>
      <p>
        Also watch for <strong>Testing</strong>. Oracle&apos;s <a href={SS_SUBMIT} className={linkClass}>submit() page</a> says a deployment in Testing is not placed into the scheduling queue. For map/reduce, Oracle likewise says to set Status to Not Scheduled before submitting from a script.
      </p>

      <H2>Does the role have permission?</H2>
      <p>
        A submitted job is started by the script that calls it. For map/reduce, Oracle says you need the Administrator role, or a role with the SuiteScript and SuiteScript Scheduling permissions. For scheduled scripts, Oracle names the Administrator role or the SuiteScript Scheduling permission. A user event that submits a job must be triggered by a role that has it, so a script that works for you can fail for a sales user. Our <Link href="/blogs/netsuite-insufficient-permission" className={linkClass}>INSUFFICIENT_PERMISSION guide</Link> shows how to find which role a script runs with.
      </p>

      <H2>How do you check on a submitted job?</H2>
      <p>
        When <code>submit()</code> returns a task ID, pass it to <a href={CHECK_STATUS} className={linkClass}>task.checkStatus()</a>. The <a href={TASK_STATUS} className={linkClass}>task.TaskStatus</a> values are PENDING, PROCESSING, COMPLETE and FAILED. In the UI, use the Map/Reduce Script Status or Scheduled Script Status page.
      </p>
      <p>
        One special case: a script that resubmits its own deployment gets no task ID, because Oracle holds the resubmit until the current run completes. Do not treat an empty ID there as a failure. Each <code>submit()</code> call for a scheduled or map/reduce task also costs 20 governance units, so avoid calling it in a long retry loop. See our <Link href="/blogs/netsuite-sss-usage-limit-exceeded" className={linkClass}>usage limit guide</Link> if units are already tight.
      </p>

      <H2>Related guides</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/suitescript-map-reduce-vs-scheduled-script" className={linkClass}>Map/reduce vs scheduled script</Link>: pick the right job type.</li>
        <li><Link href="/blogs/netsuite-sss-usage-limit-exceeded" className={linkClass}>SSS_USAGE_LIMIT_EXCEEDED</Link>: when a script runs out of units.</li>
        <li><Link href="/blogs/netsuite-sss-time-limit-exceeded" className={linkClass}>SSS_TIME_LIMIT_EXCEEDED</Link>: when a script runs too long.</li>
        <li><Link href="/blogs/netsuite-insufficient-permission" className={linkClass}>INSUFFICIENT_PERMISSION</Link>: role problems in scripts.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link> we have guides for.</li>
      </ul>
    </ArticleLayout>
  );
}
