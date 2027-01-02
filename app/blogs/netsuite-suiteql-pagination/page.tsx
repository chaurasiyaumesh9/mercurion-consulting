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

const post = getBlogPost("netsuite-suiteql-pagination");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const REST_SUITEQL = `${ORACLE}/section_157909186990.html`;
const PAGING = `${ORACLE}/section_156414087576.html`;
const RUN_SUITEQL = `${ORACLE}/section_157960542026.html`;
const RUN_SUITEQL_PAGED = `${ORACLE}/section_157960586441.html`;
const SYNTAX = `${ORACLE}/section_156257790831.html`;
const BEST_PRACTICES = `${ORACLE}/article_0824094533.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const limits = [
  ["query.runSuiteQL (SuiteScript)", "Up to 5,000 results", "No paging"],
  ["query.runSuiteQLPaged (SuiteScript)", "5 to 1,000 per page (default 50), at most 1,000 pages. 100,000 results in total without SuiteAnalytics Connect", "pageRanges and fetch"],
  ["REST web services suiteql resource", "100,000 results in total", "limit and offset in the URL"],
  ["SuiteAnalytics Connect", "Oracle's suggestion for more than 100,000 results over REST", "Use the NetSuite2.com data source"],
];

const scriptCode = `/**
 * @NApiVersion 2.1
 */
