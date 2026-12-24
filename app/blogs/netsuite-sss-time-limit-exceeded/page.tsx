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

const post = getBlogPost("netsuite-sss-time-limit-exceeded");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const TIME_LIMITS = `${ORACLE}/section_161591009480.html`;
const MAP_REDUCE = `${ORACLE}/section_4480364878.html`;
const HTTPS_REQUEST = `${ORACLE}/section_4567630582.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const limitsTable = [
  ["User event, client, Suitelet, RESTlet", "300 seconds (5 minutes)"],
  ["Workflow action, mass update, portlet", "300 seconds (5 minutes)"],
  ["Event subscriber, custom tool, custom record action, SSP", "300 seconds (5 minutes)"],
  ["Map/reduce: each map call", "300 seconds (5 minutes)"],
  ["Map/reduce: each reduce call", "900 seconds (15 minutes)"],
  ["Map/reduce: getInputData and summarize", "3,600 seconds (60 minutes)"],
  ["Scheduled", "3,600 seconds (60 minutes)"],
  ["Bundle and SDF installation, custom plug-ins", "3,600 seconds (60 minutes)"],
  ["SuiteScript 2.1 debugger", "300 seconds (5 minutes)"],
];

const pluginTable = [
  ["Custom GL Lines", "30 seconds"],
  ["Tax Engine", "60 seconds"],
  ["Payment Processing, Shipping Partners, Promotions", "300 seconds"],
  ["Bank Statement Parser, Financial Institution Parser", "1,800 seconds"],
  ["Financial Institution Connectivity", "3,600 seconds"],
];

const compareTable = [
  ["What is limited", "Governance units spent by API calls", "Seconds the script runs"],
  ["Typical cause", "The same API call repeated in a loop", "Slow work: searches, saves that trigger other scripts, outside calls"],
  ["User event limit", "1,000 units", "300 seconds"],
  ["Scheduled limit", "10,000 units", "3,600 seconds"],
  ["How to see it", "getRemainingUsage()", "Log the elapsed time"],
];

const timingCode = `const started = Date.now();
const elapsed = () => ((Date.now() - started) / 1000).toFixed(1) + 's';

// ... search for open orders ...
log.debug('After search', elapsed());

