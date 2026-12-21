import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("celigo-netsuite-errors");

export const metadata = getPostMetadata(post);

const DOCS = "https://docs.celigo.com/hc/en-us/articles";

const quickTable = [
  ["SSS_TIME_LIMIT_EXCEEDED", "One page of records took longer than 5 minutes in NetSuite"],
  ["SSS_REQUEST_LIMIT_EXCEEDED", "Too many requests to NetSuite at the same time"],
  ["Gateway Timeout", "Too many flows running at once for your concurrency limit"],
  ["Duplicate sales orders", "The same record was processed by two calls at the same time"],
  ["A customer record with this ID already exists", "Customer IDs are built from names, and two customers share a name"],
  ["Could not find a match for an item", "The SKU does not match exactly, often because of hidden characters"],
];

const timeLimitSteps = [
  ["Export or lookup", "Make the saved search stricter. Put the narrowest filter first"],
  ["Import with dynamic lookups", "Use fewer lookups, or a lookup cache"],
  ["Import with a duplicate check", "Make the existing-record search strict"],
  ["Import into busy records", "Check NetSuite scripts and workflows on that record"],
  ["Still failing", "Use a smaller page size, so less work happens in each call"],
];

const faqs = [
  {
    question: "Where do I see the full Celigo error?",
    answer:
      "Click the error count on the flow step to open the error table. From there you can see the error details and, for NetSuite steps, the request and response from the Actions menu.",
  },
  {
    question: "Should I just retry failed records?",
    answer:
      "Retry when you need one record processed now, but still find the cause. Celigo says most runtime errors come from data quality, so the same error usually comes back if nothing changes.",
  },
  {
    question: "Can a NetSuite script cause a Celigo error?",
    answer:
      "Yes. Records that Celigo creates or updates still run the user event scripts and workflows on that record type in NetSuite. A slow or failing script can make the import fail or time out.",
  },
  {
    question: "Why does Celigo create duplicate sales orders?",
    answer:
      "Celigo's help says intermittent duplicates with the same ID are most likely caused by several calls processing the same record at once. Review the concurrency settings.",
  },
];

export default function CeligoNetSuiteErrorsPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Is your Celigo flow still failing?"
      ctaText="We find why NetSuite integrations fail, fix the flow or the scripts behind it, and help stop the same error coming back."
      ctaButton="Send us the error"
      service={{
        href: "/services/celigo-netsuite-integration",
        label: "Celigo integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> Open the error table in Celigo and read the error code and source first. Most NetSuite errors come from four causes: too much work in one call, too many calls at once, data that does not match, or a script in NetSuite. Fix the cause, then retry the records.
      </p>

      <H2>Start here: read the error properly</H2>
      <ol>
        <li><strong>Open the error table.</strong> Click the error count on the flow step. Each error shows when it happened, its source and its classification.</li>
        <li><strong>Check where it came from.</strong> Celigo&apos;s own guide splits errors into <a href="https://www.celigo.com/blog/understanding-and-resolving-flow-runtime-errors/" className={linkClass}>internal and external errors</a>. Internal errors come from the flow, such as mappings or scripts. External errors come from NetSuite or the other system.</li>
        <li><strong>Look at the request and response.</strong> For NetSuite steps, Celigo lets you <a href={`${DOCS}/4415332748699-Review-request-and-response-errors-in-NetSuite`} className={linkClass}>view the request and response</a> from the Actions menu. This shows exactly what was sent and what NetSuite answered.</li>
        <li><strong>Check what changed.</strong> If a flow that worked starts failing, look at the audit log and at recent changes in NetSuite.</li>
      </ol>

      <H2>Common Celigo NetSuite errors at a glance</H2>
      <DataTable
        label="Common Celigo NetSuite errors and their usual cause"
        headers={["Error", "Usual cause"]}
        rows={quickTable}
      />

      <H2>SSS_TIME_LIMIT_EXCEEDED</H2>
      <p>
        Celigo shows this as &quot;Script Execution Time Exceeded&quot;. NetSuite gives each call <a href={`${DOCS}/49847919937179-Troubleshoot-NetSuite-error-SSS-TIME-LIMIT-EXCEEDED`} className={linkClass}>5 minutes</a>, and that time covers the whole page of records. With a page size of 20, NetSuite must create and save all 20 sales orders within 5 minutes.
      </p>
      <DataTable
        label="How to fix SSS_TIME_LIMIT_EXCEEDED"
        headers={["Where it fails", "What to try"]}
        rows={timeLimitSteps}
      />
      <p>
        The NetSuite side is often missed. Every sales order that Celigo saves also runs the user event scripts and workflows on sales orders. If one of them is slow, every record in the page gets slower. Check the script execution log in NetSuite at the time of the error.
      </p>

      <H2>SSS_REQUEST_LIMIT_EXCEEDED and Gateway Timeout</H2>
      <p>
        Both usually mean too many requests reach NetSuite at the same time. Your NetSuite account allows a set number of requests at once, and every integration shares it.
      </p>
      <ul>
        <li>Ask NetSuite how many concurrent requests your account allows.</li>
        <li>In Celigo, open each production NetSuite connection and check the <strong>RESTlet Concurrency Level</strong>. Celigo says the <a href={`${DOCS}/115001813031-Troubleshoot-NetSuite-error-SSS-REQUEST-LIMIT-EXCEEDED`} className={linkClass}>total across all connections</a> must not be more than your NetSuite limit.</li>
        <li>Count your other integrations too. A connector from another company uses the same limit.</li>
        <li>For Gateway Timeout, Celigo also suggests <a href={`${DOCS}/15585938984347-Resolve-Netsuite-error-Gateway-Timeout-The-proxy-server-did-not-receive-a-timely-response-from-the-upstream-server`} className={linkClass}>matching the limits</a> between Celigo and NetSuite.</li>
      </ul>

      <H2>Duplicate sales orders</H2>
      <p>
        If a flow sometimes creates the same sales order twice, Celigo says the <a href={`${DOCS}/7451057095835-Duplicate-sales-orders`} className={linkClass}>most likely cause</a> is several calls processing the record at the same time. Review the concurrency settings.
      </p>
      <p>
        Also make sure the import checks for an existing order, for example by the store order number. Then a retry updates the order instead of creating a second one. Do not make that check so broad that it slows every page.
      </p>

      <H2>&quot;A customer record with this ID already exists&quot;</H2>
      <p>
        Orders fail when NetSuite builds the customer ID from the name, and a second customer has the same name. Celigo&apos;s fix is to <a href={`${DOCS}/115002516067-Importing-a-customer-record-with-an-existing-Customer-ID-throwing-an-error`} className={linkClass}>turn on auto-generated numbers</a> for customers in NetSuite, then retry the orders.
      </p>

      <H2>Item not found, even though it exists</H2>
      <p>
        If an order fails because an active item cannot be found, compare the SKU in both systems character by character. Celigo shows a case where the SKU had a <a href={`${DOCS}/360004839591-Import-Order-in-Magento-throwing-Inactive-Item-error`} className={linkClass}>hidden zero-width space</a>. Extra spaces at the start or end cause the same problem.
      </p>

      <H2>Fix the cause, not only the record</H2>
      <p>
        Celigo says <a href={`${DOCS}/16182234244635-Investigate-troubleshoot-errors`} className={linkClass}>most runtime errors come from data quality</a>, and most go back to a change in one of the systems. Retrying a record fixes today. Fixing the cause stops the same error tomorrow.
      </p>
      <ul>
        <li>Write down each error, its cause and the fix, so your team can fix it faster next time.</li>
        <li>Add a check in the source system, such as a required SKU or address field.</li>
        <li>Tell your team before someone changes a field, script or workflow that the flow uses.</li>
      </ul>

      <H2>When you need a developer</H2>
      <ul>
        <li>The error points to a SuiteScript or workflow in NetSuite.</li>
        <li>The same error keeps coming back after every retry.</li>
        <li>The flow needs a rule that Celigo&apos;s settings cannot express.</li>
        <li>Nobody knows who built the flow or why it was set up that way.</li>
      </ul>

      <H2>How we approached it</H2>
      <p>
        One business needed WooCommerce and NetSuite data to stay dependable across connected commerce operations. We implemented WooCommerce and NetSuite data synchronization through Celigo.
      </p>
      <p>
        Seeing &quot;Record has been changed&quot;? See <Link href="/blogs/celigo-record-has-been-changed" className={linkClass}>how to fix the Celigo Record has been changed error</Link>. If Shopify bundles arrive with the wrong total, see <Link href="/blogs/netsuite-item-group-wrong-prices" className={linkClass}>why NetSuite item group prices go wrong</Link>. If refunds are missing, see <Link href="/blogs/shopify-refund-not-syncing-netsuite" className={linkClass}>why Shopify refunds do not sync to NetSuite</Link>.
      </p>
      <p>
        If your integration still uses NetSuite SOAP web services, plan for that too. See our <Link href="/blogs/netsuite-soap-to-rest-migration" className={linkClass}>SOAP to REST migration guide</Link>.
      </p>
    </ArticleLayout>
  );
}
