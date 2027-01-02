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

const post = getBlogPost("netsuite-saved-search-vs-suiteql");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const SEARCH_MOD = `${ORACLE}/section_4345764122.html`;
const QUERY_MOD = `${ORACLE}/section_1510275060.html`;
const SUITEQL = `${ORACLE}/section_156257770590.html`;
const SUITEQL_LIMITS = `${ORACLE}/section_156257796125.html`;
const SUITEQL_NQUERY = `${ORACLE}/section_157960623712.html`;
const RUN_SUITEQL = `${ORACLE}/section_157960542026.html`;
const RUN_SUITEQL_PAGED = `${ORACLE}/section_157960586441.html`;
const SEARCH_RUNPAGED = `${ORACLE}/section_4486596158.html`;
const GETRANGE = `${ORACLE}/section_456010986327.html`;
const EACH = `${ORACLE}/section_457160888671.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const compare = [
  ["What it is", "Searches built in the UI or with N/search, saved and shared", "A SQL query language based on SQL-92, run with N/query, REST web services or SuiteAnalytics Connect"],
  ["Data source", "The search data source", "The analytics data source, the same one SuiteAnalytics Workbook uses"],
  ["Where to find field IDs", "SuiteScript Records Browser", "Records Catalog"],
  ["Save it for users", "Yes, saved searches can be saved and shared", "N/query can load and delete Workbook queries but not save them"],
  ["Run without paging", "ResultSet.each: up to 4,000 results; getRange: 1,000 at a time (10 units each)", "query.runSuiteQL: up to 5,000 results (10 units)"],
  ["Run with paging", "Search.runPaged: 5 to 1,000 per page, up to 1,000 pages (5 units)", "query.runSuiteQLPaged: 5 to 1,000 per page, up to 100,000 results without SuiteAnalytics Connect (10 units)"],
  ["Sorting for paging", "Oracle says you must set a unique sort order", "Oracle says you must set a unique sort order"],
  ["Security", "Role permissions apply", "Same role-based access as SuiteAnalytics Workbook; only supported SQL functions are allowed"],
  ["Unauthenticated client-side use", "Not supported", "Not supported"],
];

const searchCode = `/**
 * @NApiVersion 2.1
 */
define(['N/search'], (search) => {
  const openOrders = () => {
    const s = search.create({
      type: search.Type.SALES_ORDER,
      filters: [['status', 'anyof', 'SalesOrd:B'], 'and', ['mainline', 'is', 'T']],
      columns: [search.createColumn({ name: 'internalid', sort: search.Sort.ASC }), 'tranid', 'entity'],
    });
    const rows = [];
    const paged = s.runPaged({ pageSize: 1000 });
    paged.pageRanges.forEach((range) => {
      paged.fetch({ index: range.index }).data.forEach((r) => {
        rows.push({ id: r.id, number: r.getValue('tranid') });
      });
    });
    return rows;
  };
  return { openOrders };
});`;

const suiteqlCode = `/**
 * @NApiVersion 2.1
 */
