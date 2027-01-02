import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("find-scripts-not-on-suitescript-2-1");

export const metadata = getPostMetadata(post);

const releaseDates = [
  ["2026.2", "SuiteScript 2.1 becomes the standard for new and existing scripts"],
  ["2027.1", "SuiteScript 1.0 gets support for critical issues only"],
  [
    "2028.1",
    "SuiteScript 1.0 cannot be deployed in new accounts. 2.0 and 2.x scripts run as 2.1 by default",
  ],
  ["2028.2", "All new and existing scripts must use SuiteScript 2.1"],
];

const inventoryColumns = [
  ["Script name and ID", "So everyone talks about the same script"],
  ["Version", "1.0 usually needs a rewrite. 2.0 and 2.x often need less"],
  ["Script type", "Client scripts and RESTlets need their own tests"],
  ["Last run", "Shows whether anyone still needs it"],
  ["Owner", "Your team, a partner, or a bundle vendor"],
  ["Business process", "What stops if this script stops"],
  ["Connected systems", "Who else must test the change"],
  ["Decision", "Retire, replace, or migrate"],
];

const priorities = [
  ["1.0, business critical", "Plan first. It needs the most work and testing"],
  ["1.0, low risk", "Good practice scripts to learn the process"],
  ["2.0 or 2.x, business critical", "Test early in a sandbox on the 2.1 runtime"],
  ["2.0 or 2.x, low risk", "Move in groups"],
  ["Not used any more", "Retire it. Do not migrate it"],
];

const faqs = [
  {
    question: "How do I check which SuiteScript version a script uses?",
    answer:
      "Go to Customization > Scripting > Scripts and use the API Version filter. You can also open the script file and look for the @NApiVersion tag near the top.",
  },
  {
    question: "Does @NApiVersion 2.x count as SuiteScript 2.1?",
    answer:
      "No. Oracle lists 2.x with the older values that are expected to be removed in NetSuite 2028.2. Test the script, then change the tag to 2.1.",
  },
  {
    question: "Can I just change the tag from 2.0 to 2.1?",
    answer:
      "Sometimes, but test first. SuiteScript 2.1 runs on a different engine, so a script can upload without errors and still fail or behave differently when it runs.",
  },
  {
    question: "What about scripts that came from a bundle or partner?",
    answer:
      "Ask the vendor which release will use SuiteScript 2.1 and when. Keep these scripts in your list, so they are not forgotten.",
  },
];

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[15px] leading-relaxed";

