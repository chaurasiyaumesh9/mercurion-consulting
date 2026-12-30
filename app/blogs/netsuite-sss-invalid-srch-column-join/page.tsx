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

const post = getBlogPost("netsuite-sss-invalid-srch-column-join");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERROR_CODES = `${ORACLE}/section_N3539978.html`;
const COLUMN_JOIN = `${ORACLE}/section_460655456542.html`;
const LOOKUP_FIELDS = `${ORACLE}/section_4345776651.html`;
const RECORDS_BROWSER = `${ORACLE}/chapter_N3169369.html`;
const RECORD_SUMMARY = `${ORACLE}/bridgehead_3978376893.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const joinErrorsTable = [
  ["SSS_INVALID_SRCH_COLUMN_JOIN", "The join on a search column is not valid"],
  ["SSS_INVALID_SRCH_FILTER_JOIN", "The join on a search filter is not valid"],
  ["SSS_INVALID_SRCH_COL", "The column itself is not valid, with or without a join"],
];

const oracleCode = `// Oracle's Column.join example: a customer search
// that shows the first name of each customer's sales rep
const myColumn = search.createColumn({
  name: 'firstname',  // field on the joined record (employee)
  join: 'salesrep'    // field on the customer that points to it
});

search.create({
  type: search.Type.CUSTOMER,
  columns: ['entityid', 'email', myColumn]
});`;

const swappedCode = `// Wrong way round
search.createColumn({ name: 'salesrep', join: 'firstname' });

// Right
search.createColumn({ name: 'firstname', join: 'salesrep' });`;

const lookupCode = `// lookupFields puts the join and field in one string
search.lookupFields({
  type: search.Type.CUSTOMER,
  id: customerId,
  columns: ['entityid', 'salesrep.firstname']
});`;

const logCode = `const saved = search.load({ id: 'customsearch_my_search' });
saved.columns.forEach((c) => {
  log.debug('Column', JSON.stringify({ name: c.name, join: c.join }));
});`;

const faqs = [
  {
    question: "What does SSS_INVALID_SRCH_COLUMN_JOIN mean?",
    answer:
      "A search column has a join that NetSuite cannot use for that search. Oracle's message is An nlobjSearchColumn contains an invalid column join ID, or is not in proper syntax, followed by the column that failed.",
  },
  {
    question: "What is the difference between name and join in a search column?",
    answer:
      "In Oracle's Column.join example, join is a field on the record you are searching that points to another record, and name is the field you want from that other record. For a customer search, join 'salesrep' with name 'firstname' gives the sales rep's first name.",
  },
  {
    question: "Where do I find valid join IDs?",
    answer:
      "In the SuiteScript Records Browser. Open the record you are searching and look at its Search Joins table. Only joins listed there work for that search type.",
  },
  {
    question: "How do joins work in search.lookupFields?",
    answer:
      "lookupFields has no separate join option. Put the join and the field in one string, join_id.field_name, for example salesrep.firstname.",
  },
  {
    question: "Is SSS_INVALID_SRCH_COLUMN_JOIN the same as SSS_INVALID_SRCH_FILTER_JOIN?",
    answer:
      "They are the same problem in different places. The column version is about a join in your search columns, the filter version about a join in your filters. The fixes are the same.",
  },
];

export default function InvalidColumnJoinPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Join still not working?"
      ctaText="Send us the error and the search. We find the right join, or another way to get the field you need."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_INVALID_SRCH_COLUMN_JOIN</code> means a search column uses a join NetSuite does not recognise for that search. Take the join ID from the Search Joins table in the SuiteScript Records Browser, put the linking field in <code>join</code> and the wanted field in <code>name</code>, and use the join ID, not its label.
      </p>

      <H2>What the error means</H2>
      <p>
        Oracle&apos;s <a href={ERROR_CODES} className={linkClass}>error code list</a> gives this message: <em>An nlobjSearchColumn contains an invalid column join ID, or is not in proper syntax:</em> followed by the column. It has two close relatives:
      </p>
      <DataTable
        label="Search join errors compared"
        headers={["Error", "What is wrong"]}
        rows={joinErrorsTable}
        fitOnPhone
      />

      <H2>How a join works</H2>
      <p>
        Oracle&apos;s <a href={COLUMN_JOIN} className={linkClass}>Column.join</a> reference describes it with a customer search: the customer has a sales rep field that points to an employee record. To show the rep&apos;s first name, the join is the linking field and the name is the field on the employee.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Oracle's Column.join example">
        <code>{oracleCode}</code>
      </pre>

      <H2>How to fix it</H2>
      <Diagram
        name="sss-invalid-srch-column-join-fixes"
        alt="SSS_INVALID_SRCH_COLUMN_JOIN: what to check. If the join ID is not in Search Joins for this record, open the SuiteScript Records Browser and pick a join from the Search Joins table. If the join is written as a label, use the join ID, such as salesrep, not the label Sales Rep. If name and join are swapped, name is the field on the linked record and join is the field that links to it. If the same join was written for lookupFields, lookupFields uses join_id.field_name in one string. If the join works in the UI but not in the script, build the saved search, load it in a script and log each column's join."
        caption="Most join errors are a join ID that does not exist for the record being searched. Based on Oracle's Column.join and Records Browser pages."
        desktop={{ width: 800, height: 689 }}
        mobile={{ width: 360, height: 1221 }}
      />

      <H2>1. Use a join from the Search Joins table</H2>
      <p>
        Each record in the <a href={RECORDS_BROWSER} className={linkClass}>SuiteScript Records Browser</a> has a <a href={RECORD_SUMMARY} className={linkClass}>Search Joins</a> table: the other searches you can reach from that record. Only those IDs work. A join that is valid on a customer search may not exist on a transaction search, so check the table for the record type you are actually searching.
      </p>

      <H2>2. Use the ID, not the label</H2>
      <p>
        The join is an internal ID such as <code>salesrep</code>, not the label you see on the form. Turn on Show Internal IDs under Home &gt; Set Preferences if you need to check a field&apos;s ID in the UI.
      </p>

      <H2>3. Check that name and join are not swapped</H2>
      <pre className={codeClass} tabIndex={0} aria-label="Swapped and correct name and join">
        <code>{swappedCode}</code>
      </pre>

      <H2>4. lookupFields uses a different form</H2>
      <p>
        <a href={LOOKUP_FIELDS} className={linkClass}>search.lookupFields</a> has no join option. Put both parts in one string:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Joined field in search.lookupFields">
        <code>{lookupCode}</code>
      </pre>

      <H2>5. Copy the join from a saved search</H2>
      <p>
        If the join works when you build the search in the UI, load that saved search in a script and log its columns. You get the exact name and join NetSuite uses.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Log the name and join of each saved search column">
        <code>{logCode}</code>
      </pre>

      <H2>Related SuiteScript errors</H2>
      <ul>
        <li><Link href="/blogs/netsuite-sss-invalid-srch-filter-join" className={linkClass}>SSS_INVALID_SRCH_FILTER_JOIN</Link>: the same problem in a search filter.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-srch-col" className={linkClass}>SSS_INVALID_SRCH_COL</Link>: the column itself is not valid.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-srch-filter" className={linkClass}>SSS_INVALID_SRCH_FILTER</Link>: a search filter is not valid.</li>
        <li><Link href="/blogs/netsuite-sss-search-timeout" className={linkClass}>SSS_SEARCH_TIMEOUT</Link>: the search took too long.</li>
      </ul>
    </ArticleLayout>
  );
}