// ... update each order ...
log.debug('After updates', elapsed());`;

const faqs = [
  {
    question: "What does SSS_TIME_LIMIT_EXCEEDED mean in NetSuite?",
    answer:
      "The script ran longer than its script type allows, so NetSuite stopped it. Most server scripts, such as user event scripts, Suitelets and RESTlets, have 300 seconds. Scheduled scripts have 3,600 seconds.",
  },
  {
    question: "What is the time limit for a NetSuite scheduled script?",
    answer:
      "3,600 seconds, which is 60 minutes, per execution. Scheduled scripts in SuiteScript 2.x cannot yield, so large jobs should move to a map/reduce script.",
  },
  {
    question: "What is the difference between SSS_TIME_LIMIT_EXCEEDED and SSS_USAGE_LIMIT_EXCEEDED?",
    answer:
      "The time limit counts seconds. The usage limit counts governance units spent by API calls. A script can hit one without the other: a few slow searches can run out of time with units to spare, and many cheap calls can run out of units quickly.",
  },
  {
    question: "Can I increase the SuiteScript time limit?",
    answer:
      "No. The limit is set by the script type. Make the work faster, split it into smaller pieces, or move it to a script type with a longer limit, such as map/reduce.",
  },
  {
    question: "Why does a slow outside API call cause a different error?",
    answer:
      "Calls made with N/http or N/https have their own timeouts: 5 seconds to connect and 45 seconds to send the payload. Going over those can give SSS_REQUEST_TIME_EXCEEDED, which is a separate error from the script's own time limit.",
  },
];

export default function TimeLimitPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Script running out of time?"
      ctaText="Send us the error and the script name. We find where the time goes, then speed up the work or move it to the right script type."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_TIME_LIMIT_EXCEEDED</code> means your script ran longer than its script type allows: usually 300 seconds, or 3,600 for scheduled scripts. Log the elapsed time to find the slow step. Then make that step faster, split the work into smaller pieces, or move it to a map/reduce script.
      </p>

      <H2>What the error means</H2>
      <p>
        Every server script and plug-in has a limit on how long one execution can run. When it is exceeded, NetSuite throws SSS_TIME_LIMIT_EXCEEDED and stops the script. Work done before that point can stay saved, so check the data before you run it again.
      </p>
      <p>
        Oracle also notes that a script can run for a long time <strong>without</strong> this error, for example when it triggers many user event scripts or workflows, or runs database work that takes long in total. So a slow script is not always stopped. It can just be slow.
      </p>

      <H2>SuiteScript time limits by script type</H2>
      <p>
        These are the limits from Oracle&apos;s <a href={TIME_LIMITS} className={linkClass}>script execution time limits</a>:
      </p>
      <DataTable
        label="SuiteScript time limits by script type"
        headers={["Script type", "Time limit"]}
        rows={limitsTable}
      />
      <Diagram
        name="suitescript-time-limits"
        alt="SuiteScript time limits by script type. 5 minutes, 300 seconds: user event, client, Suitelet, RESTlet, workflow action, mass update, portlet, each map call in map/reduce, and the SuiteScript 2.1 debugger. 15 minutes, 900 seconds: each reduce call in map/reduce. 60 minutes, 3,600 seconds: scheduled scripts, map/reduce getInputData and summarize, bundle and SDF installation, custom plug-ins. Over the limit, NetSuite stops the script with SSS_TIME_LIMIT_EXCEEDED."
        caption="Most scripts get 5 minutes. Only a few types get an hour. Based on Oracle's SuiteScript governance guide."
        desktop={{ width: 800, height: 509 }}
        mobile={{ width: 360, height: 922 }}
      />
      <p>
        Some core plug-ins have much shorter limits, which catches people out:
      </p>
      <DataTable
        label="Time limits for some NetSuite core plug-ins"
        headers={["Core plug-in", "Time limit"]}
        rows={pluginTable}
      />

      <H2>Time limit vs usage limit</H2>
      <p>
        These two errors are often confused. The fixes overlap, but finding the cause is different. For the unit limit, see <Link href="/blogs/netsuite-sss-usage-limit-exceeded" className={linkClass}>SSS_USAGE_LIMIT_EXCEEDED</Link>.
      </p>
      <DataTable
        label="SSS_TIME_LIMIT_EXCEEDED compared with SSS_USAGE_LIMIT_EXCEEDED"
        headers={["", "SSS_USAGE_LIMIT_EXCEEDED", "SSS_TIME_LIMIT_EXCEEDED"]}
        rows={compareTable}
        cardsOnPhone
      />

      <H2>Step 1: find the slow step</H2>
      <p>
        Log the elapsed time after each block of work. Run it with a record or a batch that fails, not a small test.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code to log elapsed time in a script">
        <code>{timingCode}</code>
      </pre>
      <p>
        Logging every line of a long loop is itself slow and adds to the time. Log every 50 or 100 records instead.
      </p>

      <H2>Step 2: look for these common causes</H2>
      <ul>
        <li><strong>Saves that trigger other scripts.</strong> Each record your script saves can run its own user event scripts and workflows, so the whole job takes much longer than your own code suggests. Oracle notes this does not always end in this error, but it is a common reason a job is slow. Check what is deployed on the records you save, and whether those scripts need to run in this context.</li>
        <li><strong>Slow searches.</strong> A saved search with many joins, formulas or summary columns can take a long time, and running it once per line multiplies that. Run one search for all lines, and return only the columns you use. If the search itself times out, see <Link href="/blogs/netsuite-sss-search-timeout" className={linkClass}>SSS_SEARCH_TIMEOUT</Link>.</li>
        <li><strong>Outside calls.</strong> A slow external API makes your script wait. Calls through N/http and N/https have their own <a href={HTTPS_REQUEST} className={linkClass}>timeouts</a>: 5 seconds to connect and 45 seconds to send the payload, which can raise SSS_REQUEST_TIME_EXCEEDED instead.</li>
        <li><strong>Too much work in one execution.</strong> A user event script that updates hundreds of related records will run out of time sooner or later, however fast each step is.</li>
      </ul>

      <H2>Step 3: move big jobs out of the user&apos;s way</H2>
      <p>
        If the work starts when someone saves a record, let the user event script submit a map/reduce task and finish. The user does not wait, and the work gets a script type designed for large jobs. A scheduled script is also limited to 60 minutes and cannot pause and continue in SuiteScript 2.x, so long scheduled jobs should move to map/reduce too.
      </p>

      <H2>SSS_TIME_LIMIT_EXCEEDED in a map/reduce script</H2>
      <p>
        Map/reduce has no limit on the whole run, but each function call has one, according to Oracle&apos;s <a href={MAP_REDUCE} className={linkClass}>map/reduce governance</a>: 60 minutes for getInputData and summarize, 5 minutes for each map call and 15 minutes for each reduce call. If one call goes over, that call ends, even in the middle of a record.
      </p>
      <p>
        The fix is smaller calls. Each map call should handle one record or a small group. Do not confuse this with yielding: the deployment&apos;s Yield After Minutes setting (60 by default, between 3 and 60) makes NetSuite end a map or reduce job cleanly and start a new one. That is normal and is not an error.
      </p>

      <H2>Before you run it again</H2>
      <ul>
        <li>Check which records were already updated. The script may have stopped in the middle.</li>
        <li>Make the script safe to run twice, for example by skipping records it has already marked.</li>
        <li>Test with your largest batch, not an average one.</li>
      </ul>
      <p>
        If the slowness is in a script that runs on your web store checkout, see also <Link href="/blogs/suitecommerce-site-slow" className={linkClass}>why a SuiteCommerce site is slow</Link>.
      </p>
    </ArticleLayout>
  );
}
