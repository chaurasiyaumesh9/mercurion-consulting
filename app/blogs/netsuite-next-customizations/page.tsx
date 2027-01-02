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

const post = getBlogPost("netsuite-next-customizations");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const NEXT_FAQ = `${ORACLE}/article_7130219835.html`;
const REVIEW = `${ORACLE}/T_subsect_77140211325_1.html`;
const ACCESS = `${ORACLE}/T_article_6105821113_1.html`;
const ACCESS_STEPS = `${ORACLE}/T_article_0804110002_1.html`;
const LIST_MODES = `${ORACLE}/article_3190034196.html`;
const HTML_DOC = `${ORACLE}/section_1518456409.html`;
const AI_DESC = `${ORACLE}/article_0109014837.html`;
const AI_DESC_RULES = `${ORACLE}/article_0109020149.html`;
const LLM_MODULE = `${ORACLE}/article_9123730083.html`;
const AI_UNITS = `${ORACLE}/article_2163848930.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const testPlaces = [
  ["What it is", "A copy of production with a snapshot of data, workflows and customizations", "Your sandbox account, with NetSuite Next enabled by role"],
  ["How long", "30 days. You can request a new one after it expires", "Longer than 30 days at a time"],
  ["Good for", "A first look by admins and key users", "Testing and developing script changes"],
  ["AI units", "Separate pool, so production units are not used", "Check your account's AI Unit usage page"],
];

const clientCode = `/**
 * @NApiVersion 2.1
 * @NScriptType ClientScript
 */
