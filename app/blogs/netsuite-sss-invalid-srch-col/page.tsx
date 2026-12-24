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

const post = getBlogPost("netsuite-sss-invalid-srch-col");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const SEARCH_CREATE = `${ORACLE}/section_4345171487.html`;
const LOOKUP_FIELDS = `${ORACLE}/section_4345776651.html`;
const CREATE_COLUMN = `${ORACLE}/section_4345776927.html`;
const COLUMN_JOIN = `${ORACLE}/section_460655456542.html`;
const RECORDS_BROWSER = `${ORACLE}/chapter_N3169369.html`;
const SHOW_IDS = `${ORACLE}/section_N3420345.html`;
const ERROR_CODES = `${ORACLE}/section_N3539978.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const whereTable = [
  ["search.create(options)", "A value in options.columns is not a valid column, string, or array of columns or strings"],
  ["search.lookupFields(options)", "options.columns names a field that does not exist on that record type"],
];

const causesTable = [
  ["Field label instead of ID", "'Sales Rep'", "'salesrep'"],
  ["Field on another record, no join", "'custitem_brand' on a sales order search", "name 'custitem_brand', join 'item'"],
  ["Body field that is not a search column", "Field is in the Fields table only", "Read it from the record, or find a column that is listed"],
  ["Custom field ID changed or not applied", "'custbody_old_id'", "The current ID, applied to this record type"],
  ["Wrong shape for columns", "{ label: 'Email' } with no name", "{ name: 'email', label: 'Email' }"],
];

// custitem_brand stands for any custom field on the item record.
const wrongCode = `// Fails: custitem_brand is an item field, not a sales order column
search.create({
  type: search.Type.SALES_ORDER,
  columns: ['tranid', 'custitem_brand']
});`;

const rightCode = `// Works: read custitem_brand from the item on each line
search.create({
  type: search.Type.SALES_ORDER,
  columns: [
    'tranid',
    search.createColumn({ name: 'custitem_brand', join: 'item' })
  ]
});`;

const loadCode = `const saved = search.load({ id: 'customsearch_my_search' });
saved.columns.forEach((c) => {
  log.debug('Column', JSON.stringify({ name: c.name, join: c.join }));
});`;

const faqs = [
  {
    question: "What does SSS_INVALID_SRCH_COL mean in NetSuite?",
    answer:
      "A search column in your script is not valid for that search. The field ID may be wrong, the field may be on another record and need a join, or it may not be available as a search column at all. The message names the column that failed.",
  },
  {
    question: "Why does the message mention nlobjSearchColumn in a SuiteScript 2.x script?",
    answer:
      "The error text still uses the SuiteScript 1.0 name: An nlobjSearchColumn contains an invalid column, or is not in proper syntax. Oracle lists that same message for search.lookupFields in SuiteScript 2.x, so it does not mean your script is on 1.0.",
  },
  {
    question: "How do I find the correct column ID for a NetSuite search?",
    answer:
      "Open the SuiteScript Records Browser, pick the record, and look at its Search Columns and Search Joins tables. You can also turn on Show Internal IDs under Home > Set Preferences, then click a field label to see its ID.",
  },
  {
    question: "Why does search.lookupFields throw SSS_INVALID_SRCH_COL?",
    answer:
      "Oracle says lookupFields throws it when you ask for a field that does not exist on that record type. Check the field ID, and for a field on a linked record use the join_id.field_name form.",
  },
  {
    question: "Is SSS_INVALID_SRCH_COL the same as INVALID_SRCH_CSTM_FLD?",
    answer:
      "No. Oracle lists INVALID_SRCH_CSTM_FLD separately, for a search that refers to a custom field that is restricted or not applied to the record type. Both point to a column the search cannot use, so the checks are similar.",
  },
];

export default function InvalidSearchColumnPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Search script still failing?"
      ctaText="Send us the error and the search code. We find the right column or join and fix the script."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_INVALID_SRCH_COL</code> means one of your search columns is not valid for that search. Most often the field ID is wrong, or the field sits on another record and needs a join. Check the column named in the message against the Search Columns table in the SuiteScript Records Browser.
      </p>

      <H2>What the error looks like</H2>
      <p>
        The full message is usually <em>An nlobjSearchColumn contains an invalid column, or is not in proper syntax:</em> followed by the column name. The name at the end is your best clue: that is the column NetSuite could not use.
      </p>
      <p>
        The message says nlobjSearchColumn even in SuiteScript 2.x. Oracle lists the same text for <a href={LOOKUP_FIELDS} className={linkClass}>search.lookupFields</a>, so it does not mean the script is on 1.0.
      </p>

      <H2>Where SSS_INVALID_SRCH_COL comes from</H2>
      <DataTable
        label="SuiteScript methods that throw SSS_INVALID_SRCH_COL"
        headers={["Method", "When Oracle says it is thrown"]}
        fitOnPhone
        rows={whereTable}
      />
      <p>
        Sources: <a href={SEARCH_CREATE} className={linkClass}>search.create(options)</a> and <a href={LOOKUP_FIELDS} className={linkClass}>search.lookupFields(options)</a>. A saved search you load and run can fail the same way if one of its columns is no longer valid.
      </p>

      <H2>The five common causes</H2>
      <Diagram
        name="sss-invalid-srch-col-causes"
        alt="SSS_INVALID_SRCH_COL: find the cause. If the field is on a different record, add a join: the field ID on the other record as name, and the linking field as join. If you used the field label, not its ID, use the internal ID from the Records Browser or the field help popup. If the field exists but is not a search column, check the Search Columns table for the record, and if it is not there read it from the record instead. If a custom field was renamed, removed or not applied, check the custom field ID and which record types it applies to. If the columns value has the wrong shape, pass a search.Column, a string, or an array of them; objects need a name."
        caption="Start with the column name in the error message, then match it to one of these causes."
        desktop={{ width: 800, height: 711 }}
        mobile={{ width: 360, height: 1210 }}
      />
      <DataTable
        label="Common causes of SSS_INVALID_SRCH_COL with a wrong and a right example"
        headers={["Cause", "Fails", "Works"]}
        rows={causesTable}
        cardsOnPhone
      />

      <H2>Cause 1: the field is on another record</H2>
      <p>
        A search returns fields from its own record type. To get a field from a linked record, you need a join. Oracle&apos;s <a href={COLUMN_JOIN} className={linkClass}>Column.join</a> example explains it: <strong>name</strong> is the field on the joined record, and <strong>join</strong> is the field on your search&apos;s record that points to it. In the example below, <code>custitem_brand</code> stands for any custom field on the item record.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Search column that fails without a join">
        <code>{wrongCode}</code>
      </pre>
      <pre className={codeClass} tabIndex={0} aria-label="Search column that works with a join">
        <code>{rightCode}</code>
      </pre>
      <p>
        With search.lookupFields, the same idea uses a different form: <code>join_id.field_name</code>, for example <code>salesrep.firstname</code> on a customer.
      </p>

      <H2>Cause 2: the label was used instead of the internal ID</H2>
      <p>
        SuiteScript needs the field&apos;s internal ID, not the label you see on the form. Oracle&apos;s <a href={CREATE_COLUMN} className={linkClass}>search.createColumn</a> reference also notes that for a list or record field you cannot pass its text value as a column. If you need the text, use a formula column with <code>name: &apos;formulatext&apos;</code>.
      </p>
      <p>
        To see IDs in the UI, turn on <a href={SHOW_IDS} className={linkClass}>Show Internal IDs</a>: go to Home &gt; Set Preferences and check Show Internal IDs on the General subtab. Then click any field label, and the ID shows in the help popup.
      </p>

      <H2>Cause 3: the field is not a search column</H2>
      <p>
        A field can be on the record and still not be usable in a search. The <a href={RECORDS_BROWSER} className={linkClass}>SuiteScript Records Browser</a> lists, for each record, separate tables for Fields, Search Joins, Search Filters and Search Columns. Oracle describes Search Columns as the fields you can include in search results, so take column IDs from that table.
      </p>
      <p>
        Oracle also warns against IDs you find in the page source: not all of them are supported in SuiteScript, and they can change. Use the IDs from the Records Browser.
      </p>

      <H2>Cause 4: a custom field changed</H2>
      <p>
        If the script worked before and fails now, check custom fields first. Someone may have changed the field ID, removed the field, or changed which record types it applies to. Compare the ID in the script with the custom field record.
      </p>
      <p>
        You may see a different error for this case. Oracle&apos;s <a href={ERROR_CODES} className={linkClass}>error code list</a> has INVALID_SRCH_CSTM_FLD for a custom field that is restricted or not applied to the record type. The fix is the same: use a field that applies to this record.
      </p>

      <H2>Cause 5: the columns value has the wrong shape</H2>
      <p>
        search.create accepts a search.Column, a string, or an array of either. An object also works if it has a <code>name</code>, with optional join, summary, formula, function, label and sort. Oracle says the error is thrown when options.columns is none of these, so check for an object with no name or an empty value in the array.
      </p>

      <H2>A quick way to get working column IDs</H2>
      <p>
        Build the search in the NetSuite UI first, where you can pick fields from lists. Save it, then load it in a script and log its columns. You get the exact name and join for every column.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code to log the columns of a saved search">
        <code>{loadCode}</code>
      </pre>
      <p>
        You can then load the saved search in your script, or copy those names into search.create.
      </p>

      <H2>Related SuiteScript errors</H2>
      <ul>
        <li><Link href="/blogs/netsuite-sss-invalid-srch-filter" className={linkClass}>SSS_INVALID_SRCH_FILTER</Link>: a search filter is not valid.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-srch-column-join" className={linkClass}>SSS_INVALID_SRCH_COLUMN_JOIN</Link>: a column&apos;s join is not valid.</li>
        <li><Link href="/blogs/netsuite-sss-missing-reqd-argument" className={linkClass}>SSS_MISSING_REQD_ARGUMENT</Link>: a required parameter is missing.</li>
        <li><Link href="/blogs/netsuite-sss-usage-limit-exceeded" className={linkClass}>SSS_USAGE_LIMIT_EXCEEDED</Link>: the script ran out of governance units.</li>
        <li><Link href="/blogs/netsuite-sss-time-limit-exceeded" className={linkClass}>SSS_TIME_LIMIT_EXCEEDED</Link>: the script ran too long.</li>
      </ul>
    </ArticleLayout>
  );
}
