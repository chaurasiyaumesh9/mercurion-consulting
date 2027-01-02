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

const post = getBlogPost("suitescript-map-reduce-vs-scheduled-script");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const MR_TYPE = `${ORACLE}/section_4387799161.html`;
const SCHED_TYPE = `${ORACLE}/section_4387799491.html`;
const MR_GOV = `${ORACLE}/section_4480364878.html`;
const MR_STAGES = `${ORACLE}/bridgehead_4387802529.html`;
const MR_YIELD = `${ORACLE}/section_1518645558.html`;
const MR_BEST = `${ORACLE}/section_0801064715.html`;
const GOVERNANCE = `${ORACLE}/section_N3351480.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const compare = [
  ["Best for", "Large data sets split into small, independent parts", "One job that runs once, on a schedule or on demand"],
  ["Usage limit", "Per call: getInputData 10,000, map 1,000, reduce 5,000, summarize 10,000 units", "10,000 units for the whole run"],
  ["Time limit", "Per call: getInputData 60 min, map 5 min, reduce 15 min, summarize 60 min", "Set by the scheduled script governance rules"],
  ["Goes past the limit", "Yields automatically after a map or reduce call and goes on in a new job", "No yield in SuiteScript 2.x; the run stops with an error"],
  ["Parallel work", "Map and reduce can run at the same time", "Runs as one job"],
  ["Grouping", "Shuffle groups values by key for reduce", "You group the data yourself"],
  ["Restart after a server disruption", "Restarts; you must handle data written twice", "See Oracle's Scheduled Script Handling of Server Restarts"],
  ["Started by", "Schedule, deployment record, or task.MapReduceScriptTask", "Schedule, deployment record, or task.ScheduledScriptTask"],
];

const mrCode = `/**
 * @NApiVersion 2.1
 * @NScriptType MapReduceScript
 */