define(['N/ui/message'], (message) => {
  const pageInit = (context) => {
    // Instead of document.getElementById(...).disabled = true
    context.currentRecord.getField({ fieldId: 'memo' }).isDisabled = true;

    // Instead of injecting a <div> banner into the page
    message.create({
      type: message.Type.INFORMATION,
      title: 'Memo is locked',
      message: 'This field is filled in automatically.',
    }).show();
  };
  return { pageInit };
});`;

const faqs = [
  {
    question: "Will our SuiteScript customizations work in NetSuite Next?",
    answer:
      "Oracle says scripts, custom records, workflows and other customizations are expected to continue working, and most custom scripts do not require changes. Some client scripts, form customizations or portlet scripts that directly manipulate HTML or page structure may need review.",
  },
  {
    question: "Can we switch back to the current NetSuite interface?",
    answer:
      "It depends on your role's access setting. With Optional, users can switch between both. With NetSuite Next only, they cannot. With No access, they stay on the current version.",
  },
  {
    question: "How long does a NetSuite Next Preview Account last?",
    answer:
      "30 days. An administrator can't extend it, but can request a new one. Eligible customers can also enable NetSuite Next in a sandbox for longer testing.",
  },
  {
    question: "Is NetSuite Next available in every account?",
    answer:
      "No. Oracle says it is being made available in phases. Administrators see an in-application banner when the account is eligible.",
  },
  {
    question: "Does Ask Oracle need a separate ChatGPT or Claude license?",
    answer:
      "No. Oracle says Ask Oracle is included with your NetSuite license. AI features consume NetSuite AI Units.",
  },
];

export default function NetSuiteNextCustomizationsPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Want your scripts checked before NetSuite Next?"
      ctaText="We review client, portlet and form scripts for page manipulation, and rewrite what needs it with SuiteScript APIs."
      ctaButton="Discuss a script review"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> Oracle expects your scripts, workflows and custom records to keep working in NetSuite Next. The exception to look for is code that touches the page&apos;s HTML or structure directly: some client scripts, form customizations and portlet scripts. Find those first, then test them in a Preview Account or sandbox before you give NetSuite Next to users.
      </p>

      <H2>What is NetSuite Next, and do we have it?</H2>
      <p>
        Oracle&apos;s <a href={NEXT_FAQ} className={linkClass}>NetSuite Next FAQ</a> describes it as the next generation of NetSuite, with a redesigned interface, embedded AI, agents and an assistant called Ask Oracle. It is not a new product: the platform and data stay the same.
      </p>
      <p>
        Availability is the part to check. Oracle says it is releasing NetSuite Next in phases, so the features may not be in your account yet. Administrators see an in-app banner when the account is eligible. From there they can request a Preview Account, enable Ask Oracle in the current interface, or enable NetSuite Next in production. Oracle notes that some exclusions may apply.
      </p>

      <H2>Will our customizations keep working?</H2>
      <p>
        In most cases, yes. The FAQ says customizations are expected to continue working and most custom scripts need no changes. Note the word &quot;expected&quot;: it is a reason to test, not to skip testing. Oracle&apos;s page on <a href={REVIEW} className={linkClass}>reviewing customizations</a> adds that scripts which work with the user interface might need adjusting.
      </p>
      <p>
        Changing the page directly is not supported today either. Oracle&apos;s SuiteScript help says <a href={HTML_DOC} className={linkClass}>direct access to the NetSuite UI through the DOM</a> is not supported, and says to use SuiteScript APIs. The same page says inline HTML fields on forms, except Suitelet forms, will be deprecated in a future release.
      </p>

      <H2>Which scripts should we review first?</H2>
      <p>
        Download your SuiteScript files and search them. We suggest starting with these strings:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>document.</strong> and <strong>window.document</strong>, including getElementById and querySelector.</li>
        <li><strong>jQuery</strong> or <strong>$(</strong> used against NetSuite pages.</li>
        <li><strong>innerHTML</strong>, and HTML strings that add buttons, banners or styles.</li>
        <li><strong>INLINEHTML</strong> fields added to record forms by user event scripts.</li>
        <li>Portlet scripts that build their own HTML.</li>
      </ul>
      <p>
        A match is not proof that something will break. It tells you what to open and test. Also check forms for custom code typed into inline HTML custom fields, which a file search will miss.
      </p>

      <H2>How to replace a DOM change</H2>
      <p>
        Many DOM tricks have a SuiteScript equivalent. This client script disables a field and shows a message without touching the page&apos;s HTML:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Client script using SuiteScript APIs instead of the DOM">
        <code>{clientCode}</code>
      </pre>
      <p>
        If there is no API for what a script does, ask whether users still need it. A custom form, a workflow or a Suitelet may cover the same need. See <Link href="/blogs/suitescript-client-vs-user-event-script" className={linkClass}>client script vs user event script</Link> for where each kind of logic belongs.
      </p>

      <H2>Where should we test: Preview Account or sandbox?</H2>
      <p>
        Both work. These details come from Oracle&apos;s <a href={NEXT_FAQ} className={linkClass}>FAQ</a>:
      </p>
      <DataTable
        label="NetSuite Next Preview Account and sandbox compared"
        headers={["", "Preview Account", "Sandbox"]}
        rows={testPlaces}
        cardsOnPhone
      />
      <p>
        The Preview Account is a snapshot, so later changes in production do not show up in it. That includes access changes. For eligible customers, sandboxes get NetSuite Next at the same time as the primary account.
      </p>
      <p>
        For each flagged script, run the real task with the role that uses it: create, edit, copy and view. Compare the result with the current interface. Both experiences use the same account data, so a saved record appears in both.
      </p>

      <H2>How do we control who gets it?</H2>
      <p>
        Access is set per role. Go to <a href={ACCESS_STEPS} className={linkClass}>Setup &gt; Agent management &gt; NetSuite Next access</a>. Oracle gives each <a href={ACCESS} className={linkClass}>eligible role</a> one of three settings:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>NetSuite Next only:</strong> users move to NetSuite Next the next time they log in.</li>
        <li><strong>Optional:</strong> users can switch between both versions.</li>
        <li><strong>No access:</strong> users stay on the current version.</li>
      </ul>
      <p>
        We suggest Optional for a pilot group first. To pilot with only some people in a role, Oracle suggests copying the role, giving the copy access and assigning it to those users. Some lists and records may <a href={LIST_MODES} className={linkClass}>not have every option</a> in NetSuite Next yet, so a way back helps. Customer, Employee, Partner, Advanced Partner and Vendor Center roles are not eligible.
      </p>

      <H2>A test order that works</H2>
      <Diagram
        name="netsuite-next-customization-checks"
        alt="NetSuite Next customization checks. If a client or portlet script changes page HTML, rewrite it with SuiteScript APIs and test it. If a form uses inline HTML, plan a replacement. If users rely on a list or record option, check it in NetSuite Next. If custom records or fields lack context, add AI descriptions. If scripts only use SuiteScript APIs, still run a normal test."
        caption="Our suggested order, based on Oracle's NetSuite Next help pages."
        desktop={{ width: 800, height: 599 }}
        mobile={{ width: 360, height: 1075 }}
      />

      <H2>What about custom records and AI answers?</H2>
      <p>
        Your custom records keep working, but Ask Oracle may not know what they mean. Oracle lets you add an <a href={AI_DESC} className={linkClass}>AI description</a> to custom record types, transaction types, fields and segments. AI features use it only after it passes validation.
      </p>
      <p>
        Oracle&apos;s <a href={AI_DESC_RULES} className={linkClass}>writing guidelines</a> limit it to 280 characters. Say what the object is for and what data it holds, in plain words. Leave out internal codes, menu paths and instructions to the AI.
      </p>

      <H2>What about N/llm scripts and SuiteCommerce sites?</H2>
      <p>
        The <a href={LLM_MODULE} className={linkClass}>N/llm module</a> lets SuiteScript 2.1 server scripts call a large language model. It is a separate thing from the new interface, and Oracle limits it to accounts in certain regions. Methods that send requests to a model consume <a href={AI_UNITS} className={linkClass}>AI Units</a>, so check usage before a script runs in bulk.
      </p>
      <p>
        For SuiteCommerce, the NetSuite Next help pages we read describe the NetSuite application that your staff use. We found no statement on them about changes to SuiteCommerce storefronts. Do test the back office work behind your store, such as order, item and fulfillment screens.
      </p>

      <H2>Related guides</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-ai-connector-permissions" className={linkClass}>NetSuite AI Connector permissions</Link>: connect an outside AI assistant with a limited role.</li>
        <li><Link href="/blogs/find-scripts-not-on-suitescript-2-1" className={linkClass}>Find scripts not on SuiteScript 2.1</Link>: list them while you review.</li>
        <li><Link href="/blogs/netsuite-2027-1-changes" className={linkClass}>NetSuite 2027.1 changes</Link>: other work to plan this year.</li>
        <li><Link href="/blogs/netsuite-workflow-vs-suitescript" className={linkClass}>Workflow vs SuiteScript</Link>: when a script can be replaced.</li>
      </ul>
    </ArticleLayout>
  );
}
