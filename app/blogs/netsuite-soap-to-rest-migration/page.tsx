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

const post = getBlogPost("netsuite-soap-to-rest-migration");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const FAQ_URL = `${ORACLE}/article_2104046421.html`;
const GUIDE_URL = `${ORACLE}/article_2095713813.html`;

const removalDates = [
  ["2026.1", "New integrations should use REST web services with OAuth 2.0"],
  [
    "2027.1",
    "New SOAP integrations can no longer be built, because new integrations can no longer use token-based authentication (TBA)",
  ],
  [
    "2027.1 or 2027.2",
    "Only the last SOAP version, 2025.2, is still supported. Oracle's pages give different releases for this (see below)",
  ],
  ["2028.2", "All SOAP versions are disabled and SOAP integrations stop working"],
];

const endpointDates = [
  ["2025.2", "Through 2028.1", "2028.2"],
  ["2025.1, 2024.2", "2027.2", "2028.2"],
  ["2024.1", "2027.1", "2028.2"],
  ["2023.2", "2026.2", "2028.2"],
  ["2023.1", "2026.1", "2028.2"],
  ["2021.2 to 2022.2", "Already ended", "2028.2"],
  ["2021.1", "Already ended", "2028.1"],
  ["2020.2", "Already ended", "2027.2"],
  ["2020.1", "Already ended", "2027.1"],
  ["2019.2", "Already ended", "2026.2"],
];

const operationMap = [
  ["add / update / upsert / delete", "POST / PATCH / PUT / DELETE on the record"],
  ["get, getList, getAll", "GET on the record or the record collection"],
  ["addList, updateList, upsertList, deleteList", "Batch operations"],
  ["search, searchMoreWithId", "GET with filters and collection paging, or a SuiteQL query"],
  ["getSavedSearch", "Saved searches through REST web services"],
  ["getDeleted", "A SuiteQL query"],
  ["initialize", "The create-form operation"],
  ["checkAsyncStatus", "The async service, one request at a time"],
  ["changePassword, changeEmail", "No replacement. REST does not log in with a user name and password"],
  ["getDataCenterUrls", "Not needed. REST uses your account-specific domain"],
];

const options = [
  [
    "REST web services",
    "Most standard record work. This is NetSuite's planned replacement for SOAP",
  ],
  [
    "SuiteScript RESTlet",
    "Records or actions that REST does not cover, or custom logic",
  ],
  ["Connector such as Celigo", "Common systems with standard data"],
];

const faqs = [
  {
    question: "Is NetSuite retiring SOAP web services?",
    answer:
      "Yes. NetSuite plans to disable all SOAP versions in the 2028.2 release, and SOAP integrations will stop working then. Some older versions are disabled before that.",
  },
  {
    question: "Can I still build a new SOAP integration?",
    answer:
      "Not from the 2027.1 release. NetSuite says new integrations should already use REST web services with OAuth 2.0.",
  },
  {
    question: "Will my existing SOAP integration keep working after 2027.1?",
    answer:
      "Yes, if its SOAP version is still available. Version 2020.1 is disabled from 2027.1, and support for older versions ends before they are disabled.",
  },
  {
    question: "Do I have to move REST integrations from TBA to OAuth 2.0?",
    answer:
      "NetSuite recommends OAuth 2.0, but only new integrations must use it, from the 2027.1 release. An existing REST integration on TBA can keep running. SOAP cannot use OAuth 2.0, so SOAP integrations have to move to REST.",
  },
  {
    question: "Is SOAP better than REST for NetSuite?",
    answer:
      "Not any more. New NetSuite records are no longer added to SOAP, and SOAP is being removed. REST supports OAuth 2.0, asynchronous requests and SuiteQL, and NetSuite says a business flow may need fewer calls.",
  },
  {
    question: "What replaces SOAP in NetSuite?",
    answer:
      "SuiteTalk REST web services. SuiteScript RESTlets cover cases where REST cannot be used.",
  },
];

