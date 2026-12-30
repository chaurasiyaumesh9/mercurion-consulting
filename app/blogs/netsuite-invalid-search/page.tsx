import Link from "next/link";
import {
  ArticleLayout,
  Diagram,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("netsuite-invalid-search");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERROR_CODES = `${ORACLE}/section_N3539978.html`;
const SEARCH_LOAD = `${ORACLE}/section_4345775360.html`;
const SEARCH_ID = `${ORACLE}/section_458892150878.html`;
const SEARCH_TYPE = `${ORACLE}/section_4483165708.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const wrongCode = `// Fails: INVALID_SEARCH
search.load({ id: 'customscript_order_report' }); // a script ID, not a search
search.load({ id: '1234' });                       // a number from another account`;

const rightCode = `// Works: the saved search's own script ID
const orders = search.load({ id: 'customsearch_open_orders' });

// Works: a standalone search type also needs options.type
const deleted = search.load({
  id: 'customsearch_deleted_records',
  type: search.Type.DELETED_RECORD
});`;

const catchCode = `try {
  const s = search.load({ id: runtime.getCurrentScript()
    .getParameter({ name: 'custscript_search_id' }) });
} catch (e) {
  if (e.name === 'INVALID_SEARCH') {
    log.error('Saved search not found', e.message);
  }
  throw e;
}`;

const faqs = [
  {
    question: "What does INVALID_SEARCH mean in NetSuite?",
    answer:
      "NetSuite could not find the saved search or mass update you asked for. Oracle's message is 'That search or mass update does not exist.' In SuiteScript it comes from search.load when no saved search matches the ID in options.id.",
  },
  {
    question: "Which ID does search.load need?",
    answer:
      "The internal ID or the script ID of the saved search. Oracle says the script ID starts with customsearch, and the internal ID is a number such as 55 or 234.",
  },
  {
    question: "Why does the script work in sandbox but not in production?",
    answer:
      "The search may not exist in production yet, or the script uses a numeric internal ID that is different there. Using the customsearch script ID and moving the search with the script avoids most of these cases.",
  },
  {
    question: "What does 'You may search by X or Y but not both' mean?",
    answer:
      "It is a second INVALID_SEARCH message in Oracle's error list. The request sent two criteria that cannot be used together. Send only one of them.",
  },
];

export default function InvalidSearchPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Script still cannot find the search?"
      ctaText="Send us the error and the script. We find which search it needs and make the script safe to move between accounts."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">INVALID_SEARCH</code> means NetSuite could not find the saved search the script asked for. Check the ID passed to <code>search.load</code>: it must be the saved search&apos;s script ID (it starts with <code>customsearch</code>) or its numeric internal ID in this account. Then check that the search still exists and, for standalone search types, pass <code>options.type</code>.
      </p>

      <H2>What Oracle says</H2>
      <p>
        Oracle&apos;s <a href={ERROR_CODES} className={linkClass}>error code list</a> gives the message &quot;That search or mass update does not exist.&quot; The <a href={SEARCH_LOAD} className={linkClass}>search.load</a> reference lists INVALID_SEARCH when it &quot;cannot find saved search with the saved search ID from options.id parameter&quot;. It also says <code>options.id</code> takes the internal ID or the script ID, and that the script ID starts with customsearch.
      </p>

      <H2>What to check</H2>
      <Diagram
        name="netsuite-invalid-search-fix"
        alt="INVALID_SEARCH: what to check. If the ID starts with customscript or customdeploy, use the saved search ID: customsearch or its number. If you use a numeric ID from another account, numeric IDs can differ, so use the customsearch ID. If the search was deleted or renamed, open it in Lists, Search, Saved Searches. If the search is a standalone search type, also pass options.type from search.Type. If the message says search by X or Y but not both, send only one of the two criteria."
        caption="What to check for INVALID_SEARCH. Based on Oracle's search.load and error code pages."
        desktop={{ width: 800, height: 622 }}
        mobile={{ width: 360, height: 1187 }}
      />

      <H2>Cause 1: the wrong kind of ID</H2>
      <p>
        A script, a deployment and a saved search each have their own ID. Only the saved search&apos;s ID works in <code>search.load</code>:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="IDs that fail">
        <code>{wrongCode}</code>
      </pre>
      <pre className={codeClass} tabIndex={0} aria-label="IDs that work">
        <code>{rightCode}</code>
      </pre>
      <p>
        Oracle&apos;s <a href={SEARCH_ID} className={linkClass}>Search.searchId</a> page explains the two: the internal ID is a number such as 55 or 234, and &quot;any ID prefixed with customsearch is a script ID, not the internal system ID&quot;.
      </p>

      <H2>Cause 2: the search is not in this account</H2>
      <p>
        A search built by hand in a sandbox does not exist in production until someone creates or deploys it there, and a numeric internal ID from one account can point to nothing, or to another search, in the next. Use the customsearch script ID in code, and move the saved search together with the script. If the ID comes from a script parameter, check the parameter on the deployment in each account.
      </p>

      <H2>Cause 3: a standalone search type</H2>
      <p>
        Oracle says <code>options.type</code> is required when the saved search uses a standalone search type, one with no matching record type, such as DeletedRecord or EndToEndTime. Use a value from the <a href={SEARCH_TYPE} className={linkClass}>search.Type</a> enum.
      </p>

      <H2>Make the error easier to read</H2>
      <p>When the search ID comes from a parameter, log it with the error so the next person sees which ID was missing:</p>
      <pre className={codeClass} tabIndex={0} aria-label="Catching INVALID_SEARCH">
        <code>{catchCode}</code>
      </pre>

      <H2>Related errors</H2>
      <ul className="[overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-sss-invalid-srch-col" className={linkClass}>SSS_INVALID_SRCH_COL</Link>: the search loads, but a column is not valid.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-srch-filter" className={linkClass}>SSS_INVALID_SRCH_FILTER</Link>: a filter has a value or operator NetSuite cannot use.</li>
        <li><Link href="/blogs/netsuite-sss-search-timeout" className={linkClass}>SSS_SEARCH_TIMEOUT</Link>: the search runs but takes too long.</li>
        <li><Link href="/blogs/netsuite-saved-search-vs-suiteql" className={linkClass}>Saved search vs SuiteQL</Link>: choosing between N/search and N/query.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link> we have written about.</li>
      </ul>
    </ArticleLayout>
  );
}
