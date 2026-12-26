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

const post = getBlogPost("netsuite-csv-import-errors");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const GENERAL = `${ORACLE}/section_4568642498.html`;
const REPORTING = `${ORACLE}/section_N353446.html`;
const AUTO_NUM = `${ORACLE}/section_N452342.html`;

const fileTable = [
  ["The following file(s) could not be uploaded…", "The file was saved with the wrong encoding", "In Notepad, Save as with UTF-8, or remove special characters"],
  ["Different number of columns than in the header row", "A row has more values than there are headers", "Fix the row, or add the missing header"],
  ["Mandatory field missing for field 'XXXX'", "Extra commas you cannot see in Excel", "Open the file in Notepad and remove them"],
  ["Invalid character errors", "The wrong character encoding was chosen", "Pick the right encoding on the Scan & Upload step"],
];

const mappingTable = [
  ["Invalid country reference key US", "Country codes instead of names", "Use the country names NetSuite expects"],
  ["Transaction subsidiary … is not valid for entity …", "Subsidiary name without its parents", "Use the full path, such as Parent : Child"],
  ["Invalid department reference key", "Misspelled, inactive, or missing parent", "Use Parent : Child, check it is active, or map by internal or external ID"],
  ["Invalid effective date reference key", "Date not in your NetSuite date format", "Match the format in Home > Set Preferences"],
  ["Please enter a value for amount", "Duplicate lines, or Amount not a number", "Remove duplicates; format the column as Number"],
  ["You do not have permissions to set a value for element …", "The field is read-only, or its feature is off", "Turn on Ignore Read-Only Fields in Advanced Options"],
  ["A Saved Search with Internal ID … does not exist", "A field sources from a search you cannot use", "Make the search active and give access"],
  ["There is already an item with that name…", "A value repeated in a multi-select column", "Remove the repeated value, such as 5|5"],
];

const faqs = [
  {
    question: "Where do I see the errors from a NetSuite CSV import?",
    answer:
      "Some errors appear in the Import Assistant before the import runs. For errors after the data reaches NetSuite, Oracle says the import email notification contains a zip file listing the errors, including the column name and the number of rows affected.",
  },
  {
    question: "Why does Excel break my CSV import?",
    answer:
      "Oracle names three common problems: Excel can turn text into dates, it can show long numbers as exponents, and it can hide extra commas. Check the file in a text editor such as Notepad before you import.",
  },
  {
    question: "What does “AfterSubmit Script failed, record created with internalId” mean?",
    answer:
      "The record was saved, but an afterSubmit user event script failed after the save. Oracle says you only need to retry the script and should not run the CSV import again, or you may create duplicates.",
  },
  {
    question: "Should I match records by name, internal ID or external ID?",
    answer:
      "Names must match exactly what NetSuite shows, including parent names. Oracle recommends the external ID as the key when auto-generated numbering is on, because it avoids mismatches with generated names and IDs.",
  },
  {
    question: "Why do I get “Exceeded script usage limit” during an import?",
    answer:
      "A script that runs on the imported records used more governance units than its script type allows. Oracle points to the script type usage limits. The script, not the file, needs changing.",
  },
];