export default function SoapToRestPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Need help moving from SOAP to REST?"
      ctaText="We find your SOAP integrations, plan the order of work and move them to REST."
      ctaButton="Tell us about your integrations"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> NetSuite plans to remove SOAP web services in the 2028.2 release, and integrations that still use SOAP will stop working. Older SOAP versions lose support and are switched off before that, and new SOAP integrations cannot be built from 2027.1. Find your SOAP integrations now, check which version each one uses, and plan the move to REST web services with OAuth 2.0.
      </p>

      <H2>Is NetSuite retiring SOAP?</H2>
      <p>
        Yes. According to <a href={FAQ_URL} className={linkClass}>NetSuite&apos;s SOAP removal FAQ</a>, version 2025.2 is the last planned SOAP version, and SOAP is removed in 2028.2. NetSuite gives three reasons:
      </p>
      <ul>
        <li>New records and business features have not been added to SOAP for a couple of years.</li>
        <li>SOAP does not support newer parts of NetSuite, such as SuiteAnalytics Workbooks.</li>
        <li>SOAP still logs in with token-based authentication, which no longer meets NetSuite&apos;s security standard.</li>
      </ul>

      <H2>The dates to know</H2>
      <p>
        These dates come from NetSuite&apos;s FAQ and its page on WSDL versions. They can change, so check both before you plan.
      </p>
      <DataTable
        label="SOAP removal dates"
        headers={["NetSuite release", "What changes"]}
        rows={removalDates}
      />
      <Diagram
        name="netsuite-soap-removal-timeline"
        alt="Timeline of the NetSuite SOAP removal. 2026.1: new integrations should use REST with OAuth 2.0. 2027.1: no new SOAP or TBA integrations. 2027.1 or 2027.2: only SOAP version 2025.2 is supported. 2028.2: all SOAP versions are disabled."
        caption="The SOAP removal timeline, based on NetSuite's SOAP removal FAQ and WSDL versioning page."
        desktop={{ width: 800, height: 355 }}
        mobile={{ width: 360, height: 862 }}
      />
      <p>
        <strong>One date is not settled.</strong> The FAQ says only the last version is supported from 2027.2. NetSuite&apos;s page on <a href={`${ORACLE}/section_N3418621.html`} className={linkClass}>support for existing WSDL versions</a> says 2027.1. Plan for the earlier one.
      </p>

      <H2>Older SOAP versions stop sooner</H2>
      <p>
        Every SOAP integration uses a version, called an endpoint. When support ends, the version still works but NetSuite no longer fixes bugs in it. When it is disabled, calls to it fail. This table follows the FAQ:
      </p>
      <DataTable
        label="Support end and disabled dates for each SOAP version"
        headers={["SOAP version", "Support ends", "Disabled from"]}
        rows={endpointDates}
        fitOnPhone
      />
      <p>
        If an integration has not been touched for years, check it first. Version 2019.1 and older are already disabled.
      </p>

      <H2>SOAP, TBA and OAuth 2.0 change together</H2>
      <p>
        SOAP needs token-based authentication (TBA), and it cannot use OAuth 2.0. From 2027.1, new integrations can no longer use TBA, which is why new SOAP integrations stop at the same release.
      </p>
      <p>
        REST integrations that already run on TBA can keep it, but NetSuite recommends moving them to OAuth 2.0. If you are rebuilding SOAP integrations anyway, set them up on OAuth 2.0 from the start. Our guide on <Link href="/blogs/netsuite-tba-to-oauth-2" className={linkClass}>moving from TBA to OAuth 2.0</Link> covers that change.
      </p>

      <H2>How to find your SOAP integrations</H2>
      <ol>
        <li>Review the integration records in your NetSuite account. The{" "}
          <a
            href={`${ORACLE}/section_4543338726.html`}
            className={linkClass}
          >
            Execution Log
          </a>{" "}
          on each record shows the SOAP version used.</li>
        <li>Check the SOAP web services usage log to see what is still making calls. It keeps up to 21 days, so it can miss jobs that run monthly.</li>
        <li>Ask each vendor or partner which method and version their app uses. For apps built by NetSuite, NetSuite says it will provide a REST version.</li>
        <li>Look in your own code for the version in the endpoint address, such as 2021_1.</li>
        <li>Make one list: system, owner, SOAP version, data moved, and how critical it is.</li>
      </ol>

      <H2>How to migrate SOAP to REST: the operation map</H2>
      <p>
        NetSuite&apos;s <a href={GUIDE_URL} className={linkClass}>SOAP to REST upgrade guide</a> lists a REST replacement for each SOAP operation. The common ones:
      </p>
      <DataTable
        label="SOAP operations and their REST replacements"
        headers={["SOAP operation", "REST replacement"]}
        rows={operationMap}
      />
      <p>
        The guide also lists which record types each one supports. Check every record your integration uses, not only the operations.
      </p>

      <H2>REST, RESTlet or connector?</H2>
      <DataTable
        label="REST, RESTlet or connector"
        headers={["Option", "Good for"]}
        rows={options}
      />
      <p>
        NetSuite says you should not expect REST to match SOAP completely, because some old SOAP features will not be added to REST. Where something is missing, it recommends RESTlets. For legacy tax, it suggests SuiteTax. Our guide to <Link href="/blogs/netsuite-restlet-vs-rest-web-services" className={linkClass}>RESTlet vs REST web services</Link> compares the two in detail.
      </p>

      <H2>Is SOAP better than REST for NetSuite?</H2>
      <p>
        Not any more. SOAP is being removed, and new records are no longer added to it. The upgrade guide lists what REST adds: OAuth 2.0, asynchronous requests for long jobs, SuiteQL queries, and no server-side code for standard record work. NetSuite also says a business flow may need fewer calls in REST than in SOAP.
      </p>

      <H2>How to plan the move for legacy SOAP integrations</H2>
      <ol>
        <li><strong>Start with risk:</strong> oldest version and most critical process first.</li>
        <li><strong>Map each call:</strong> list every SOAP operation and its REST or RESTlet replacement from the table above.</li>
        <li><strong>Change the login method:</strong> set up OAuth 2.0 in place of token-based authentication.</li>
        <li><strong>Build in a sandbox:</strong> use real examples, including the unusual ones.</li>
        <li><strong>Compare results:</strong> check that both versions create the same records, amounts and dates.</li>
        <li><strong>Switch one integration at a time:</strong> watch the errors after each one.</li>
      </ol>

      <H2>Common mistakes</H2>
      <ul>
        <li>Waiting for 2028.2 when the version you use loses support or stops earlier</li>
        <li>Assuming a vendor will move you without asking for a date</li>
        <li>Copying the old integration exactly, including parts nobody needs</li>
        <li>Testing only successful orders, and not errors or retries</li>
        <li>Running old and new together and creating duplicate records</li>
      </ul>

      <H2>Check your scripts at the same time</H2>
      <p>
        NetSuite also plans to require SuiteScript 2.1 for all scripts in 2028.2. If an integration uses older scripts, review both together. Start with <Link href="/blogs/find-scripts-not-on-suitescript-2-1" className={linkClass}>how to find scripts that are not on 2.1</Link>, or see our <Link href="/services/suitescript-2-1-migration" className={linkClass}>SuiteScript 2.1 migration services</Link>.
      </p>
    </ArticleLayout>
  );
}