define(['N/query'], (query) => {
  const forEachSalesOrder = (handleRows) => {
    const paged = query.runSuiteQLPaged({
      query: \`
        SELECT t.id, t.tranid
        FROM transaction t
        WHERE t.type = 'SalesOrd'
        ORDER BY t.id\`,
      pageSize: 1000,
    });
    paged.pageRanges.forEach((range) => {
      const page = paged.fetch({ index: range.index });
      handleRows(page.data.asMappedResults()); // use each page, then let it go
    });
  };
  return { forEachSalesOrder };
});`;

const restCode = `// authHeaders() stands for your OAuth 2.0 or token-based signing code.
const base = \`https://\${accountHost}.suitetalk.api.netsuite.com\`;
const q = "SELECT id, tranid FROM transaction WHERE type = 'SalesOrd' ORDER BY id";
const limit = 1000;
let offset = 0;
let hasMore = true;

while (hasMore) {
  const url = \`\${base}/services/rest/query/v1/suiteql?limit=\${limit}&offset=\${offset}\`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      ...authHeaders('POST', url),
      'Content-Type': 'application/json',
      Prefer: 'transient',
    },
    body: JSON.stringify({ q }),
  });
  if (!res.ok) throw new Error(\`SuiteQL failed: \${res.status} \${await res.text()}\`);
  const body = await res.json();
  await handleRows(body.items);
  hasMore = body.hasMore;
  offset += limit; // offset stays divisible by limit
}`;

const batchCode = `/**
 * @NApiVersion 2.1
 */
define(['N/query'], (query) => {
  const BATCH = 100000; // width of each id range

  const forEachSalesOrder = (handleRows) => {
    const { lo, hi } = query.runSuiteQL({
      query: 'SELECT MIN(id) AS lo, MAX(id) AS hi FROM transaction',
    }).asMappedResults()[0];

    for (let start = Number(lo); start <= Number(hi); start += BATCH) {
      const paged = query.runSuiteQLPaged({
        query: \`
          SELECT t.id, t.tranid
          FROM transaction t
          WHERE t.type = 'SalesOrd' AND t.id >= ? AND t.id < ?
          ORDER BY t.id\`,
        params: [start, start + BATCH],
        pageSize: 1000,
      });
      paged.pageRanges.forEach((range) => {
        handleRows(paged.fetch({ index: range.index }).data.asMappedResults());
      });
    }
  };
  return { forEachSalesOrder };
});`;

const faqs = [
  {
    question: "What is the SuiteQL row limit in NetSuite?",
    answer:
      "It depends on how you run the query. Oracle says query.runSuiteQL returns at most 5,000 results. query.runSuiteQLPaged can return 100,000 results without SuiteAnalytics Connect. SuiteQL through REST web services returns at most 100,000 results.",
  },
  {
    question: "How do I paginate a SuiteQL query in the REST API?",
    answer:
      "Send a POST request to the query/v1/suiteql resource with limit and offset in the URL, the header Prefer: transient, and the query in the q field of the body. The offset must be divisible by the limit. Keep requesting the next offset while hasMore is true.",
  },
  {
    question: "What is the maximum page size for SuiteQL?",
    answer:
      "In SuiteScript, query.runSuiteQLPaged accepts a pageSize from 5 to 1,000, with a default of 50. Oracle's REST collection paging page describes 1,000 results per page as the default.",
  },
  {
    question: "Does SuiteQL support TOP to limit rows?",
    answer:
      "Yes, Oracle's SuiteQL syntax examples include SELECT TOP 10. Oracle also warns that TOP clauses might affect performance, and shows a filter on id as the faster option.",
  },
  {
    question: "Why does my paged SuiteQL query return duplicate or missing rows?",
    answer:
      "Oracle says a paged SuiteQL query in SuiteScript needs a unique and unambiguous sort order. Add ORDER BY with a unique column, such as the record id, as the last sort key.",
  },
];

export default function SuiteQLPaginationPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="SuiteQL query or sync stopping short?"
      ctaText="Tell us what data you pull and where it goes. We can review the query, the paging loop and the script type, then fix what cuts results off."
      ctaButton="Talk to us about your query"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> in SuiteScript, use <code>query.runSuiteQLPaged</code> with a <code>pageSize</code> up to 1,000, because <code>query.runSuiteQL</code> stops at 5,000 results. Over REST, add <code>limit</code> and <code>offset</code> to the suiteql URL and continue while <code>hasMore</code> is true. Sort by a unique column. Past 100,000 rows, split the query into id ranges or use SuiteAnalytics Connect.
      </p>

      <Diagram
        name="netsuite-suiteql-pagination-choice"
        alt="SuiteQL paging: which method to use. Script needs 5,000 rows or fewer: use query.runSuiteQL. Script needs more than 5,000 rows: use query.runSuiteQLPaged, pageSize up to 1,000. External system reads through REST: use limit and offset on the suiteql URL. More than 100,000 rows: use id range batches or SuiteAnalytics Connect. Rows repeat or go missing between pages: sort by a unique column."
        caption="Pick by where the query runs and how many rows it returns. Based on Oracle's N/query and REST web services pages."
        desktop={{ width: 800, height: 577 }}
        mobile={{ width: 360, height: 1075 }}
      />

      <H2>What are the SuiteQL limits?</H2>
      <p>
        From Oracle&apos;s pages for <a href={RUN_SUITEQL} className={linkClass}>query.runSuiteQL</a>, <a href={RUN_SUITEQL_PAGED} className={linkClass}>query.runSuiteQLPaged</a> and <a href={REST_SUITEQL} className={linkClass}>SuiteQL through REST web services</a>:
      </p>
      <DataTable
        label="SuiteQL result limits and paging method by where the query runs"
        headers={["How you run it", "Limit", "How to page"]}
        rows={limits}
        cardsOnPhone
      />
      <p>
        Oracle says <code>runSuiteQLPaged</code> has no result limit when SuiteAnalytics Connect is enabled. The same page also says it returns at most 1,000 pages, so at 1,000 rows per page, plan for no more than 1,000,000 rows from one call.
      </p>

      <H2>How do you paginate SuiteQL in SuiteScript?</H2>
      <p>
        Call <code>query.runSuiteQLPaged</code>, then loop over <code>pageRanges</code> and fetch each page. Set <code>pageSize</code> yourself, because the default is only 50.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="SuiteScript 2.1 paged SuiteQL query">
        <code>{scriptCode}</code>
      </pre>
      <p>
        The sample hands one page at a time to your function. Collecting every row into one array is where large jobs can hit <Link href="/blogs/netsuite-sss-memory-usage-exceeded" className={linkClass}>SSS_MEMORY_USAGE_EXCEEDED</Link>. Oracle lists 10 governance units for <code>runSuiteQLPaged</code>. For long jobs, pick the script type with care: see <Link href="/blogs/suitescript-map-reduce-vs-scheduled-script" className={linkClass}>map/reduce vs scheduled script</Link>.
      </p>

      <H2>How do you paginate SuiteQL through the REST API?</H2>
      <p>
        Send a <code>POST</code> to <code>/services/rest/query/v1/suiteql</code> with the query in <code>q</code>. Oracle&apos;s <a href={REST_SUITEQL} className={linkClass}>REST SuiteQL page</a> says the <code>Prefer: transient</code> header is required. Paging goes in the URL, not in the SQL.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="JavaScript loop that pages SuiteQL results over REST">
        <code>{restCode}</code>
      </pre>
      <p>Three rules from Oracle&apos;s <a href={PAGING} className={linkClass}>Collection Paging</a> page:</p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Offset must divide by limit:</strong> <code>limit=10&amp;offset=20</code> works. An offset of 25 with a limit of 10 does not fit the rule.</li>
        <li><strong>Read the response fields:</strong> <code>count</code>, <code>hasMore</code> and <code>totalResults</code> tell you what is left. The <code>links</code> array can include the next page URL.</li>
        <li><strong>Small pages lower the ceiling:</strong> the page describes a maximum of 1,000 pages, so a smaller <code>limit</code> means fewer rows in total.</li>
      </ul>

      <H2>How do you get more than 100,000 rows?</H2>
      <p>
        Split one large query into several smaller ones. Oracle&apos;s <a href={BEST_PRACTICES} className={linkClass}>SuiteQL performance page</a> recommends batches, and its example uses ranges of <code>id</code>. It also reduces long-running queries. In SuiteScript:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="SuiteQL query split into id range batches">
        <code>{batchCode}</code>
      </pre>
      <p>
        Each range is 100,000 ids wide and <code>id</code> is unique, so one batch from a single table cannot pass 100,000 rows. A join that returns several rows per record, such as transaction lines, needs a narrower range. Every batch costs another <code>runSuiteQLPaged</code> call, so check the total with the <Link href="/blogs/suitescript-governance-calculator" className={linkClass}>governance calculator</Link>. Over REST, put the same <code>id</code> range in the <code>WHERE</code> clause and page inside each range.
      </p>
      <p>
        The other route Oracle names is SuiteAnalytics Connect with the NetSuite2.com data source.
      </p>

      <H2>Can you use LIMIT or TOP inside the query?</H2>
      <p>
        Oracle&apos;s <a href={SYNTAX} className={linkClass}>SuiteQL syntax examples</a> show <code>SELECT TOP 10 * FROM transaction</code>. The performance page warns that <code>TOP</code> might slow a query, because all results are still evaluated, and shows an <code>id</code> filter instead. We did not find <code>LIMIT</code> or <code>OFFSET</code> clauses documented on those pages, so do not rely on them. Over REST, <code>limit</code> and <code>offset</code> are URL parameters.
      </p>
      <p>Other limits from the same performance page that often affect paging queries:</p>
      <ul className="list-disc pl-6 space-y-2">
        <li>An <code>IN</code> list takes at most 1,000 arguments.</li>
        <li><code>WITH</code> clauses are not allowed.</li>
        <li>Dates must be wrapped in <code>TO_DATE()</code>, not written as literals.</li>
      </ul>

      <H2>Why are rows duplicated or missing between pages?</H2>
      <p>
        Check the sort first. Oracle says <code>runSuiteQLPaged</code> needs a unique and unambiguous sort order. Sorting only by date or customer leaves ties, so end the <code>ORDER BY</code> with the id.
      </p>
      <p>
        Also think about records that change while a sync is running. A safe approach is to filter on <code>lastmodifieddate</code> with an overlap between runs, and to update by id in the target system so a repeated row does no harm.
      </p>

      <H2>Related guides</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-saved-search-vs-suiteql" className={linkClass}>Saved search vs SuiteQL</Link>: which to use for a script or report.</li>
        <li><Link href="/blogs/netsuite-restlet-vs-rest-web-services" className={linkClass}>RESTlet vs REST web services</Link>: two ways an outside system can call NetSuite.</li>
        <li><Link href="/blogs/netsuite-sss-memory-usage-exceeded" className={linkClass}>SSS_MEMORY_USAGE_EXCEEDED</Link>: when a script holds too much data.</li>
        <li><Link href="/blogs/netsuite-sss-request-limit-exceeded" className={linkClass}>SSS_REQUEST_LIMIT_EXCEEDED</Link>: when an integration sends too many requests at once.</li>
      </ul>
    </ArticleLayout>
  );
}
