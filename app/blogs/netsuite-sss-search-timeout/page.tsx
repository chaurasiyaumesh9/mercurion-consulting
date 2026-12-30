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

const post = getBlogPost("netsuite-sss-search-timeout");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERROR_CODES = `${ORACLE}/section_N3539978.html`;
const SEARCH_TIPS = `${ORACLE}/subsect_12113338955.html`;
const RUN_PAGED = `${ORACLE}/section_4486596158.html`;
const RESULT_SET = `${ORACLE}/section_4345767679.html`;
const EACH = `${ORACLE}/section_457160888671.html`;
const PERSIST = `${ORACLE}/article_1029112142.html`;
const SEARCH_APM = `${ORACLE}/section_1508294507.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const relatedTable = [
  ["SSS_SEARCH_TIMEOUT", "A search run from SuiteScript took too long", "Refine the search, or split it and combine the results"],
  ["SEARCH_TIMED_OUT", "A search timed out", "Use another operator, narrow the criteria, or use a smaller page size"],
  ["ABORT_SEARCH_EXCEEDED_MAX_TIME", "A saved search timed out", "Schedule it and have the results emailed"],
  ["SSS_TIME_LIMIT_EXCEEDED", "The whole script ran longer than its limit", "Find the slow step, or move the work to map/reduce"],
];

const limitsTable = [
  ["Search.run() result set", "4,000 results at most"],
  ["ResultSet.each(callback)", "Up to 4,000 results, 10 units"],
  ["Search.runPaged(options)", "Up to 1,000 pages, 5 units"],
  ["runPaged page size", "5 to 1,000 rows, 50 by default"],
  ["Text column in results", "4,000 bytes"],
  ["Persist (CSV) in the UI", "Runs up to 3 hours, file kept 7 days"],
];

const pagedCode = `const paged = mySearch.runPaged({ pageSize: 1000 });

