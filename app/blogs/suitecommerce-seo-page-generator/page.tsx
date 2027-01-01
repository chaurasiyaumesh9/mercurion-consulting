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

const post = getBlogPost("suitecommerce-seo-page-generator");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const PAGE_GENERATOR = `${ORACLE}/section_4053806622.html`;
const BEST_PRACTICES = `${ORACLE}/section_4768841930.html`;
const DEBUG_LOG = `${ORACLE}/section_1548174148.html`;
const SEO_TOOLS = `${ORACLE}/chapter_4053877422.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const skipTable = [
  ["CDN caching is on and a fresh copy exists", "The cached prerendered page is sent instead"],
  ["The visitor is clearly a human", "User agent detection skips prerendering"],
  ["The visitor is logged in or recognised", "Prerendering is skipped"],
  ["You are on a local developer server", "Prerendering does not run locally"],
];

const limitsTable = [
  ["Supported JavaScript", "ECMAScript 2024 (ES15)"],
  ["Usual timeout", "About 10 seconds"],
  ["Memory", "Stay under 500 MB"],
  ["If it cannot finish", "Returns what it has, with status 206 (Partial Content)"],
];

const debugUrl = `view-source:www.yourstore.com/your-product?seodebug=T

// with other parameters, use &
view-source:www.yourstore.com/your-product?color=red&seodebug=T

// avoid a cached result: change preview each time
view-source:www.yourstore.com/your-product?seodebug=T&preview=1234`;

const excludeCode = `// In an extension's mountToApp(container)
var Environment = container.getComponent('Environment');
if (!Environment.isPageGenerator()) {
  // load the chat widget, ads or payment script here
}

