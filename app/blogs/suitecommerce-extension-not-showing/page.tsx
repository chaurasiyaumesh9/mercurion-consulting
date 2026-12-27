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

const post = getBlogPost("suitecommerce-extension-not-showing");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[15px] leading-relaxed";

const statusTable = [
  ["Complete", "The theme and extensions are active on that domain. Move on to the version and the cache."],
  ["In Process", "NetSuite is still working on it. Wait."],
  ["Pending", "Another activation is ahead of yours in the queue. Wait."],
  ["Error", "The activation failed. Click view log to see which step failed."],
];

const faqs = [
  {
    question: "How long does it take for a SuiteCommerce extension to show?",
    answer:
      "First the activation must reach Complete, and several activations are processed one at a time. After that, caching can delay what you see. Oracle lists 5 minutes for page.ss, 2 hours for scripts and 7 days for images and CSS in the CDN, unless you clear the cache.",
  },
  {
    question: "Why is my extension not listed in Extension Manager?",
    answer:
      "Extension Manager only lists extensions that work with your SuiteCommerce version. The extension must also be deployed to the account or installed as a SuiteApp. Check the target and target_version values in the manifest first.",
  },
  {
    question: "Do I need to activate an extension on every domain?",
    answer:
      "Yes. NetSuite allows one domain per activation, so an extension that is active on your test domain is not active on the live one until you activate it there too.",
  },
  {
    question: "Does updating an extension put the new version live?",
    answer:
      "No. Oracle says an update is not applied to your domain automatically. You need to edit the activation, check the Update box and activate again.",
  },
];

export default function SuiteCommerceExtensionNotShowingPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Extension still not showing on your store?"
      ctaText="We check the activation, the manifest and the browser errors, find out why the extension is missing, and fix it on a test domain first."
      ctaButton="Tell us what is missing"
      service={{
        href: "/services/suitecommerce-support",
        label: "SuiteCommerce support",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> Open Commerce &gt; Extensions &gt; Extension Manager and check that the status is Complete, for the right domain and the right version. Then clear the domain&apos;s cache and look again in a private window. If the extension is still missing, its manifest may not cover that part of the site, or a JavaScript error may be stopping it.
      </p>

      <H2>Check these five things in order</H2>
      <p>
        Start at the top. The first three checks need no code.
      </p>
      <Diagram
        name="suitecommerce-extension-not-showing-checklist"
        alt="Flowchart with five checks for a SuiteCommerce extension that is not showing: status and domain, active version, domain cache, manifest applications, and browser console errors, with the fix for each."
        caption="Five checks for an extension that is active but not visible. Each one is explained below."
        desktop={{ width: 800, height: 684 }}
        mobile={{ width: 360, height: 973 }}
      />

      <H2>1. Is the activation complete, on the right domain?</H2>
      <p>
        Go to <strong>Commerce &gt; Extensions &gt; Extension Manager</strong> and find the row for the domain you are looking at. Oracle&apos;s <a href={`${ORACLE}/section_1548960962.html`} className={linkClass}>Extension Manager overview</a> lists four statuses:
      </p>
      <DataTable
        label="Extension Manager activation statuses"
        headers={["Status", "What it means for you"]}
        rows={statusTable}
      />
      <p>
        Check the domain name carefully. Each activation covers one domain, so it is easy to activate on the test domain and then look at the live one.
      </p>
      <p>
        If the status is Error, click <strong>view log</strong>. Oracle&apos;s <a href={`${ORACLE}/section_1549026540.html`} className={linkClass}>activation error page</a> explains how to expand the failed step. The failed theme or extension may not be the one you added, because everything in the activation is processed together.
      </p>

      <H2>2. Is the newest version active?</H2>
      <p>
        If you changed an extension and still see the old behavior, the old version may still be active. Oracle is clear that a new version is <a href={`${ORACLE}/subsect_1549054389.html`} className={linkClass}>not applied to your domain automatically</a>. Edit the activation, open the Extensions tab, check the <strong>Update</strong> box next to the extension, and click Activate.
      </p>
      <p>
        Developers should also check that the new files reached the account. Deployed extensions sit in the file cabinet under <code>SuiteScript/Deploy_Extensions</code>, in a folder with the vendor, name and version. If the manifest.json file there shows the old version or old content, deploy again before you activate.
      </p>

      <H2>3. Is it only the cache?</H2>
      <p>
        SuiteCommerce sites are cached on NetSuite&apos;s side, in the CDN, and again in each browser. Clear them separately:
      </p>
      <ol>
        <li>Go to <strong>Commerce &gt; Content Management &gt; Cache Invalidation Requests &gt; New</strong>.</li>
        <li>Select your domain and choose <strong>Clear cache for the whole domain(s)</strong>, then submit. Oracle&apos;s <a href={`${ORACLE}/section_1495124477.html`} className={linkClass}>cache invalidation page</a> covers the options.</li>
        <li>Wait for it to finish, then open the site in a private window.</li>
      </ol>
      <p>
        Oracle asks you to do this after the <a href={`${ORACLE}/subsect_1549039302.html`} className={linkClass}>first activation on a domain</a>. Remember that this does not clear your shoppers&apos; browsers. Oracle&apos;s <a href={`${ORACLE}/section_4411360163.html`} className={linkClass}>CDN caching page</a> says returning customers can keep seeing old content until it expires.
      </p>
      <p>
        Clearing a whole domain means pages load from scratch for a while, so on a busy store choose a quiet time.
      </p>

      <H2>4. Does the extension cover this part of the site?</H2>
      <p>
        A SuiteCommerce site is really three applications: shopping, my account and checkout. An extension loads its JavaScript only in the applications its manifest names. If it works on product pages but not in checkout, look here first.
      </p>
      <p>
        Open the extension&apos;s <a href={`${ORACLE}/section_1511302363.html`} className={linkClass}>manifest.json file</a> and find the JavaScript entry points. In this example, checkout is missing, so the extension does nothing there:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Example of a manifest.json file with no checkout entry point">
        <code>{`"javascript": {
  "entry_points": {
    "shopping": "Modules/MyModule/JavaScript/MyModule.js",
    "myaccount": "Modules/MyModule/JavaScript/MyModule.js"
  }
}`}</code>
      </pre>
      <p>
        The fix is to add the missing application, including its files and templates, then deploy and activate again. Be careful with edits by hand: Oracle warns that the normal deploy command overwrites them unless you add <code>--preserve-manifest</code>.
      </p>

      <H2>5. Is a JavaScript error stopping it?</H2>
      <p>
        Open the page, press F12 and look at the Console tab. A red error that names your extension is the best clue you can get. It can also come from another extension or from the theme.
      </p>
      <p>
        To see whether the code was loaded at all, NetSuite&apos;s <a href="https://developers.suitecommerce.com/troubleshooting-with-your-browsers-developer-tools.html" className={linkClass}>developer site</a> suggests typing this in the console:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Console command that lists loaded SuiteCommerce modules">
        <code>{`requirejs._defined`}</code>
      </pre>
      <p>
        It lists every loaded file. If your module is there, the extension arrived and the problem is in its code or its settings. If it is not there, go back to steps 1 to 4.
      </p>
      <p>
        To find a conflict, use a test domain. Activate only the theme, its companion extension if it has one, and your extension. Then add the others back one at a time.
      </p>

      <H2>The extension is loaded, but you still see nothing</H2>
      <p>
        Some extensions wait for you to do something else:
      </p>
      <ul>
        <li><strong>A setting is off.</strong> Many extensions add their own options to the SuiteCommerce configuration record. Look for an enable box or an empty required field.</li>
        <li><strong>It is a content block.</strong> Banners and similar blocks may need to be placed on a page in Site Management Tools before they show.</li>
        <li><strong>The theme has no place for it.</strong> An extension often adds itself to a named area in a template. If a custom theme removed that area, there is nowhere to show it. Try it with the standard theme on a test domain.</li>
        <li><strong>It only shows in some cases.</strong> For example, to logged-in customers, or for items with a certain field filled in.</li>
      </ul>

      <H2>What not to do</H2>
      <p>
        You may find advice to edit the extension and activation records in NetSuite by hand. Oracle&apos;s <a href={`${ORACLE}/section_1510954484.html`} className={linkClass}>Extension Manager guide</a> says not to, because it can break how the Extension Manager works. If an activation is stuck, contact NetSuite support first.
      </p>
      <p>
        Also avoid testing on the live domain. Oracle recommends a development domain for every activation and update.
      </p>

      <H2>When you need a developer</H2>
      <ul>
        <li>The activation log shows a code error you cannot place.</li>
        <li>Two extensions work alone but not together.</li>
        <li>The extension stopped working after a <Link href="/blogs/suitecommerce-advanced-upgrade" className={linkClass}>SuiteCommerce Advanced upgrade</Link>.</li>
        <li>The person who built the extension has left, and nobody has the source code.</li>
      </ul>

      <H2>Related reading</H2>
      <p>
        Looking for someone to take over your extensions? See <Link href="/blogs/hire-suitecommerce-developer" className={linkClass}>how to hire a SuiteCommerce developer</Link>. For custom extension work, see our <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce development service</Link>.
      </p>
      <p>
        New to extensions? Our guide to <Link href="/blogs/suitecommerce-extensions" className={linkClass}>SuiteCommerce extensions</Link> covers how they are built and deployed. If the deploy itself fails, see <Link href="/blogs/suitecommerce-gulp-deploy-errors" className={linkClass}>SuiteCommerce gulp deploy errors</Link>. If a product, not an extension, is missing from the store, see <Link href="/blogs/suitecommerce-item-not-showing" className={linkClass}>SuiteCommerce item not showing</Link>.
      </p>
    </ArticleLayout>
  );
}