define(['N/query'], (query) => {
  const openOrders = () => {
    const sql = \`
      SELECT t.id, t.tranid, BUILTIN.DF(t.entity) AS customer
      FROM transaction t
      WHERE t.type = 'SalesOrd' AND t.status = ?
      ORDER BY t.id\`;
    const rows = [];
    const paged = query.runSuiteQLPaged({ query: sql, params: ['B'], pageSize: 1000 });
    paged.pageRanges.forEach((range) => {
      rows.push(...paged.fetch({ index: range.index }).data.asMappedResults());
    });
    return rows;
  };
  return { openOrders };
});`;

const faqs = [
  {
    question: "What is the difference between a saved search and SuiteQL?",
    answer:
      "A saved search is built in the NetSuite UI or with the N/search module and can be saved and shared with users. SuiteQL is a SQL query language that Oracle bases on SQL-92. It runs through the N/query module, SuiteTalk REST web services or SuiteAnalytics Connect, and queries the analytics data source that SuiteAnalytics Workbook uses.",
  },
  {
    question: "Is SuiteQL faster than a saved search?",
    answer:
      "Oracle says SuiteQL queries can provide the best query performance for many use cases and can be more powerful and flexible than other N/query APIs. It does not promise SuiteQL is always faster than N/search, so test both on your own data. Oracle also recommends Oracle SQL syntax over ANSI SQL-92 in SuiteQL to avoid performance problems.",
  },
  {
    question: "How many results can SuiteQL return in SuiteScript?",
    answer:
      "Oracle says query.runSuiteQL returns at most 5,000 results. query.runSuiteQLPaged returns up to 100,000 results across all pages if SuiteAnalytics Connect is not enabled, and has no limit if it is. Page size is 5 to 1,000.",
  },
  {
    question: "Why does my SuiteQL query return field names in lowercase?",
    answer:
      "Oracle's SuiteQL limitations page says the casing of record and field names in results can change, and that aliases set with AS come back in lowercase in N/query mapped results. Do not depend on name casing; convert names to one case before you use them.",
  },
  {
    question: "Why can't I find a field ID for my SuiteQL query?",
    answer:
      "Oracle says N/query uses a different data source than N/search. Use the Records Catalog, not the SuiteScript Records Browser, to find record types and field IDs for N/query and SuiteQL.",
  },
];

export default function SavedSearchVsSuiteQLPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Need a report or query built the right way?"
      ctaText="Tell us what data you need and where it goes. We pick between saved searches and SuiteQL, write the script, and make it safe for large result sets."
      ctaButton="Talk to us about your query"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> use a saved search when users need to build, save and share the search in the NetSuite UI, or when a script already uses one that works. Use SuiteQL when a script or integration needs complex joins, grouping or SQL functions, or data that matches SuiteAnalytics Workbook. For large result sets, page the results with either one.
      </p>

      <Diagram
        name="saved-search-vs-suiteql-choice"
        alt="Saved search or SuiteQL? Users build and share the search in the UI: saved search. Script already uses a saved search that works: N/search, load and run it. Complex joins, grouping or SQL functions: SuiteQL with N/query. Data must match SuiteAnalytics Workbook: SuiteQL, analytics data source. Large result sets in a script: either, paged with runPaged or runSuiteQLPaged."
        caption="Start from who builds the query and what data it needs. Based on Oracle's N/search, N/query and SuiteQL pages."
        desktop={{ width: 800, height: 599 }}
        mobile={{ width: 360, height: 1098 }}
      />

      <H2>What Oracle says about each</H2>
      <p>
        <a href={SEARCH_MOD} className={linkClass}>N/search</a>: creates and runs on-demand or saved searches. Oracle lists keyword searches, creating and saving searches, loading and running saved searches, finding duplicates and paginating large result sets.
      </p>
      <p>
        <a href={SUITEQL} className={linkClass}>SuiteQL</a>: a query language based on SQL-92 that also accepts Oracle SQL syntax, but not both in one query. It is available through SuiteAnalytics Connect, the <a href={QUERY_MOD} className={linkClass}>N/query module</a> and SuiteTalk REST web services. Oracle says it queries the analytics data source, which is consistent with SuiteAnalytics Workbook and resolves data inconsistencies seen in saved searches and reports.
      </p>

      <H2>Side by side</H2>
      <p>
        From Oracle&apos;s <a href={SEARCH_RUNPAGED} className={linkClass}>Search.runPaged</a>, <a href={GETRANGE} className={linkClass}>ResultSet.getRange</a>, <a href={EACH} className={linkClass}>ResultSet.each</a>, <a href={RUN_SUITEQL} className={linkClass}>query.runSuiteQL</a> and <a href={RUN_SUITEQL_PAGED} className={linkClass}>query.runSuiteQLPaged</a> pages:
      </p>
      <DataTable
        label="Saved searches and SuiteQL compared, from Oracle's SuiteScript pages"
        headers={["", "Saved search (N/search)", "SuiteQL (N/query)"]}
        rows={compare}
        cardsOnPhone
      />

      <H2>The same query, done both ways</H2>
      <p>Open sales orders, paged so the script does not stop at a result cap. With N/search:</p>
      <pre className={codeClass} tabIndex={0} aria-label="N/search paged search for open sales orders">
        <code>{searchCode}</code>
      </pre>
      <p>
        With SuiteQL. Parameters go in <code>params</code> with <code>?</code> placeholders, not pasted into the string:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="SuiteQL paged query for open sales orders">
        <code>{suiteqlCode}</code>
      </pre>
      <p>
        Check the status values and field IDs in your own account before using either sample: the search uses the Records Browser IDs, SuiteQL uses the Records Catalog.
      </p>

      <H2>SuiteQL rules that catch people out</H2>
      <p>From Oracle&apos;s <a href={SUITEQL_LIMITS} className={linkClass}>SuiteQL Limitations and Exceptions</a> and <a href={SUITEQL_NQUERY} className={linkClass}>SuiteQL in the N/query Module</a> pages:</p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Prefer Oracle SQL syntax:</strong> Oracle warns that ANSI SQL-92 queries risk critical performance problems, such as timeouts.</li>
        <li><strong>No square brackets:</strong> they are not supported.</li>
        <li><strong>Name casing can change:</strong> record and field names in results may come back as account, Account or ACCOUNT, and aliases come back in lowercase.</li>
        <li><strong>Sort long text with care:</strong> sorting on CLOB fields uses only the first 250 characters.</li>
        <li><strong>Different field IDs:</strong> use the Records Catalog; IDs can differ from N/search.</li>
        <li><strong>Converting a query:</strong> Query.toSuiteQL() drops the column aliases you set.</li>
      </ul>

      <H2>Saved search rules that catch people out</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>each stops at 4,000:</strong> ResultSet.each runs on up to 4,000 results, and the work in the callback counts against the script&apos;s governance.</li>
        <li><strong>getRange returns 1,000 at a time:</strong> loop with new start and end values, or use runPaged.</li>
        <li><strong>Set a unique sort for runPaged:</strong> Oracle says this avoids duplicate or missing results.</li>
        <li><strong>lookupFields truncates long text:</strong> Oracle says custom multi-select long text fields can be cut off; load the record instead.</li>
      </ul>

      <H2>Related guides</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-suiteql-pagination" className={linkClass}>SuiteQL pagination</Link>: row limits and paging loops.</li>
        <li><Link href="/blogs/netsuite-sss-search-timeout" className={linkClass}>SSS_SEARCH_TIMEOUT</Link>: when a search runs too long.</li>
        <li><Link href="/blogs/netsuite-invalid-search" className={linkClass}>INVALID_SEARCH</Link>: when a saved search can&apos;t be loaded or run.</li>
        <li><Link href="/blogs/suitescript-map-reduce-vs-scheduled-script" className={linkClass}>Map/reduce vs scheduled script</Link>: where to run large queries.</li>
        <li><Link href="/blogs/suitescript-governance-calculator" className={linkClass}>SuiteScript governance calculator</Link>: add up usage units per script type.</li>
      </ul>
    </ArticleLayout>
  );
}
