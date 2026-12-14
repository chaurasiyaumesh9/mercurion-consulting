import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("netsuite-soap-to-rest-migration");

export const metadata = getPostMetadata(post);

const removalDates = [
  ["2026.1", "New integrations should use REST with OAuth 2.0"],
  ["2027.1", "New SOAP integrations can no longer be built"],
  ["2027.2", "Only the last SOAP version, 2025.2, is supported"],
  ["2028.2", "All SOAP versions are disabled"],
];

const endpointDates = [
  ["2019.2", "2026.2"],
  ["2020.1", "2027.1"],
  ["2020.2", "2027.2"],
  ["2021.1", "2028.1"],
  ["2021.2 to 2025.2", "2028.2"],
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
    question: "When will NetSuite SOAP web services stop working?",
    answer:
      "NetSuite plans to disable all SOAP versions in the 2028.2 release. Some older versions are disabled before that.",
  },
  {
    question: "Can I still build a new SOAP integration?",
    answer:
      "Not from the 2027.1 release. NetSuite says new integrations should already use REST web services with OAuth 2.0.",
  },
  {
    question:
      "Will my existing SOAP integration keep working after 2027.1?",
    answer:
      "Yes, if its SOAP version is still available. Version 2020.1 is disabled from 2027.1.",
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
        <strong>Short answer:</strong> NetSuite plans to remove SOAP web services in the 2028.2 release, and integrations that still use SOAP will stop working. Some older SOAP versions are switched off before that. Find your SOAP integrations now, check which version each one uses, and plan the move to REST web services with OAuth 2.0.
      </p>

      <H2>The dates to know</H2>
      <p>
        These dates come from <a href="https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_2104046421.html" className={linkClass}>NetSuite&apos;s SOAP removal FAQ</a>. They can change, so check the page before you plan.
      </p>
      <DataTable
        label="SOAP removal dates"
        headers={["NetSuite release", "What changes"]}
        rows={removalDates}
      />

      <H2>Older SOAP versions stop sooner</H2>
      <p>
        Every SOAP integration uses a version, called an endpoint. NetSuite disables the oldest ones with each release:
      </p>
      <DataTable
        label="When each SOAP version is disabled"
        headers={["SOAP version", "Disabled from"]}
        rows={endpointDates}
      />
      <p>
        If an integration has not been touched for years, check it first.
      </p>

      <H2>How to find your SOAP integrations</H2>
      <ol>
        <li>Review the integration records in your NetSuite account. The{" "}
          <a
            href="https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_4543338726.html"
            className={linkClass}
          >
            Execution Log
          </a>{" "}
          on each record shows the SOAP version used.</li>
        <li>Check the SOAP web services usage log to see what is still making calls. It keeps up to 21 days, so it can miss jobs that run monthly.</li>
        <li>Ask each vendor or partner which method and version their app uses.</li>
        <li>Look in your own code for the version in the endpoint address, such as 2021_1.</li>
        <li>Make one list: system, owner, SOAP version, data moved, and how critical it is.</li>
      </ol>

      <H2>REST, RESTlet or connector?</H2>
      <DataTable
        label="REST, RESTlet or connector"
        headers={["Option", "Good for"]}
        rows={options}
      />
      <p>
        NetSuite says you should not expect REST to match SOAP completely. Where something is missing, it recommends RESTlets.
      </p>

      <H2>How to plan the move</H2>
      <ol>
        <li><strong>Start with risk:</strong> oldest version and most critical process first.</li>
        <li><strong>Map each call:</strong> list every SOAP operation and its REST or RESTlet replacement. NetSuite has an upgrade guide for this.</li>
        <li><strong>Change the login method:</strong> new integrations should use OAuth 2.0 in place of token-based authentication.</li>
        <li><strong>Build in a sandbox:</strong> use real examples, including the unusual ones.</li>
        <li><strong>Compare results:</strong> check that both versions create the same records, amounts and dates.</li>
        <li><strong>Switch one integration at a time:</strong> watch the errors after each one.</li>
      </ol>

      <H2>Common mistakes</H2>
      <ul>
        <li>Waiting for 2028.2 when the version you use stops earlier</li>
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