define(['N/search', 'N/record'], (search, record) => {
  // Return the search itself, not its results
  const getInputData = () => search.create({
    type: search.Type.INVOICE,
    filters: [['status', 'anyof', 'CustInvc:A'], 'and', ['mainline', 'is', 'T']],
    columns: ['entity'],
  });

  // One small step per invoice: pair it with its customer
  const map = (ctx) => {
    const r = JSON.parse(ctx.value);
    ctx.write({ key: r.values.entity.value, value: r.id });
  };

  // One group per customer
  const reduce = (ctx) => {
    log.audit('Customer ' + ctx.key, ctx.values.length + ' open invoices');
  };

  const summarize = (s) => {
    s.mapSummary.errors.iterator().each((key, e) => { log.error(key, e); return true; });
  };

  return { getInputData, map, reduce, summarize };
});`;

const faqs = [
  {
    question: "What is the difference between a map/reduce and a scheduled script in NetSuite?",
    answer:
      "Both are server scripts that can run on a schedule. Oracle says map/reduce is designed for large amounts of data that can be split into small, independent parts, runs them in parallel, and yields automatically when it reaches some limits. A scheduled script runs as one job with 10,000 usage units for the whole run.",
  },
  {
    question: "When should I use a scheduled script instead of map/reduce?",
    answer:
      "Oracle's best practices say that if a script does complex work in a single function, such as loading and saving several records or transforming several records, consider a different script type such as a scheduled script. Scheduled scripts also suit small jobs that stay well under 10,000 units.",
  },
  {
    question: "Can a SuiteScript 2.x scheduled script yield?",
    answer:
      "No. Oracle's governance page says SuiteScript 2.1 has no method to set recovery points or yield in a scheduled script, and suggests a map/reduce script for long runs. Oracle's yielding page notes this is different from SuiteScript 1.0 scheduled scripts.",
  },
  {
    question: "What are the map/reduce governance limits?",
    answer:
      "Per function call, Oracle lists getInputData 10,000 units and 60 minutes, map 1,000 units and 5 minutes, reduce 5,000 units and 15 minutes, and summarize 10,000 units and 60 minutes. There is also a soft limit of 10,000 units per map or reduce job, after which the job yields, and a 200MB limit on persisted data.",
  },
  {
    question: "Why does my map/reduce script process some records twice?",
    answer:
      "Oracle says a map/reduce script can be interrupted at any time by an application server disruption and is then restarted. Write map and reduce so running them again for the same key does no harm, for example by checking whether the record was already updated.",
  },
];

export default function MapReduceVsScheduledPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Not sure which script type fits?"
      ctaText="Tell us what the job does and how much data it handles. We pick the right script type, write it, and make it safe to rerun."
      ctaButton="Talk to us about your script"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> use a map/reduce script when you process many records with the same small step for each, especially if the total work may pass 10,000 usage units. It splits the data, runs parts in parallel and yields automatically. Use a scheduled script for a smaller job on a timer, or when each item needs a long, complex series of steps. Oracle itself says to use map/reduce for large data sets.
      </p>

      <Diagram
        name="map-reduce-vs-scheduled-choice"
        alt="Map/reduce or scheduled script? Many records, same small step for each: map/reduce. Work may pass 10,000 units in total: map/reduce, it yields and goes on. Group results by customer, item or date: map/reduce, reduce stage. Long, complex steps for each item: scheduled script, or split the work. Small job on a timer, well under 10,000 units: scheduled script."
        caption="Start from the size and shape of the work. Based on Oracle's map/reduce and scheduled script pages."
        desktop={{ width: 800, height: 577 }}
        mobile={{ width: 360, height: 1075 }}
      />

      <H2>What Oracle says about each</H2>
      <p>
        <a href={MR_TYPE} className={linkClass}>Map/reduce</a>: Oracle says it is designed for scripts that handle large amounts of data, best when the data divides into small, independent parts. The framework creates enough jobs to process them, and can run them in parallel. It can run manually or on a schedule, like a scheduled script.
      </p>
      <p>
        <a href={SCHED_TYPE} className={linkClass}>Scheduled script</a>: server scripts run by SuiteCloud Processors, once in the future, on a recurring schedule, or on demand from the deployment record or task.ScheduledScriptTask. Oracle adds a note on that page: to handle large data sets, use map/reduce instead.
      </p>

      <H2>Side by side</H2>
      <p>
        From Oracle&apos;s <a href={MR_GOV} className={linkClass}>Map/Reduce Governance</a>, <a href={MR_YIELD} className={linkClass}>Map/Reduce Yielding</a> and <a href={GOVERNANCE} className={linkClass}>script type usage limits</a> pages:
      </p>
      <DataTable
        label="Map/reduce and scheduled scripts compared, from Oracle's SuiteScript pages"
        headers={["", "Map/reduce", "Scheduled script"]}
        rows={compare}
        cardsOnPhone
      />

      <H2>How map/reduce works</H2>
      <p>
        Oracle&apos;s <a href={MR_STAGES} className={linkClass}>Map/Reduce Script Stages</a> page lists five stages, run in order:
      </p>
      <ol className="list-decimal pl-6 space-y-2">
        <li><strong>getInputData</strong> (required): gets the data. Runs once, in sequence.</li>
        <li><strong>map</strong>: one key-value pair per call. Calls can run at the same time.</li>
        <li><strong>shuffle</strong>: groups values by key. Automatic; you can&apos;t touch it.</li>
        <li><strong>reduce</strong>: one group per call. Calls can run at the same time.</li>
        <li><strong>summarize</strong> (optional): report on the run, write a file or send an email.</li>
      </ol>
      <p>You need at least one of map and reduce. A sketch that groups open invoices by customer:</p>
      <pre className={codeClass} tabIndex={0} aria-label="Map/reduce script that groups open invoices by customer">
        <code>{mrCode}</code>
      </pre>

      <H2>Map/reduce rules that catch people out</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Return the search, not its results:</strong> <a href={MR_BEST} className={linkClass}>Oracle&apos;s best practices</a> say getInputData should return a search object or a saved search reference; the search then gets a more generous time limit.</li>
        <li><strong>Keep map and reduce light:</strong> each call has its own limit (map 1,000 units, reduce 5,000). Going over throws SSS_USAGE_LIMIT_EXCEEDED for that call.</li>
        <li><strong>Data between stages is a string:</strong> values are JSON strings; use JSON.parse. Keys must be under 3,000 characters and values under 10 MB.</li>
        <li><strong>Persisted data:</strong> no more than 200MB at any time, counting keys and values not yet processed.</li>
        <li><strong>Plan for restarts:</strong> a server disruption restarts the script, so make each step safe to run twice.</li>
        <li><strong>Yield After Minutes:</strong> on the deployment, 3 to 60 (default 60). Jobs yield between calls, never in the middle of one.</li>
      </ul>

      <H2>When a scheduled script is still the right choice</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li>A nightly job that touches a few records, well under 10,000 units.</li>
        <li>Work that must happen in strict order, as one job.</li>
        <li>Each item needs a long chain of loads, transforms and saves, which Oracle says map/reduce is less suited for.</li>
      </ul>
      <p>
        If a scheduled script keeps hitting 10,000 units, move it to map/reduce rather than splitting it into chained scheduled runs.
      </p>

      <H2>Related guides</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/suitescript-governance-calculator" className={linkClass}>SuiteScript governance calculator</Link>: add up usage units per script type.</li>
        <li><Link href="/blogs/netsuite-sss-usage-limit-exceeded" className={linkClass}>SSS_USAGE_LIMIT_EXCEEDED</Link>: what to do when a script runs out of units.</li>
        <li><Link href="/blogs/netsuite-sss-time-limit-exceeded" className={linkClass}>SSS_TIME_LIMIT_EXCEEDED</Link>: when a script runs too long.</li>
        <li><Link href="/blogs/suitescript-client-vs-user-event-script" className={linkClass}>Client script vs user event script</Link>: where form and record logic should run.</li>
        <li><Link href="/blogs/suitescript-2-0-vs-2-1" className={linkClass}>SuiteScript 2.0 vs 2.1</Link>.</li>
        <li><Link href="/blogs/netsuite-failed-to-submit-job-request-1" className={linkClass}>FAILED_TO_SUBMIT_JOB_REQUEST_1</Link>: a script could not start a background job.</li>
      </ul>
    </ArticleLayout>
  );
}
