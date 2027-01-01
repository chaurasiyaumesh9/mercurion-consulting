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

const post = getBlogPost("suitecommerce-pages-not-indexed");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const o = (id: string) => `${ORACLE}/${id}.html`;

const bugRows: [string, string, string, string][] = [
  ["Pages keep a noindex,nofollow tag when prerendering fails", "SCA before 2019.2", "Fixed in 2019.2. Otherwise override shopping.ssp", "section_160625450084"],
  ["Google renders pages without content (mobile-first indexing)", "SCA, release not named", "Override shopping.ssp so the prerendered result is kept", "section_1551124044"],
  ["Category canonical URLs are relative, so they are not indexed", "Vinson", "Extend Facets.Browse.View.js to output absolute URLs", "section_1492811513"],
  ["Facet URLs repeat, such as /Girls/Mens/Girls/Mens", "Elbrus", "Extend getUrl() in Facets.Translator.js", "section_1535733858"],
  ["Category lists return Page Not Found in table or list view", "2018.2", "Extend the FacetsTranslator function", "section_1556053135"],
  ["Product pages with URL fragments give ERR_TOO_MANY_REDIRECTS", "Elbrus, Kilimanjaro", "Override ProductDetails.Router.js", "section_1557763637"],
  ["SMT landing pages return 404", "Mont Blanc", "Fixed in 2018.2. Otherwise override Application.js", "article_161617915532"],
];

const reportRows = [
  ["Excluded by noindex tag", "Check the page source for a robots meta tag; on old SCA, see the first patch below"],
  ["Blocked by robots.txt", "A rule in robots.txt matches the URL; check facet rules"],
  ["Not found (404)", "Old URL with no alias or redirect, or a routing bug"],
  ["Redirect error", "Redirect loop; on Elbrus or Kilimanjaro check URL fragments"],
  ["Duplicate, Google chose a different canonical", "Facet or parameter versions of the same page; check canonical tags"],
  ["Crawled or Discovered, currently not indexed", "Google has the URL but has not indexed it yet; check what it renders and the page quality"],
];

const faqs = [
  {
    question: "Why are my SuiteCommerce pages not indexed by Google?",
    answer:
      "Start in Google Search Console: the Page indexing report gives the reason for each URL. On SuiteCommerce Advanced, also check your release against Oracle's known bugs, such as a noindex tag left on pages when prerendering fails (fixed in 2019.2).",
  },
  {
    question: "How do I see what Google sees on a SuiteCommerce page?",
    answer:
      "Use URL Inspection in Search Console and view the crawled page, and open the page with ?seodebug=T to read the SEO page generator's log. If the prerendered page is empty or partial, Google sees the same.",
  },
  {
    question: "Does SuiteCommerce add a noindex tag?",
    answer:
      "On SuiteCommerce Advanced before 2019.2, Oracle documents a bug where a noindex,nofollow meta tag stayed in shopping.ssp when prerendering failed, so those pages were not indexed. Later releases fix it.",
  },
  {
    question: "Why does Google pick a different canonical URL?",
    answer:
      "Usually because the same products show on several URLs, such as facet combinations. On Vinson, category canonical tags were also relative paths, which Oracle says search engines do not index.",
  },
  {
    question: "How long does indexing take after a fix?",
    answer:
      "There is no fixed time. Request indexing for a few key URLs in Search Console, resubmit the sitemap, and watch the Page indexing report over the next weeks.",
  },
];