export default function FindOldScriptsPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Want us to audit your scripts?"
      ctaText="We list your scripts, decide what to retire or migrate, and move them to SuiteScript 2.1 in stages."
      ctaButton="Ask for a script audit"
      service={{
        href: "/services/suitescript-2-1-migration",
        label: "SuiteScript migration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> In NetSuite, go to Customization &gt; Scripting &gt; Scripts and filter by API Version. Anything that is 1.0, 2.0 or 2.x needs a decision before the 2028.2 release. For a list you can share and reuse, build a saved search on script records where API Version is not 2.1.
      </p>

      <H2>Why this matters now</H2>
      <p>
        Oracle has published a <a href="https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_7161922360.html" className={linkClass}>timeline for moving to SuiteScript 2.1</a>. Dates can change, so check it before you plan.
      </p>
      <DataTable
        label="SuiteScript 2.1 timeline"
        headers={["NetSuite release", "What changes"]}
        rows={releaseDates}
      />
      <p>
        <strong>Using SuiteCommerce?</strong> Oracle has exempted Commerce-related scripts from the 2028.2 deadline for now and asks customers not to start migrating them yet. Your other NetSuite scripts still need a plan. See <Link href="/blogs/suitecommerce-suitescript-2-1" className={linkClass}>which SuiteCommerce scripts can wait</Link>.
      </p>

      <H2>Three ways to find older scripts in NetSuite</H2>
      <p>
        Oracle describes <a href="https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_0827101556.html" className={linkClass}>three methods</a>. Choose by how many scripts you have.
      </p>
      <ol>
        <li><strong>Script list, for a quick look.</strong> Open Customization &gt; Scripting &gt; Scripts, set the API Version filter to 1.0, and note the results. Repeat for each older version.</li>
        <li><strong>Saved search, for a working list.</strong> Create a saved search for script records with API Version is not 2.1. Add name, ID, script type, API version, owner and description. You can run it again as scripts are migrated, so it also shows your progress.</li>
        <li><strong>SuiteAnalytics Workbook, for large accounts.</strong> Use the same filter and group the results by API version or script type.</li>
      </ol>

      <H2>Check the code repository too</H2>
      <p>
        If your scripts are also kept in a repository, compare it with the list from NetSuite. A 2.1 script file should have this tag near the top:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Example of a SuiteScript 2.1 file header"><code>{`/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */`}</code></pre>
      <p>
        This command lists the JavaScript files that do not have it. Run it from the project folder on Mac, Linux or Git Bash:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Command to list files without the 2.1 tag"><code>{`grep -rLE "@NApiVersion[[:space:]]+2\\.1" --include="*.js" --exclude-dir=node_modules .`}</code></pre>
      <p>
        Some results will be libraries or shared modules without a tag. Do not skip them. Find out which scripts load them, and test them together.
      </p>

      <H2>What the version filter does not tell you</H2>
      <ul>
        <li><strong>Whether the script is still used.</strong> Check its deployments and execution log before you spend time on it.</li>
        <li><strong>Which version really runs.</strong> An account preference can run 2.0 and 2.x server scripts on the 2.1 engine. Look at the Execute As Version field on the script record as well.</li>
        <li><strong>How hard the change is.</strong> A short 1.0 script can be easy, and a 2.0 RESTlet that feeds another system can be risky.</li>
      </ul>

      <H2>Turn the list into a plan</H2>
      <p>
        Export the search to a spreadsheet and complete these columns. Some come from NetSuite, and the rest need your team:
      </p>
      <DataTable
        label="Columns for a script inventory"
        headers={["Column", "Why you need it"]}
        rows={inventoryColumns}
      />

      <H2>Which scripts to fix first</H2>
      <DataTable
        label="Order of work by script version and risk"
        headers={["Script", "What to do"]}
        rows={priorities}
      />
      <p>
        Plan the critical scripts first, but practice on simple ones. Oracle also recommends starting with low-complexity scripts.
        For 1.0 scripts, our <Link href="/blogs/suitescript-1-0-to-2-1-api-map" className={linkClass}>SuiteScript 1.0 to 2.1 API map</Link> shows the 2.1 equivalent of every nlapi and nlobj call. When the code is ready, you can <Link href="/blogs/suitescript-1-0-upgrade-same-file" className={linkClass}>upgrade the script in its existing file</Link>.
      </p>

      <H2>Test 2.0 scripts before you change them</H2>
      <p>
        NetSuite has <a href="https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_157960966997.html" className={linkClass}>account preferences</a> that run 2.0 and 2.x server scripts on the 2.1 engine without changing the files. Use them in a sandbox first:
      </p>
      <ol>
        <li>Go to Setup &gt; Company &gt; Preferences &gt; General Preferences.</li>
        <li>Turn on the options to execute 2.0 and 2.x server scripts as 2.1, and save.</li>
        <li>Run the business processes that use those scripts.</li>
        <li>Check the execution logs, and compare the results with production.</li>
        <li>When a script works, change its tag to 2.1.</li>
      </ol>
      <p>
        The preferences do not cover client scripts, so test those separately. Oracle keeps a list of <a href="https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_0827015351.html" className={linkClass}>common problems after the switch</a>, including date formats, invalid JSON and RESTlet responses. We list them all, grouped by how they show up, in <Link href="/blogs/suitescript-2-0-vs-2-1" className={linkClass}>SuiteScript 2.0 vs 2.1: what changes and what breaks</Link>.
      </p>

      <H2>Common mistakes</H2>
      <ul>
        <li>Treating 2.x as if it were 2.1</li>
        <li>Migrating scripts that nobody uses</li>
        <li>Forgetting bundle and partner scripts</li>
        <li>Checking only that the script runs, and not that the values are right</li>
        <li>Adding new 1.0 or 2.0 scripts while the migration is going on</li>
      </ul>
      <p>
        If you also have SOAP integrations, plan both together, because NetSuite expects to remove SOAP in the same release. See our <Link href="/blogs/netsuite-soap-to-rest-migration" className={linkClass}>SOAP to REST migration guide</Link>.
      </p>
    </ArticleLayout>
  );
}