export default function CsvImportErrorsPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="An import that keeps failing?"
      ctaText="Send us the error file and a few sample rows. We find what NetSuite rejects and fix the file, the mapping or the script behind it."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript and NetSuite development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> Most NetSuite CSV import errors come from four places: the file itself (encoding, extra commas, column counts), values that do not match NetSuite (names, dates, amounts), records that already exist, and scripts that run on the imported records. Read the exact message, find its group below, and fix the file or mapping. For errors after import, check the zip file in the import email, which lists the columns and rows affected.
      </p>

      <Diagram
        name="csv-import-errors-fixes"
        alt="NetSuite CSV import errors: where to look. The file will not upload: check encoding, extra commas and column counts. Invalid reference key: match names exactly, or use internal or external IDs. Dates or amounts are rejected: match your NetSuite date format and format numbers as numbers. Records exist already: match on external ID and avoid duplicates. AfterSubmit Script failed: records are saved, retry the script, not the import."
        caption="Find the group first. Based on Oracle's CSV import error pages."
        desktop={{ width: 800, height: 667 }}
        mobile={{ width: 360, height: 1079 }}
      />

      <H2>Problems with the file</H2>
      <p>
        From Oracle&apos;s <a href={GENERAL} className={linkClass}>general import errors</a> and <a href={REPORTING} className={linkClass}>import error reporting</a> pages:
      </p>
      <DataTable
        label="CSV file errors in NetSuite"
        headers={["Message", "Cause", "Fix"]}
        rows={fileTable}
        cardsOnPhone
      />
      <p>
        Open the file in a text editor, not only in Excel. Oracle notes that Excel can show long numbers as exponents and hide extra commas, and that it can turn text into dates when you reopen and save the file.
      </p>

      <H2>Values NetSuite does not accept</H2>
      <DataTable
        label="CSV mapping and value errors in NetSuite"
        headers={["Message", "Cause", "Fix"]}
        rows={mappingTable}
        cardsOnPhone
      />
      <p>
        For the broader causes, see our guides to <Link href="/blogs/netsuite-invalid-fld-value" className={linkClass}>Invalid Field Value</Link>, <Link href="/blogs/netsuite-invalid-key-or-ref" className={linkClass}>INVALID_KEY_OR_REF</Link> and <Link href="/blogs/netsuite-please-enter-values-for" className={linkClass}>Please enter value(s) for</Link>.
      </p>

      <H2>Records that already exist</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>This entity already exists:</strong> often an external ID that another customer, lead or prospect already uses. See <Link href="/blogs/netsuite-dup-entity" className={linkClass}>DUP_ENTITY</Link>.</li>
        <li><strong>There is already a Custom Record Entry with that name:</strong> Oracle says the external ID in the file was already used for another record of that type.</li>
        <li><strong>Auto-generated numbers:</strong> with Allow Override off, ID values in the file are ignored. Oracle <a href={AUTO_NUM} className={linkClass}>recommends the external ID</a> as the matching key when auto-numbering is on.</li>
      </ul>

      <H2>Errors from scripts during the import</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>AfterSubmit Script failed, record created with internalId xxx:</strong> the record was saved and a script failed after it. Oracle says to retry the script and not run the import again.</li>
        <li><strong>Exceeded script usage limit:</strong> a script on the imported records ran out of governance units. See <Link href="/blogs/netsuite-sss-usage-limit-exceeded" className={linkClass}>SSS_USAGE_LIMIT_EXCEEDED</Link>.</li>
        <li><strong>Unexpected Error:</strong> on item imports, Oracle names mapping both Item Name and Store Display Name as a cause. See <Link href="/blogs/netsuite-unexpected-error" className={linkClass}>UNEXPECTED_ERROR</Link>.</li>
      </ul>

      <H2>Errors after the import finishes</H2>
      <p>
        Oracle calls these post processing errors. They happen after the data reaches NetSuite, such as an invalid value in a list field or a reference to the wrong record type. The import email goes to the address of the user who started the import, with a zip file listing the errors, the column names and the number of rows affected. Fix those rows and import only them again.
      </p>

      <p>
        For errors outside imports, see our list of <Link href="/blogs/netsuite-error-codes" className={linkClass}>NetSuite error codes</Link>.
      </p>

      <H2>Before your next import</H2>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Test with a few rows, ideally in a sandbox.</li>
        <li>Save the file as UTF-8 and check it in Notepad.</li>
        <li>Use names exactly as NetSuite shows them, with parent names, or map by internal or external ID.</li>
        <li>Match dates to your NetSuite date format.</li>
        <li>Use external IDs, so a second run updates records instead of duplicating them.</li>
        <li>Save the mapping, so the next import uses the same settings.</li>
      </ol>
    </ArticleLayout>
  );
}
