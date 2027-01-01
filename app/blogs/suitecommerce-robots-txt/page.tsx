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

const post = getBlogPost("suitecommerce-robots-txt");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ROBOTS = `${ORACLE}/chapter_4286780920.html`;
const FACETS = `${ORACLE}/section_4290198220.html`;
const REDIRECTS = `${ORACLE}/section_N2637891.html`;
const REDIRECT_SETUP = `${ORACLE}/section_N2638072.html`;
const REDIRECT_IMPORT = `${ORACLE}/section_N2638492.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const scenarioTable = [
  ["Only categories, no facets", "No facet rules needed. List only the pages you do not want crawled"],
  ["Facets as URL parameters (Elbrus and later)", "Oracle says no facet rules are needed"],
  ["Facets as URL paths, every item reachable through categories", "Block all facet paths"],
  ["Facets as URL paths, some items reachable only through a facet", "Allow the facet title pages, block facet values and combinations"],
];

const allowAll = `User-agent: *
Disallow:`;

const blockFacets = `User-agent: *
Disallow: */color/*
Disallow: */size/*`;

const blockDeep = `User-agent: *
Disallow: /*/*/*/*`;

const withSitemap = `User-agent: *
Disallow: */color/*
Disallow: */size/*

sitemap: https://www.yourstore.com/sitemap_www.yourstore.com_Index.xml`;

const redirectTable = [
  ["Retire or rename a page on the same domain", "Relative URLs in both fields, such as /old-page to /new-page"],
  ["Move to a new domain", "Pick the old domain, a relative From URL, and an absolute To URL on the new domain"],
  ["Redirect a URL that has parameters", "Add a wildcard, such as /womens/blouses*. The parameters are passed on"],
  ["Many redirects at once", "Import a CSV at Commerce > Hosting > Redirects > Import (up to 100,000 at a time)"],
];

const faqs = [
  {
    question: "Where is the robots.txt file in SuiteCommerce?",
    answer:
      "In the root folder of the site, which is the Live Hosting Files folder under Web Site Hosting Files in the file cabinet. You can create it in any text editor and upload it there.",
  },
  {
    question: "Should I block facet pages in robots.txt?",
    answer:
      "Only if your facets are URL paths and the facet does not change what the page shows. If your store uses facets as URL parameters, which SuiteCommerce Advanced supports from Elbrus, Oracle says you do not need facet rules.",
  },
  {
    question: "Are NetSuite redirects 301 or 302?",
    answer:
      "Oracle says search engines treat URL redirects made in NetSuite as 301 moved permanently redirects. They take effect as soon as you save them.",
  },
  {
    question: "Why does my redirect not work?",
    answer:
      "Check the domain first. If one custom domain is your Primary Web Site URL, create the redirect on that domain. Also note that a wildcard cannot be used to redirect one descriptive URL to another.",
  },
  {
    question: "Does robots.txt remove a page from Google?",
    answer:
      "No. It stops crawling, not indexing. Google can still index a blocked URL if other pages link to it, just without reading its content. To remove a page, let Google crawl it and use a noindex tag, or redirect it.",
  },
];

export default function RobotsTxtPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Moving a store or cleaning up URLs?"
      ctaText="Send us your store URL and what is changing. We plan the robots.txt rules and redirects so the pages you rank with keep their place."
      ctaButton="Tell us what is changing"
      service={{
        href: "/services/suitecommerce-support",
        label: "SuiteCommerce support",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> In SuiteCommerce, <code>robots.txt</code> lives in the Live Hosting Files folder in the file cabinet. Its main job on a store is to stop search engines from crawling facet pages that show the same products as a category. Redirects are set up at Commerce &gt; Hosting &gt; Redirects, and Oracle says search engines treat them as 301 redirects.
      </p>

      <Diagram
        name="suitecommerce-robots-txt-facets"
        alt="SuiteCommerce robots.txt: what to do with facets. Only categories, no facets: no facet rules, list only pages you do not want crawled. Facets as URL parameters: Oracle says no facet rules are needed. Facets as URL paths, all items in categories: block all facet paths, such as */color/*. Some items only on a facet page: allow facet title pages, block values and combinations. Moving or renaming pages: add redirects at Commerce, Hosting, Redirects, treated as 301."
        caption="Pick the row that matches your store. Based on Oracle's robots.txt, facets and redirects pages."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1120 }}
      />

      <H2>Where robots.txt lives in SuiteCommerce</H2>
      <p>
        Oracle&apos;s <a href={ROBOTS} className={linkClass}>SEO and Robots.txt page</a> says the file must be in the root folder of the website. It is a plain text file, so write it in any editor, then upload it:
      </p>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Go to <strong>Documents &gt; Files &gt; File Cabinet</strong>.</li>
        <li>Open <strong>Web Site Hosting Files &gt; Live Hosting Files</strong>.</li>
        <li>Click <strong>Add File</strong> and choose your robots.txt.</li>
      </ol>
      <p>
        Oracle stresses having the file ready before the site goes live, above all if the store uses faceted navigation. The simplest version allows everything:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="robots.txt that allows all crawlers">
        <code>{allowAll}</code>
      </pre>

      <H2>Why facets need care</H2>
      <p>
        When facets are URL paths, every facet value and every combination creates a new URL. Many of those pages show almost the same products. Oracle says search engines can read this as duplicate content, which can hurt rankings.
      </p>
      <p>
        SuiteCommerce Advanced already helps a little: facets always appear in the URL in the same order, however the shopper picked them. Color then size and size then color give one URL, not two. The rest is up to your robots.txt. Oracle&apos;s rule from its <a href={FACETS} className={linkClass}>categories and facets page</a>: if a facet changes what the page shows, let it be crawled; if it does not, block it.
      </p>
      <DataTable
        label="robots.txt approach for each SuiteCommerce category and facet setup"
        headers={["Your store", "What to do"]}
        rows={scenarioTable}
      />

      <H2>Example: every item is reachable through categories</H2>
      <p>
        Oracle&apos;s example store has the categories Men and Women and the facets color and size. If every item can be found by browsing categories, block the facets wherever they appear in the URL:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="robots.txt that blocks the color and size facets">
        <code>{blockFacets}</code>
      </pre>

      <H2>Example: some items appear only on a facet page</H2>
      <p>
        Here the facet title pages, such as <code>/category/men/color/</code>, must stay crawlable because they list all items. Pages with a facet value or several facets should be blocked. Oracle&apos;s rule for that store:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="robots.txt that blocks URLs deeper than the facet title">
        <code>{blockDeep}</code>
      </pre>
      <p>
        The first three parts (category, men or women, facet title) stay open; anything deeper is blocked. Your own URL structure may have a different depth, so count the parts in your URLs before you copy this.
      </p>

      <H2>Add the sitemap line</H2>
      <p>
        If you use the built-in Sitemap Generator, Oracle asks you to add the index file to robots.txt yourself:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="robots.txt with facet rules and a sitemap line">
        <code>{withSitemap}</code>
      </pre>
      <p>
        Our <Link href="/blogs/suitecommerce-sitemap-generator" className={linkClass}>SuiteCommerce Sitemap Generator guide</Link> explains where to find the file name and why some pages are missing from it.
      </p>

      <H2>Test before you upload</H2>
      <p>
        Oracle&apos;s page points to Google&apos;s old Robots Testing Tool. Google has since retired it; the <strong>robots.txt report</strong> in Google Search Console now shows the file Google fetched and any errors in it. For a single page, the URL Inspection tool tells you whether robots.txt blocks it.
      </p>
      <p>
        Remember that robots.txt stops crawling, not indexing. A blocked URL can still show in Google, without its content, if other pages link to it. If you want a page gone from search, let it be crawled and add <code>noindex</code>, or redirect it.
      </p>

      <H2>Redirects in SuiteCommerce</H2>
      <p>
        Oracle&apos;s <a href={REDIRECTS} className={linkClass}>SEO and Redirects page</a> says search engines treat NetSuite URL redirects as 301 (moved permanently). That keeps the ranking a page has earned when its URL changes. To add one, follow Oracle&apos;s <a href={REDIRECT_SETUP} className={linkClass}>steps</a>:
      </p>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Go to <strong>Commerce &gt; Hosting &gt; Redirects &gt; New</strong>.</li>
        <li>Pick the domain.</li>
        <li>In <strong>Redirect From URL</strong>, enter a relative URL without the domain.</li>
        <li>In <strong>Redirect To URL</strong>, enter the new page, and save. The redirect works straight away.</li>
      </ol>
      <DataTable
        label="Which kind of SuiteCommerce redirect to use"
        headers={["Situation", "How to set it up"]}
        rows={redirectTable}
      />
      <p>
        Two things trip people up. First, if one of your custom domains is the Primary Web Site URL, create the redirect on that domain. Second, a wildcard cannot redirect one descriptive URL to another. For bulk work, the <a href={REDIRECT_IMPORT} className={linkClass}>import assistant</a> needs the Web Site and Host HTML Files features and the Set Up Web Site permission. If a row matches an existing domain and From URL, the import updates it instead of adding a new one.
      </p>

      <p>
        If your store needs redirect or SEO changes built, see our <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce developer</Link> page.
      </p>

      <H2>One robots.txt per domain</H2>
      <p>
        If two domains share the same file cabinet root, they would also share one robots.txt, and so one sitemap line. Oracle&apos;s fix is a redirect per domain, for example <code className="[overflow-wrap:anywhere]">www.store1.com/robots.txt</code> to <code>/robots-store1.txt</code>, and the same for the second domain.
      </p>
      <p>
        If pages are crawlable but Google still sees them half empty, the cause is usually rendering, not robots.txt. See our guide to the <Link href="/blogs/suitecommerce-seo-page-generator" className={linkClass}>SuiteCommerce SEO page generator</Link>.
      </p>
    </ArticleLayout>
  );
}
