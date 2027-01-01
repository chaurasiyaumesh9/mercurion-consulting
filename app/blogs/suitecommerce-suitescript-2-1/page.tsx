import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("suitecommerce-suitescript-2-1");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const NOTICE =
  "https://community.oracle.com/netsuite/english/discussion/4516905/suitescript-migration-timeline-update-for-net-suite-commerce";

const scriptTable = [
  ["SuiteCommerce extensions and their backend services", "Wait. Keep them as they are"],
  ["SuiteCommerce Advanced source customizations", "Wait. Keep them as they are"],
  ["Scriptable Cart client scripts", "Wait. Oracle does not support 2.1 here yet"],
  ["Order scripts that run for web orders and back-office orders", "Ask NetSuite before you change them"],
  ["Scripts for fulfillment, invoices, purchasing or inventory", "Plan the move to 2.1"],
  ["RESTlets and scheduled scripts for other systems", "Plan the move to 2.1"],
];

const faqs = [
  {
    question: "Do SuiteCommerce extensions work with SuiteScript 2.1?",
    answer:
      "Not at this time. Oracle's help says SuiteScript 2.1 is not currently supported for Commerce website development. Versions 2.x, 2.0 and 1.0 are supported.",
  },
  {
    question: "Will my SuiteCommerce site stop working in NetSuite 2028.2?",
    answer:
      "Oracle has exempted Commerce-related scripts from that deadline and says a separate schedule will follow. Other scripts in your account are not exempt, and some of them may process your web orders.",
  },
  {
    question: "Does the exception cover SuiteCommerce Advanced and SiteBuilder?",
    answer:
      "Yes. Oracle lists SuiteCommerce, SuiteCommerce Advanced, SuiteCommerce MyAccount, SuiteCommerce InStore and SiteBuilder.",
  },
  {
    question: "Do I have to upgrade my SuiteCommerce Advanced version for this?",
    answer:
      "Oracle's notice does not ask for it. It says to keep running and maintaining your Commerce site as you do today, and to wait for Commerce-specific instructions.",
  },
];

export default function SuiteCommerceSuiteScriptPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Not sure which of your scripts are exempt?"
      ctaText="We list the scripts in your account, separate the Commerce ones from the rest, and plan the SuiteScript 2.1 work you really need."
      ctaButton="Ask for a script audit"
      service={{
        href: "/services/suitescript-2-1-migration",
        label: "SuiteScript migration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> Not yet. Oracle has exempted Commerce-related scripts from the SuiteScript 2.1 deadline in NetSuite 2028.2, and asks customers not to start migrating them. Every other script in your NetSuite account still has to move to 2.1 by that release.
      </p>

      <H2>What Oracle announced</H2>
      <p>
        On November 13, 2026, Oracle posted a <a href={NOTICE} className={linkClass}>timeline update for NetSuite Commerce</a>. It covers these products:
      </p>
      <ul>
        <li>SuiteCommerce</li>
        <li>SuiteCommerce Advanced</li>
        <li>SuiteCommerce MyAccount</li>
        <li>SuiteCommerce InStore</li>
        <li>SiteBuilder</li>
      </ul>
      <p>
        The exception also covers the earlier steps in 2027.1 and 2028.1. Oracle will send a separate schedule and instructions later. It has not given a date.
      </p>

      <H2>What is still not clear</H2>
      <p>
        Oracle says it is still reviewing how far the exception goes for customizations and extensions. So treat it as a pause, not a permanent pass. If your store has a lot of custom code, expect some work later.
      </p>

      <H2>Why you should not migrate early</H2>
      <p>
        It is not only about saving effort. Oracle&apos;s help says <a href={`${ORACLE}/section_163338080586.html`} className={linkClass}>SuiteScript 2.1 is not currently supported for Commerce website development</a>, and that <a href={`${ORACLE}/article_63082620519.html`} className={linkClass}>2.1 client scripts are not supported in Scriptable Cart</a>. A well-meant change to a cart script could break checkout.
      </p>

      <H2>Which scripts can wait and which cannot</H2>
      <p>
        Most stores have both kinds in one account. This is how we would sort them, based on Oracle&apos;s notice:
      </p>
      <DataTable
        label="SuiteScript 2.1 plan by type of script"
        headers={["Type of script", "What to do now"]}
        rows={scriptTable}
      />
      <p>
        The order scripts are the hard part. One script on the sales order can run for a web order and for an order that your team types in. Oracle&apos;s notice does not say which side it falls on, so ask NetSuite Customer Support about your own case and keep the answer in writing.
      </p>

      <H2>How to split your list</H2>
      <ol>
        <li>List every script that is not on 2.1. Here is <Link href="/blogs/find-scripts-not-on-suitescript-2-1" className={linkClass}>how to find them with a saved search</Link>.</li>
        <li>Add a column called Area, with three values: Commerce, Back office and Both.</li>
        <li>For client scripts on the sales order, check if the script is set to run in your web store. If it is, mark it Both.</li>
        <li>Ask your SuiteCommerce developer for the list of active extensions. Their code may not show up in the script list.</li>
        <li>Plan the Back office group now. Send your questions about the Both group to NetSuite.</li>
      </ol>

      <H2>Be careful with the account-wide setting</H2>
      <p>
        NetSuite has preferences that run 2.0 and 2.x server scripts on the 2.1 engine. Oracle says <a href={`${ORACLE}/section_157960966997.html`} className={linkClass}>scripts not yet supported in 2.1 are not affected</a>. Even so, turn them on in a sandbox first and place full test orders: guest, logged in, with a promotion, and with each payment and shipping method. Server scripts on the order can change how checkout behaves.
      </p>

      <p>
        If you want a developer to update your store scripts, see our <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce developer</Link> page.
      </p>

      <H2>What to do now</H2>
      <ul>
        <li>Keep maintaining your store as you do today. Fixes and small changes are fine.</li>
        <li>Do not pay for a full SuiteCommerce rewrite to 2.1 at this stage.</li>
        <li>Start on the back-office scripts. SuiteScript 1.0 comes first, because from 2027.1 it gets support for critical issues only.</li>
        <li>Check Oracle&apos;s notice again after each NetSuite release.</li>
      </ul>
      <p>
        This guide is about scripts. If you are looking at moving the store itself, for example from SuiteCommerce Advanced to SuiteCommerce, see our <Link href="/blogs/suitecommerce-advanced-to-suitecommerce" className={linkClass}>SuiteCommerce migration guide</Link>.
      </p>
    </ArticleLayout>
  );
}
