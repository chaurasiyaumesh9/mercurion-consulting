import Link from "next/link";
import {
  ArticleLayout,
  Diagram,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";
import { ErrorCodeSearch } from "@/app/blogs/components/ErrorCodeSearch";

const post = getBlogPost("netsuite-error-codes");

export const metadata = getPostMetadata(post);

type ErrorEntry = { code: string; slug: string; meaning: string; check: string };

const limitErrors: ErrorEntry[] = [
  { code: "SSS_USAGE_LIMIT_EXCEEDED", slug: "netsuite-sss-usage-limit-exceeded", meaning: "The script ran out of governance units.", check: "Calls that repeat inside a loop, such as load and save." },
  { code: "SSS_TIME_LIMIT_EXCEEDED", slug: "netsuite-sss-time-limit-exceeded", meaning: "The script ran longer than its script type allows.", check: "Log the elapsed time to find the slow step." },
  { code: "SSS_INSTRUCTION_COUNT_EXCEEDED", slug: "netsuite-sss-instruction-count-exceeded", meaning: "The script did too much JavaScript work in one run.", check: "Loops that never end, and loops inside loops." },
  { code: "SSS_MEMORY_USAGE_EXCEEDED", slug: "netsuite-sss-memory-usage-exceeded", meaning: "The script held too much data in memory at once.", check: "Search results stored in one array, big files, huge strings." },
  { code: "SSS_REQUEST_LIMIT_EXCEEDED", slug: "netsuite-sss-request-limit-exceeded", meaning: "Too many requests reached the account at once.", check: "Jobs that start together, and the Integration Governance page." },
  { code: "SSS_FILE_CONTENT_SIZE_EXCEEDED", slug: "netsuite-sss-file-content-size-exceeded", meaning: "A script tried to hold more than 10 MB of file content in memory.", check: "getContents on big files; read with lines.iterator instead." },
];

const searchErrors: ErrorEntry[] = [
  { code: "INVALID_SEARCH", slug: "netsuite-invalid-search", meaning: "NetSuite could not find the saved search the script asked for.", check: "The customsearch ID, and whether the search exists in this account." },
  { code: "SSS_SEARCH_TIMEOUT", slug: "netsuite-sss-search-timeout", meaning: "A search the script ran took too long.", check: "Add a date range and drop “contains” filters and unused columns." },
  { code: "SSS_INVALID_SRCH_COL", slug: "netsuite-sss-invalid-srch-col", meaning: "A search column is not valid for that search.", check: "The field ID, and whether the field needs a join." },
  { code: "SSS_INVALID_SRCH_COLUMN_JOIN", slug: "netsuite-sss-invalid-srch-column-join", meaning: "A column uses a join NetSuite does not recognise.", check: "The join ID in the Search Joins table of the Records Browser." },
  { code: "SSS_INVALID_SRCH_FILTER", slug: "netsuite-sss-invalid-srch-filter", meaning: "A filter has a value, operator or field NetSuite cannot use.", check: "Internal IDs for list fields, and the operator for the field type." },
  { code: "SSS_INVALID_SRCH_OPERATOR", slug: "netsuite-sss-invalid-srch-operator", meaning: "A filter uses an operator that does not suit the field type.", check: "anyof for List/Record fields, and the search.Operator enum." },
  { code: "SSS_INVALID_SRCH_FILTER_JOIN", slug: "netsuite-sss-invalid-srch-filter-join", meaning: "A filter uses a join NetSuite does not recognise.", check: "join = the link field ID, name = the field on the joined record." },
  { code: "SSS_INVALID_SRCH_COLUMN_SUM", slug: "netsuite-sss-invalid-srch-column-sum", meaning: "A column has a summary type NetSuite does not accept.", check: "search.Summary values, and Sum or Average only on numbers." },
];

const recordErrors: ErrorEntry[] = [
  { code: "INVALID_FLD_VALUE", slug: "netsuite-invalid-fld-value", meaning: "NetSuite would not accept the value for a field.", check: "The value type: dates as dates, amounts as numbers." },
  { code: "INVALID_FLD_RANGE", slug: "netsuite-invalid-fld-range", meaning: "A number is below the field’s minimum or above its maximum.", check: "Minimum Value and Maximum Value on the custom field." },
  { code: "INVALID_KEY_OR_REF", slug: "netsuite-invalid-key-or-ref", meaning: "A reference field got a value NetSuite does not accept.", check: "That the internal ID exists in this account and the field allows it." },
  { code: "Please enter value(s) for", slug: "netsuite-please-enter-values-for", meaning: "Required fields are empty.", check: "The fields listed after the colon, including ones the UI fills in." },
  { code: "MISSING_REQD_FLD", slug: "netsuite-missing-reqd-fld", meaning: "A SOAP request left a mandatory field empty.", check: "The field in the message, and the custom form the request uses." },
  { code: "DUP_ENTITY", slug: "netsuite-dup-entity", meaning: "The entity would duplicate one that already exists.", check: "An entity saved search on External ID." },
  { code: "UNIQUE_CUST_ID_REQD", slug: "netsuite-unique-cust-id-reqd", meaning: "Another customer already has that Customer ID.", check: "Match on external ID before creating, or use auto-numbering." },
  { code: "RCRD_DSNT_EXIST", slug: "netsuite-rcrd-dsnt-exist", meaning: "No record with that ID for that record type.", check: "The type, whether it was deleted, and sandbox versus production." },
  { code: "SSS_RECORD_TYPE_MISMATCH", slug: "netsuite-sss-record-type-mismatch", meaning: "The record exists but is a different type.", check: "Load it with its real type, such as a search result’s recordType." },
  { code: "INVALID_RCRD_TYPE", slug: "netsuite-invalid-rcrd-type", meaning: "NetSuite did not accept the record type.", check: "The record.Type enum, custom record IDs, and turned-off features." },
  { code: "RCRD_HAS_BEEN_CHANGED", slug: "netsuite-rcrd-has-been-changed", meaning: "Someone else saved the record after the script loaded it.", check: "Use submitFields, or reload the record and try again." },
  { code: "INVALID_INITIALIZE_REF", slug: "netsuite-invalid-initialize-ref", meaning: "The source record cannot be used, such as an order already billed or closed.", check: "The source ID, its type and its status." },
  { code: "INVALID_RCRD_TRANSFRM", slug: "netsuite-invalid-rcrd-transfrm", meaning: "The record.transform pair or a default value is not allowed.", check: "Oracle’s Supported Transformation Types table, then defaultValues." },
  { code: "INVALID_RCRD_INITIALIZE", slug: "netsuite-invalid-rcrd-initialize", meaning: "A default value used to create the record was not accepted.", check: "That the field is a supported default, and the internal ID is valid." },
  { code: "CANT_MODIFY_SUB", slug: "netsuite-cant-modify-sub", meaning: "The entity has transactions, so its subsidiary cannot change.", check: "Add a secondary subsidiary instead, or stop imports sending it." },
  { code: "INVALID_TRANS_SUB_ITEM (and _LOC, _ACCT, _DEPT, _CLASS, _ENTITY)", slug: "netsuite-transaction-subsidiary-not-valid", meaning: "Transaction subsidiary is not valid for the item, location, account or other record.", check: "Share the record with that subsidiary, or pick one that belongs to it." },
  { code: "INVALID_SUB", slug: "netsuite-invalid-sub", meaning: "Subsidiary restrictions on two records do not fit together.", check: "Line up the subsidiaries of the item and its accounts, or pick the right bank account." },
  { code: "CLOSED_TRAN_PRD", slug: "netsuite-closed-tran-prd", meaning: "The save would change a closed accounting period.", check: "The posting period, and whether it is locked or closed." },
  { code: "TRANS_UNBALNCD", slug: "netsuite-trans-unbalncd", meaning: "The transaction's debits and credits do not add up.", check: "Round each line to the currency precision and check tax lines." },
  { code: "INVALID_AMT", slug: "netsuite-invalid-amt", meaning: "Amount applied greater than total payments and credits.", check: "Apply no more than each invoice's amount due." },
  { code: "CANT_CREATE_SHIP_LABEL", slug: "netsuite-cant-create-ship-label", meaning: "A shipping label could not be generated: a value it needs is missing.", check: "Fill in the address field, weight or setup value the message names." },
  { code: "DUP_RCRD", slug: "netsuite-dup-rcrd", meaning: "The record already exists, or the match found more than one record.", check: "Match on internal ID, external ID or entity ID, and upsert." },
  { code: "EXCEEDED_MAX_FIELD_LENGTH", slug: "netsuite-exceeded-max-field-length", meaning: "A value is longer than the field allows.", check: "Shorten or truncate it to the limit in the message." },
  { code: "BIN_ITEM_UNAVAILBL", slug: "netsuite-bin-item-unavailbl", meaning: "The bin is not available for the item.", check: "Associate the bin with the item, in the right location." },
  { code: "INVALID_ACCT_TYP", slug: "netsuite-invalid-acct-typ", meaning: "An account's type is invalid, missing, or doesn't match its parent.", check: "Use a parent of the same type, or create a new account." },
  { code: "RCRD_LOCKED_BY_WF", slug: "netsuite-rcrd-locked-by-wf", meaning: "A workflow’s Lock Record action locked the record.", check: "The workflow, and the action’s Contexts field." },
  { code: "CANT_DELETE_… (record cannot be deleted)", slug: "netsuite-record-cannot-be-deleted", meaning: "Other records depend on the one you are deleting.", check: "Make it inactive, or remove the child records and links first." },
];

const scriptErrors: ErrorEntry[] = [
  { code: "FEATURE_DISABLED", slug: "netsuite-feature-disabled", meaning: "The request needs a feature that is turned off.", check: "Enable it in Enable Features, or check it in the script first." },
  { code: "SSS_INVALID_API_USAGE", slug: "netsuite-sss-invalid-api-usage", meaning: "A record method ran in an order standard mode does not allow.", check: "getText in user events, and getText after setValue on one field." },
  { code: "WRONG_PARAMETER_TYPE", slug: "netsuite-wrong-parameter-type", meaning: "A SuiteScript call got a parameter of the wrong type.", check: "Strings for response.write, getParameter and error.create." },
  { code: "SSS_INVALID_TYPE_ARG", slug: "netsuite-sss-invalid-type-arg", meaning: "A SuiteScript call got a value of the wrong type.", check: "file.Type for file.create, and strings or numbers for SuiteQL params." },
  { code: "SSS_MISSING_REQD_ARGUMENT", slug: "netsuite-sss-missing-reqd-argument", meaning: "A SuiteScript call was made without a value it needs.", check: "The argument named at the end of the message, and empty variables." },
  { code: "SSS_INVALID_SUBLIST_OPERATION", slug: "netsuite-sss-invalid-sublist-operation", meaning: "The script used a sublist line that does not exist, or a sublist that does not allow it.", check: "The line number against getLineCount; lines start at 0." },
  { code: "SSS_AUTHOR_MUST_BE_EMPLOYEE", slug: "netsuite-sss-author-must-be-employee", meaning: "The email author passed by the script does not match an employee.", check: "The author ID: an employee, not a customer or whoever is logged in." },
  { code: "FAILED_TO_SUBMIT_JOB_REQUEST_1", slug: "netsuite-failed-to-submit-job-request-1", meaning: "NetSuite rejected a script’s request to start a scheduled or map/reduce job.", check: "The reason in the message, unfinished runs, and the deployment’s status." },
  { code: "INSUFFICIENT_PERMISSION", slug: "netsuite-insufficient-permission", meaning: "The role the script runs with is not allowed to do this.", check: "Which role runs the script, then the permission named in the message." },
  { code: "SSS_INVALID_FORM_ELEMENT_NAME", slug: "netsuite-sss-invalid-form-element-name", meaning: "A field or sublist was added with an ID NetSuite will not accept.", check: "The custpage prefix, lowercase, and no spaces or symbols." },
  { code: "SSS_INVALID_UI_OBJECT_TYPE", slug: "netsuite-sss-invalid-ui-object-type", meaning: "A method was used on the wrong kind of field or UI object.", check: "insertSelectOption works only on custpage select fields." },
  { code: "SSS_STACK_FRAME_DEPTH_EXCEEDED", slug: "netsuite-sss-stack-frame-depth-exceeded", meaning: "Functions called each other until the call stack ran out.", check: "Recursion with no exit, and fieldChanged loops." },
  { code: "UNEXPECTED_ERROR", slug: "netsuite-unexpected-error", meaning: "NetSuite’s catch-all error; the message names no cause.", check: "Save the Error ID and check scripts on the record." },
  { code: "USER_ERROR", slug: "netsuite-user-error", meaning: "A general error code: the message carries the real cause.", check: "o:errorDetails in REST, a 429 means retry; scripts and workflows." },
];

const loginErrors: ErrorEntry[] = [
  { code: "SESSION_TIMED_OUT", slug: "netsuite-session-timed-out", meaning: "The session the request uses has ended.", check: "Keep session cookies, retry with a new session, or use token-based auth." },
  { code: "INVALID_LOGIN_ATTEMPT", slug: "netsuite-invalid-login-attempt", meaning: "NetSuite refused the login on that request.", check: "The Detail column in the Login Audit Trail." },
  { code: "invalid_grant (OAuth 2.0)", slug: "netsuite-oauth-2-invalid-grant", meaning: "NetSuite would not accept the authorization code or refresh token.", check: "The token’s age, then the Login Audit Trail." },
  { code: "WS_CONCUR_SESSION_DISALLWD", slug: "netsuite-ws-concur-session-disallwd", meaning: "A SOAP request was rejected because the same login was busy.", check: "Apps sharing one login, parallel requests, and retries." },
  { code: "SSS_INVALID_SCRIPTLET_ID", slug: "netsuite-sss-invalid-scriptlet-id", meaning: "The Suitelet URL points to a script NetSuite cannot run.", check: "The script and deploy IDs, and the Deployed box." },
  { code: "INVALID_SCRIPT_DEPLOYMENT_ID_1", slug: "netsuite-invalid-script-deployment-id", meaning: "requestRestlet or requestSuitelet got a deployment that is not valid for the script.", check: "deploymentId as a customdeploy_ string, paired with the right script." },
  { code: "SSS_AUTHORIZATION_HEADER_NOT_ALLOWED", slug: "netsuite-sss-authorization-header-not-allowed", meaning: "An Authorization header was set on requestRestlet or requestSuitelet.", check: "Remove it: NetSuite adds authentication itself." },
  { code: "SSS_INVALID_HEADER", slug: "netsuite-sss-invalid-header", meaning: "A script set a blocked or invalid header.", check: "Location, Server and security headers on Suitelet responses." },
  { code: "SSS_INVALID_URL", slug: "netsuite-sss-invalid-url", meaning: "An https call got a URL that is not complete.", check: "The https:// and host, and url.resolveScript for Suitelets." },
  { code: "SSS_CONNECTION_TIME_OUT", slug: "netsuite-sss-connection-time-out", meaning: "A call to an outside server did not connect in time.", check: "That the host is up, and the size of the request." },
  { code: "SSS_REQUEST_TIME_EXCEEDED", slug: "netsuite-sss-request-time-exceeded", meaning: "A call to an outside server took longer than NetSuite allows.", check: "5 seconds to connect, 45 to send: time the call, send less." },
  { code: "SSS_REQUEST_LOOP_DETECTED", slug: "netsuite-sss-request-loop-detected", meaning: "A script called back into itself over HTTPS too many times.", check: "A user event and a RESTlet that trigger each other." },
  { code: "SSS_INVALID_HOST_CERT", slug: "netsuite-sss-invalid-host-cert", meaning: "NetSuite would not trust the server’s secure connection.", check: "The URL spelling first, then the server’s certificate." },
  { code: "SSS_UNKNOWN_HOST", slug: "netsuite-sss-unknown-host", meaning: "NetSuite could not find the server named in the URL.", check: "The host in the message: typos, localhost or internal names." },
];

const allGuides = [...limitErrors, ...searchErrors, ...recordErrors, ...scriptErrors, ...loginErrors].map(
  ({ code, slug, meaning }) => ({ code, slug, meaning }),
);

function ErrorList({ label, entries }: { label: string; entries: ErrorEntry[] }) {
  return (
    <ul aria-label={label} className="space-y-4">
      {entries.map((entry) => (
        <li key={entry.slug} className="border border-[#D5E5E3] rounded-xl p-4 sm:p-5">
          <p className="font-bold [overflow-wrap:anywhere]">
            <Link href={`/blogs/${entry.slug}`} className={linkClass}>
              {entry.code}
            </Link>
          </p>
          <p className="mt-1">{entry.meaning}</p>
          <p className="mt-1">
            <strong>Check first:</strong> {entry.check}
          </p>
        </li>
      ))}
    </ul>
  );
}

const faqs = [
  {
    question: "Is there a full list of NetSuite error codes?",
    answer:
      "Yes. Oracle publishes the Error Status Codes list for SOAP web services, with about 1,300 codes and their messages, and many of the same codes appear in SuiteScript, imports and integrations. The search box on this page covers that list and our guides together.",
  },
  {
    question: "Where do I find the full NetSuite error message?",
    answer:
      "For a script, open the script deployment and check its Execution Log. For a login or token error, open the Login Audit Trail and add the Detail column. For a CSV import, check the import email, which has a zip file listing the errors and the rows affected.",
  },
  {
    question: "What does SSS mean in a NetSuite error code?",
    answer:
      "Codes that start with SSS come from SuiteScript, such as SSS_USAGE_LIMIT_EXCEEDED or SSS_INVALID_SRCH_COL. Other codes, such as INVALID_FLD_VALUE or RCRD_DSNT_EXIST, can come from scripts, imports, web services and integrations.",
  },
  {
    question: "Why does the same error appear in Celigo and in my script?",
    answer:
      "Integration tools pass NetSuite’s own error through. When Celigo shows INVALID_FLD_VALUE or Record has been changed, the cause is the same as in a script, so the fixes on these pages apply to both.",
  },
  {
    question: "Which NetSuite error should I fix first?",
    answer:
      "Start with errors that stop orders, payments or fulfilments from saving, then errors that repeat on many records. A single UNEXPECTED_ERROR that does not come back is usually less urgent than a limit error that fails every night.",
  },
];

export default function NetSuiteErrorCodesPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="An error you cannot pin down?"
      ctaText="Send us the full error message and where it happens. We find the cause in the script, the data or the integration, and fix it."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript and NetSuite development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> Most NetSuite error codes fall into five groups: script limits (SSS_…_EXCEEDED), search errors (SSS_INVALID_SRCH_…), record and data errors (INVALID_…, RCRD_…, Please enter value(s)), script code errors, and login or connection errors. Search for your code in the box below, or find it in the lists. Each entry says what it means, what to check first, and links to a full guide with the fixes.
      </p>

      <ErrorCodeSearch guides={allGuides} />

      <Diagram
        name="netsuite-error-codes-groups"
        alt="NetSuite error codes: which group? SSS_…_EXCEEDED or a timeout: script limits, such as units, time and instructions. SSS_INVALID_SRCH_…: search errors in a column, join or filter. INVALID_…, RCRD_… or Please enter value(s): record errors in a field value, ID or type. INVALID_LOGIN_ATTEMPT or invalid_grant: login errors, check the Login Audit Trail. UNEXPECTED_ERROR: save the Error ID and check scripts on the record."
        caption="Find the group first. Grouped from Oracle's SuiteScript error pages."
        desktop={{ width: 800, height: 599 }}
        mobile={{ width: 360, height: 1056 }}
      />

      <H2>How do you read a NetSuite error?</H2>
      <p>
        A NetSuite error has a code, such as INVALID_FLD_VALUE, and a message. The message often names the field, record, argument or role involved, so read it to the end before you change anything. Then note where it happened: in a script, a CSV import, an integration or the user interface. The same code can have different causes in each place.
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Scripts:</strong> the Execution Log on the script deployment.</li>
        <li><strong>Logins and tokens:</strong> the Login Audit Trail, with the Detail column added.</li>
        <li><strong>CSV imports:</strong> the import email and its zip file of errors.</li>
      </ul>

      <H2>Script limit errors</H2>
      <p>NetSuite stopped the script because it used too much of something. The fix is in how the script does the work, not in the data.</p>
      <ErrorList label="NetSuite script limit errors" entries={limitErrors} />

      <H2>Search errors</H2>
      <p>A saved search or a search in SuiteScript used a column, join or filter NetSuite could not run, or took too long.</p>
      <ErrorList label="NetSuite search errors" entries={searchErrors} />

      <H2>Record and data errors</H2>
      <p>NetSuite would not save or load a record because of a value, an ID, a record type or another process using the same record. These appear in scripts, imports and integrations alike.</p>
      <ErrorList label="NetSuite record and data errors" entries={recordErrors} />

      <H2>Script code and permission errors</H2>
      <p>The script itself called NetSuite the wrong way, or ran with a role that is not allowed to do the job.</p>
      <ErrorList label="NetSuite script code and permission errors" entries={scriptErrors} />

      <H2>Login and connection errors</H2>
      <p>An integration could not log in, or a script could not reach an outside server.</p>
      <ErrorList label="NetSuite login and connection errors" entries={loginErrors} />

      <H2>CSV import and Celigo errors</H2>
      <p>
        CSV imports have their own messages, such as invalid reference keys and file encoding problems. See our guide to <Link href="/blogs/netsuite-csv-import-errors" className={linkClass}>NetSuite CSV import errors</Link>. For integration flows, see <Link href="/blogs/celigo-netsuite-errors" className={linkClass}>common Celigo NetSuite errors</Link>, which covers how the same NetSuite errors look inside Celigo.
      </p>
      <p>
        If an error keeps coming back, or you would rather hand it over, our <Link href="/services/suitescript-development" className={linkClass}>SuiteScript development agency</Link> service fixes scripts like these, and our <Link href="/services/suitecommerce-support" className={linkClass}>SuiteCommerce support</Link> service covers errors on your web store.
      </p>
    </ArticleLayout>
  );
}