// Without the extensibility API
if (!SC.isPageGenerator()) {
  // code that should not run during prerendering
}`;

const faqs = [
  {
    question: "What is the SuiteCommerce SEO page generator?",
    answer:
      "SuiteCommerce sites are single-page applications built with JavaScript. The SEO page generator is a server-side virtual browser that runs that JavaScript and sends finished HTML to search engine crawlers, so they do not have to run JavaScript themselves.",
  },
  {
    question: "How do I see what Google gets from my SuiteCommerce site?",
    answer:
      "Open the page with view-source, add seodebug=T to the URL, and scroll to the bottom. The debug log shows the HTML the page generator produced, timings, subrequests, and any console errors.",
  },
  {
    question: "Why does the debug log say the SEO page generator was not executed?",
    answer:
      "Usually because you are logged in or recognised in that browser. In Oracle's example, the log names the reason as the bypass for recognised or logged-in users. Use a private window or another browser.",
  },
  {
    question: "What is SEO page generator Version 2?",
    answer:
      "Oracle says V2 rolls out automatically starting in the first quarter of 2026. You can preview it with seodebug=V2. V2 runs all JavaScript during rendering, so runtime errors and scripts that never finish loading can now affect what crawlers get.",
  },
  {
    question: "What does a 206 status mean for a SuiteCommerce page?",
    answer:
      "The page generator could not finish within its limits, so it returned the content it had, marked 206 Partial Content. Search engines may then see an incomplete page. Look for slow or endless scripts and exclude them from prerendering.",
  },
];

export default function SeoPageGeneratorPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Google seeing half your store?"
      ctaText="Send us a few product and category URLs. We read the debug log, fix the scripts that break prerendering, and check the result."
      ctaButton="Ask us to check"
      service={{
        href: "/services/suitecommerce-support",
        label: "SuiteCommerce support",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> search engines see your SuiteCommerce pages through the SEO page generator, which runs your site&apos;s JavaScript on the server and sends them the finished HTML. If a script errors, never stops loading, or uses JavaScript newer than ECMAScript 2024, crawlers can get a partial page. Check any page by adding <code>seodebug=T</code> to the URL in view-source, then fix or exclude the scripts the log points to.
      </p>

      <H2>How the SEO page generator works</H2>
      <p>
        A SuiteCommerce store is a single-page application: the browser loads one page and builds the store with JavaScript. Some crawlers do not run JavaScript, so Oracle&apos;s <a href={PAGE_GENERATOR} className={linkClass}>SEO page generator</a> does it for them. It is a virtual browser on the server that runs your site&apos;s JavaScript and returns finished HTML.
      </p>
      <p>
        That means every extension and custom script also runs for search engines. If it breaks there, your SEO breaks with it, even if the site looks fine to shoppers.
      </p>
      <p>
        The generator does not run every time. Oracle lists these cases:
      </p>
      <DataTable
        label="When the SuiteCommerce SEO page generator does not run"
        headers={["When", "What happens"]}
        rows={skipTable}
        fitOnPhone
      />

      <H2>Check what crawlers get: the debug log</H2>
      <p>
        Oracle&apos;s <a href={DEBUG_LOG} className={linkClass}>debug log</a> shows the HTML the generator produced, how long it took, every subrequest, and console messages and errors. To see it, open the page with view-source and add <code>seodebug=T</code>, then scroll to the end of the source.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="URLs for the SEO page generator debug log">
        <code>{debugUrl}</code>
      </pre>
      <p>
        Results are cached, so a change may not show on the next request. Oracle suggests adding a <code>preview</code> parameter and changing its number each time. Also use a private window: if you are logged in or recognised, the log says the generator was not executed.
      </p>

      <H2>What to fix</H2>
      <Diagram
        name="suitecommerce-seo-page-generator-fixes"
        alt="SEO page generator: read the debug log. If the debug log says the generator was not executed, you are logged in or recognised; use an incognito window. If the log shows your old content, add a changing preview value, such as preview=1235. If the log shows JavaScript errors, fix them; code newer than ECMAScript 2024 is not supported. If the page stops early or returns 206, exclude chat widgets, polling and payment scripts with isPageGenerator(). If data loads with POST or sync requests, use asynchronous GET requests for public content."
        caption="Read the log first, then fix what it shows. Based on Oracle's SEO page generator documentation."
        desktop={{ width: 800, height: 689 }}
        mobile={{ width: 360, height: 1187 }}
      />

      <H2>The limits that cause partial pages</H2>
      <p>
        From Oracle&apos;s <a href={BEST_PRACTICES} className={linkClass}>best practices</a> page:
      </p>
      <DataTable
        label="SEO page generator limits"
        headers={["Limit", "Value"]}
        rows={limitsTable}
        fitOnPhone
      />
      <p>
        Oracle says that when the generator stops because of a limit, it usually points to a JavaScript problem: recursion, forgotten timers, callbacks that never resolve, or too much DOM querying.
      </p>

      <H2>Exclude scripts crawlers do not need</H2>
      <p>
        Chat widgets, ads, marketing and analytics tags, UI-only jQuery effects, the Geolocation API and payment processor scripts add nothing for search engines. Some keep running in the background, so the page never reaches an idle state and the generator times out. Oracle recommends wrapping them so they do not run during prerendering:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Exclude code from the SEO page generator">
        <code>{excludeCode}</code>
      </pre>
      <p>
        Oracle&apos;s other rules: let the page finish loading, use asynchronous requests, fetch public data with GET rather than POST, and fix every JavaScript error.
      </p>

      <H2>Version 2 of the page generator</H2>
      <p>
        Oracle says SEO page generator Version 2 rolls out automatically starting in the first quarter of 2026. You can preview it on any page with <code>seodebug=V2</code> instead of <code>seodebug=T</code>.
      </p>
      <p>
        Under Version 1, some sites hit syntax errors when extensions used modern JavaScript. Version 2 runs all JavaScript during rendering, which fixes that, but it also means runtime errors and scripts that never finish can now stop a page from rendering fully. If your store has extensions from several developers, check your main templates (home, category, product) with the V2 log.
      </p>

      <p>
        If your store needs SEO changes built into the theme or extensions, see our <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce developer</Link> page.
      </p>

      <H2>Other SEO tools in SuiteCommerce</H2>
      <p>
        The page generator is one of several <a href={SEO_TOOLS} className={linkClass}>SEO tools</a> Oracle lists for Commerce sites: image alt text, page titles and meta descriptions through Content Delivery, <Link href="/blogs/suitecommerce-item-urls" className={linkClass}>descriptive item URLs</Link>, a <Link href="/blogs/suitecommerce-sitemap-generator" className={linkClass}>sitemap generator</Link>, <Link href="/blogs/suitecommerce-structured-data" className={linkClass}>JSON-LD structured data</Link> (2020.1 and later), <Link href="/blogs/suitecommerce-robots-txt" className={linkClass}>robots.txt</Link> and Google Analytics 4. If the store is also slow for shoppers, see <Link href="/blogs/suitecommerce-site-slow" className={linkClass}>why a SuiteCommerce site is slow</Link>.
      </p>
    </ArticleLayout>
  );
}