export default function PagesNotIndexedPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Store pages missing from Google?"
      ctaText="Send us your store URL and a few pages that should rank. We check what Google sees, your release and your SEO setup, and fix the cause."
      ctaButton="Ask us to check"
      service={{
        href: "/services/suitecommerce-support",
        label: "SuiteCommerce support",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> Open the Page indexing report in Google Search Console first; it tells you why each URL is left out. On SuiteCommerce, the usual causes are pages Google renders empty, robots.txt or noindex rules, duplicate facet URLs and old URLs that now return 404. On older SuiteCommerce Advanced releases, Oracle also documents seven bugs that stop pages being indexed.
      </p>

      <Diagram
        name="suitecommerce-not-indexed-checks"
        alt="SuiteCommerce pages not indexed: where to look. Search Console says noindex: check the page source; old SCA keeps the tag when prerendering fails. Google sees an empty page: read the seodebug log and fix the SEO page generator. The page is not in the sitemap: check the item and category conditions in the Sitemap Generator. Duplicate or wrong canonical: review facet URLs and canonical tags. 404 or redirect error: add a URL alias or redirect, or apply Oracle's routing patch."
        caption="Let Search Console tell you the reason first. Based on Oracle's SCA patch pages and Google Search Console reports."
        desktop={{ width: 800, height: 667 }}
        mobile={{ width: 360, height: 1154 }}
      />

      <H2>Step 1: read the reason in Search Console</H2>
      <p>
        Google Search Console&apos;s <strong>Page indexing</strong> report groups every known URL by why it is or is not indexed. Pick a reason, open a few example URLs, and run <strong>URL Inspection</strong> on them. This is quicker than guessing.
      </p>
      <DataTable
        label="Common Search Console indexing reasons and what they usually mean on SuiteCommerce"
        headers={["Reason in Search Console", "What to check on SuiteCommerce"]}
        rows={reportRows}
      />

      <H2>Step 2: check what Google actually renders</H2>
      <p>
        SuiteCommerce is a single-page app. Search engines get a prerendered version built by the SEO page generator, and if that stops early, Google sees a thin or empty page. Open a product page with <code>?seodebug=T</code> in a private window and read the log. Our <Link href="/blogs/suitecommerce-seo-page-generator" className={linkClass}>SEO page generator guide</Link> explains what to look for.
      </p>
      <p>
        In URL Inspection, compare the crawled HTML with what a shopper sees. Missing prices, descriptions or product links point to rendering, not to the sitemap.
      </p>

      <H2>Step 3: check your release for known bugs</H2>
      <p>
        Oracle&apos;s SCA patch instructions include seven issues that keep pages out of the index or send crawlers to errors:
      </p>
      <DataTable
        label="Known SuiteCommerce Advanced bugs that affect indexing, and Oracle's fixes"
        headers={["What happens", "Releases", "Fix"]}
        rows={bugRows.map(([a, b, c]) => [a, b, c])}
        cardsOnPhone
      />
      <p className="text-[15px]">
        Oracle patch pages:{" "}
        {bugRows.map(([what, , , id], i) => (
          <span key={id}>
            <a href={o(id)} className={linkClass}>{what}</a>
            {i < bugRows.length - 1 ? "; " : "."}
          </span>
        ))}
      </p>
      <p>
        The first one is worth checking on any SCA store older than 2019.2. When prerendering failed, the <code>noindex,nofollow</code> meta tag that should have been removed stayed in the page. One slow page could quietly drop out of Google. View the source of a few product pages and search for <code>noindex</code>.
      </p>

      <H2>Step 4: check the SEO setup</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Sitemap.</strong> Items and categories only go in if they meet Oracle&apos;s conditions. See our <Link href="/blogs/suitecommerce-sitemap-generator" className={linkClass}>Sitemap Generator guide</Link>.</li>
        <li><strong>robots.txt.</strong> A broad facet rule can block more than intended. See <Link href="/blogs/suitecommerce-robots-txt" className={linkClass}>SuiteCommerce robots.txt and facets</Link>.</li>
        <li><strong>Changed URLs.</strong> A renamed URL Component without an alias returns 404. See <Link href="/blogs/suitecommerce-item-urls" className={linkClass}>SuiteCommerce item URLs and aliases</Link>.</li>
        <li><strong>One domain.</strong> If www and non-www both work without a primary domain set, Google sees two sites.</li>
      </ul>

      <p>
        If the fix needs code changes on the store, a <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce developer</Link> can make them in an extension or theme.
      </p>

      <H2>After the fix</H2>
      <p>
        Regenerate the sitemap, resubmit it in Search Console, and request indexing for a handful of important URLs. Then give it time and watch the Page indexing report. If pages are indexed but get no clicks, look at titles and descriptions next, and at whether the product data Google reads is complete; see our <Link href="/blogs/suitecommerce-structured-data" className={linkClass}>structured data guide</Link>.
      </p>
    </ArticleLayout>
  );
}