paged.pageRanges.forEach((range) => {
  const page = paged.fetch({ index: range.index });
  page.data.forEach((result) => {
    // handle one row
  });
});`;

const faqs = [
  {
    question: "What does SSS_SEARCH_TIMEOUT mean in NetSuite?",
    answer:
      "A search run from a script took too long and NetSuite stopped it. Oracle's message says: Your search request has timed out. You may need to refine your search or combine the results of multiple searches to achieve the desired result.",
  },
  {
    question: "Does runPaged fix SSS_SEARCH_TIMEOUT?",
    answer:
      "Not on its own. runPaged lets you read more than 4,000 results in pages, but a search that is slow because of broad filters or heavy conditions is still slow. Narrow the search first, then page through what is left.",
  },
  {
    question: "Why does the same saved search work in the UI but time out in a script?",
    answer:
      "The script often runs it with different filters, on more data, or many times in a loop. Log the filters the script adds and run that exact search in the UI to compare.",
  },
  {
    question: "Is SSS_SEARCH_TIMEOUT the same as SSS_TIME_LIMIT_EXCEEDED?",
    answer:
      "No. SSS_SEARCH_TIMEOUT is about one search taking too long. SSS_TIME_LIMIT_EXCEEDED is about the whole script running past its limit, for example 300 seconds for a user event script. Slow searches can cause both.",
  },
  {
    question: "How can I find which saved searches are slow?",
    answer:
      "The Application Performance Management (APM) SuiteApp has search performance dashboards that show how saved searches perform over time. Oracle points to it for searches that are abnormally slow.",
  },
];

export default function SearchTimeoutPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Search still timing out?"
      ctaText="Send us the error and the search. We make it faster, split it, or move the work to a script built for large data."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_SEARCH_TIMEOUT</code> means a search your script ran took too long. Make the search smaller: add a date range, replace &quot;contains&quot; filters, drop system notes and columns you do not use. If you need a lot of rows, split the search or page through it in a map/reduce script.
      </p>

      <H2>What the error means</H2>
      <p>
        Oracle&apos;s <a href={ERROR_CODES} className={linkClass}>error code list</a> gives this message for SSS_SEARCH_TIMEOUT: <em>Your search request has timed out. You may need to refine your search or combine the results of multiple searches to achieve the desired result.</em>
      </p>
      <p>
        So the fix is in the search, not in the rest of the script. Oracle itself suggests two ways: make the search narrower, or run several smaller searches and put the results together.
      </p>

      <H2>SSS_SEARCH_TIMEOUT and other timeout errors</H2>
      <p>
        NetSuite has several errors with &quot;timeout&quot; in them. They come from different places, so check which one you have.
      </p>
      <DataTable
        label="NetSuite search and script timeout errors compared"
        headers={["Error", "What happened", "What Oracle suggests"]}
        rows={relatedTable}
        cardsOnPhone
      />
      <p>
        For the last one, see <Link href="/blogs/netsuite-sss-time-limit-exceeded" className={linkClass}>SSS_TIME_LIMIT_EXCEEDED</Link>.
      </p>

      <H2>How to fix SSS_SEARCH_TIMEOUT</H2>
      <Diagram
        name="sss-search-timeout-fixes"
        alt="SSS_SEARCH_TIMEOUT: what to change. If the search covers too many records, add a date range or tighter filters; Oracle says smaller is always better. If a filter uses contains, use starts with or has keywords where the data allows. If the search reads system notes, remove them and keep the value you need in a custom field. If one search tries to do everything, split it into smaller searches and combine the results. If you really need every row, page through it with runPaged in map/reduce, or use Persist (CSV) for a one-off export."
        caption="Most timeouts go away when the search reads less data. Based on Oracle's search performance tips."
        desktop={{ width: 800, height: 689 }}
        mobile={{ width: 360, height: 1143 }}
      />

      <H2>1. Search a smaller range</H2>
      <p>
        Oracle&apos;s <a href={SEARCH_TIPS} className={linkClass}>search performance tips</a> say to run searches on a limited time range, and that smaller is always better. A script that searches all sales orders ever created will get slower every month. Add a date filter, a status filter, or a &quot;last modified&quot; filter so it only reads the records it needs.
      </p>

      <H2>2. Replace &quot;contains&quot;</H2>
      <p>
        Oracle calls the contains condition one of the most resource-heavy search options. If the values you want start with the text, use <strong>starts with</strong>. If they contain whole words that start with it, use <strong>has keywords</strong>.
      </p>

      <H2>3. Leave out system notes and extra columns</H2>
      <p>
        System notes hold a lot of data, and Oracle advises against including them in searches. If your logic depends on the record history, store the value you need in a custom field on the record. Also remove columns, joins and formula columns the script never reads.
      </p>

      <H2>4. Split one big search</H2>
      <p>
        A single search with many joins and summary columns is often slower than two simple ones. Run them separately and match the results in the script, as Oracle&apos;s message suggests. Do not do the opposite either: one search per line inside a loop adds up fast. Run one search for all the IDs you need.
      </p>

      <H2>5. Page through large results the right way</H2>
      <p>
        If the job really needs many rows, read them in pages. These are the limits from Oracle&apos;s N/search reference (<a href={RESULT_SET} className={linkClass}>ResultSet</a>, <a href={EACH} className={linkClass}>each</a> and <a href={RUN_PAGED} className={linkClass}>runPaged</a>):
      </p>
      <DataTable
        label="NetSuite search result limits"
        headers={["Method or feature", "Limit"]}
        rows={limitsTable}
      />
      <pre className={codeClass} tabIndex={0} aria-label="Code to page through search results with runPaged">
        <code>{pagedCode}</code>
      </pre>
      <p>
        Oracle warns that a paged search must have a clear, unique sort order, or you can get duplicate or missing rows. For big jobs, run this in a map/reduce script: getInputData can return the search itself, and each map call then works on one result with its own limits.
      </p>
      <p>
        Paging does not make a slow search fast. Narrow it first, then page through what is left.
      </p>

      <H2>For a one-off export: Persist (CSV)</H2>
      <p>
        If someone needs a large export once, a script may not be the right tool. In the UI, <a href={PERSIST} className={linkClass}>Persist (CSV)</a> on the saved search list runs the search in the background for up to 3 hours and gives a CSV file, kept for 7 days. Admins can give other roles the Persist Search permission.
      </p>

      <H2>Find which searches are slow</H2>
      <p>
        The <a href={SEARCH_APM} className={linkClass}>Application Performance Management (APM)</a> SuiteApp has search performance dashboards that show how saved searches perform. For slow reports, Oracle also warns not to run them again while the first run is still going, because running many at once makes performance worse.
      </p>

      <H2>Related SuiteScript errors</H2>
      <ul>
        <li><Link href="/blogs/netsuite-sss-time-limit-exceeded" className={linkClass}>SSS_TIME_LIMIT_EXCEEDED</Link>: the whole script ran too long.</li>
        <li><Link href="/blogs/netsuite-sss-usage-limit-exceeded" className={linkClass}>SSS_USAGE_LIMIT_EXCEEDED</Link>: the script ran out of governance units.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-srch-col" className={linkClass}>SSS_INVALID_SRCH_COL</Link>: a search column is not valid.</li>
        <li><Link href="/blogs/netsuite-saved-search-vs-suiteql" className={linkClass}>Saved search vs SuiteQL</Link>: when a SuiteQL query is the better choice.</li>
      </ul>
    </ArticleLayout>
  );
}
