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

const post = getBlogPost("suitescript-1-0-upgrade-same-file");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const DECEMBER = `${ORACLE}/article_4103611695.html`;
const CONVERTING = `${ORACLE}/article_160098641577.html`;
const FORM_LEVEL = `${ORACLE}/section_4575178433.html`;
const TIMELINE = `${ORACLE}/article_7161922360.html`;
const NOT_MAPPED = `${ORACLE}/article_160098633600.html`;
const VALIDATION = `${ORACLE}/section_4486246568.html`;
const EDIT_FILES = `${ORACLE}/section_N542738.html`;
const PATHS = `${ORACLE}/article_0817042416.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const options = [
  ["What you do", "Upload the 2.1 code as a new file, then select it in the Script File field", "Replace the contents of the 1.0 file"],
  ["Works for", "Scripts with a script record", "Scripts with a script record, and client scripts attached to a custom form"],
  ["What stays linked", "The existing script record", "The script record or custom form, still pointing at the same file"],
  ["Old code", "Stays in the old file", "Overwritten, so save a copy first"],
];

const beforeCode = `// SuiteScript 1.0 user event, before submit
function beforeSubmit(type) {
  if (type !== 'create') return;
  if (!nlapiGetFieldValue('memo')) {
    nlapiSetFieldValue('memo', 'Web order');
  }
}`;

const afterCode = `/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define([], () => {
  const beforeSubmit = (context) => {
    if (context.type !== context.UserEventType.CREATE) return;
    const rec = context.newRecord;
    if (!rec.getValue({ fieldId: 'memo' })) {
      rec.setValue({ fieldId: 'memo', value: 'Web order' });
    }
  };
  return { beforeSubmit };
});`;

const faqs = [
  {
    question: "Can I upgrade a SuiteScript 1.0 script without creating a new script record?",
    answer:
      "Yes. Oracle documents two ways. Upload the converted code as a new file and select it on the existing script record, or replace the contents of the existing file. Both need valid SuiteScript 2.1 code of the same script type.",
  },
  {
    question: "Can I change the script type while upgrading?",
    answer:
      "Not with these two options. Oracle says the SuiteScript 2.1 code must match the original script type. Moving a scheduled script to map/reduce, for example, is a separate change.",
  },
  {
    question: "How do I upgrade a SuiteScript 1.0 client script attached to a form?",
    answer:
      "Replace the contents of the existing script file with SuiteScript 2.1 code. The form stays linked to the same file, and NetSuite runs the matching function when a form event fires.",
  },
  {
    question: "Does NetSuite convert the code for me when I edit the file?",
    answer:
      "No. Replacing the file only swaps the code. You convert it first, by hand or with a tool, and you review and test the result. Oracle lists a SuiteScript agent skill and SuiteCloud Developer Assistant as options.",
  },
  {
    question: "Do SuiteScript 1.0 scripts stop working in 2027.1?",
    answer:
      "Oracle's timeline does not say they stop. In 2027.1, SuiteScript 1.0 moves to support for critical issues only. Oracle's general timeline requires SuiteScript 2.1 for all scripts by 2028.2. Check Commerce scripts separately.",
  },
];

export default function SuiteScriptSameFileUpgradePost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Still running SuiteScript 1.0?"
      ctaText="Send us your script list. We convert the code to 2.1, test it in your sandbox and plan the swap."
      ctaButton="Ask about your scripts"
      service={{
        href: "/services/suitescript-2-1-migration",
        label: "SuiteScript 2.1 migration",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> You can now upgrade a SuiteScript 1.0 entry point script to 2.1 by replacing the code in its existing file. The script record or custom form stays linked to that file. The new code must be valid SuiteScript 2.1 for the same script type. NetSuite does not convert the code for you.
      </p>

      <H2>What changed in December 2026?</H2>
      <p>
        Oracle&apos;s <a href={DECEMBER} className={linkClass}>December monthly release notes for NetSuite 2026.2</a> (help page dated December 11, 2026) list &quot;SuiteScript 2.1 Upgrades for Existing Entry Point Scripts&quot;. You can edit the file in the File Cabinet. You can also ship the updated file in a SuiteApp update with SuiteBundler or SuiteCloud Development Framework (SDF).
      </p>
      <p>
        This matters most for client scripts attached to a custom form, which may have no script record to repoint. Oracle&apos;s <a href={FORM_LEVEL} className={linkClass}>form-level deployment page</a> now says to upgrade them by replacing the file contents. It also helps vendors and agencies who maintain SuiteApps, because the file in the update can stay the same one.
      </p>

      <p className="border-l-4 border-[#0D9488] pl-4">
        <strong>Running SuiteCommerce?</strong> Do not apply this to storefront code yet. Oracle&apos;s help says <a href={`${ORACLE}/section_163338080586.html`} className={linkClass}>SuiteScript 2.1 is not currently supported for Commerce website development</a>. See <Link href="/blogs/suitecommerce-suitescript-2-1" className={linkClass}>which SuiteCommerce scripts can wait</Link>.
      </p>

      <H2>Which upgrade option should you use?</H2>
      <p>
        Oracle&apos;s <a href={CONVERTING} className={linkClass}>conversion guide</a> gives two options. When you select a new file on an existing script record and save, NetSuite sets the SuiteScript API Version field to 2.1.
      </p>
      <DataTable
        label="Two ways to apply a SuiteScript 2.1 upgrade"
        headers={["", "New file on the script record", "Replace the existing file"]}
        rows={options}
        cardsOnPhone
      />
      <p>
        Our advice: if the script has a script record, the new file is the easier one to undo, because the old file is still there. Use the same-file option for form-attached client scripts, and when other things depend on that file staying where it is.
      </p>
      <Diagram
        name="suitescript-same-file-upgrade"
        alt="How to apply a SuiteScript 2.1 upgrade. If the client script is attached to a custom form, replace the contents of the existing file. If the script has a script record and you want to keep the old file, upload a new file and select it on the record. If the script ships in a SuiteApp, update the file with SuiteBundler or SDF. If the script type also needs to change, plan it as a separate change. If the code is not converted and tested yet, do not overwrite anything."
        caption="Choosing how to apply the upgrade. Options from Oracle's help pages, order of choice is our advice."
        desktop={{ width: 800, height: 599 }}
        mobile={{ width: 360, height: 1143 }}
      />

      <H2>What does the new code need?</H2>
      <p>
        At a minimum, Oracle says to include JSDoc comments, a <code>define</code> function and a return statement. Every <code>nlapi</code> call has to be replaced with its 2.1 equivalent. Here is a small user event before and after.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="SuiteScript 1.0 before submit function">
        <code>{beforeCode}</code>
      </pre>
      <pre className={codeClass} tabIndex={0} aria-label="The same logic as a SuiteScript 2.1 user event script">
        <code>{afterCode}</code>
      </pre>
      <p>
        Some calls have <a href={NOT_MAPPED} className={linkClass}>no direct 2.1 equivalent</a>. Date helpers such as <code>nlapiAddDays</code> become plain JavaScript. <code>nlapiYieldScript</code> has no 2.1 API, and subrecords are scripted differently. Our <Link href="/blogs/suitescript-1-0-to-2-1-api-map" className={linkClass}>1.0 to 2.1 API map</Link> covers the common calls.
      </p>
      <p>
        NetSuite also <a href={VALIDATION} className={linkClass}>checks 2.1 entry point files</a> for required elements. It returns an error if one is missing or badly formatted, for example when you upload the file.
      </p>

      <H2>How do you swap the file safely?</H2>
      <p>
        A same-file swap changes what runs for every record and form that uses the file. This order is our advice.
      </p>
      <ol className="list-decimal pl-6 space-y-2">
        <li><strong>Find what uses the file.</strong> Check script records, their deployments and custom forms. Check whether other scripts load it as a library.</li>
        <li><strong>Save the 1.0 copy.</strong> Download it or commit it to version control.</li>
        <li><strong>Convert and review.</strong> Keep the script type the same, and change behavior later.</li>
        <li><strong>Replace the file in a sandbox first.</strong> Test each entry point, each event type and each role that matters.</li>
        <li><strong>Deploy at a quiet time.</strong> Then check the execution log and the record or form itself.</li>
      </ol>
      <p>
        To edit in place, go to the Documents tab, open the folder, click Edit next to the file, then Edit on the file record, and save. Oracle allows <a href={EDIT_FILES} className={linkClass}>direct editing</a> for files up to 512 KB. For larger files, upload a replacement on the same file record.
      </p>
      <p>
        We have not found an Oracle page that describes switching a swapped file back to 1.0. Test your rollback in the sandbox before you rely on it.
      </p>

      <H2>How much time do you have?</H2>
      <p>
        From Oracle&apos;s <a href={TIMELINE} className={linkClass}>SuiteScript 2.1 transition timeline</a>:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>2027.1:</strong> SuiteScript 1.0 gets support for critical issues only. For other problems you convert to 2.1 first.</li>
        <li><strong>2028.1:</strong> 1.0 scripts can no longer be deployed in new accounts. Existing accounts can still deploy them.</li>
        <li><strong>2028.2:</strong> all new and existing scripts must use SuiteScript 2.1.</li>
      </ul>
      <p>
        Oracle can revise these dates. Start by listing what you have, then convert low-risk scripts first. Oracle&apos;s <a href={PATHS} className={linkClass}>migration path page</a> also lists AI tools that help, and says to review all generated code before production. For the wider release, see <Link href="/blogs/netsuite-2027-1-changes" className={linkClass}>what changes in NetSuite 2027.1</Link>.
      </p>

      <H2>Related guides</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/find-scripts-not-on-suitescript-2-1" className={linkClass}>Find scripts that are not on SuiteScript 2.1</Link>.</li>
        <li><Link href="/blogs/suitescript-1-0-to-2-1-api-map" className={linkClass}>SuiteScript 1.0 to 2.1 API map</Link>.</li>
        <li><Link href="/blogs/suitescript-2-0-vs-2-1" className={linkClass}>SuiteScript 2.0 vs 2.1</Link>.</li>
        <li><Link href="/blogs/suitecommerce-suitescript-2-1" className={linkClass}>SuiteScript 2.1 and SuiteCommerce</Link>.</li>
      </ul>
    </ArticleLayout>
  );
}
