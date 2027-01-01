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

const post = getBlogPost("suitecommerce-sitemap-generator");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const SITEMAP_GENERATOR = `${ORACLE}/section_3746951084.html`;
const ROBOTS = `${ORACLE}/chapter_4286780920.html`;
const REDIRECTS = `${ORACLE}/section_N2637891.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const includedTable = [
  ["Homepage", "Always included"],
  ["Items", "Display in Web Store is on, Exclude from Sitemap is off, and the item is active"],
  ["Commerce Categories", "Commerce Categories feature on, category in a Commerce Catalog, a URL Fragment set, Display in Web Site on, and active"],
  ["Commerce Subcategories", "Same as categories, plus listed on the Subcategories tab of the parent"],
  ["SMT landing pages", "Only if Add SMT Landing Pages is checked in the settings"],
  ["Site Builder categories, blog posts, other pages", "Not by default. Add them as user-defined URLs (up to 10,000)"],
];

const missingTable = [
  ["An item is missing", "It is not shown in the web store, it is inactive, or Exclude from Sitemap is checked"],
  ["A matrix child item is missing", "Expected. Only the matrix parent URL is included"],
  ["A category is missing", "It has no URL Fragment, is not in a Commerce Catalog, or Display in Web Site is off"],
  ["A new landing page is missing", "Pages that go live on a date are added at the next generation, not when they publish"],
  ["An item with an odd name is missing", "URLs that are not formatted correctly are skipped without an error"],
  ["Out-of-stock items still appear", "Expected. Item URLs are not removed when stock runs out"],
];

const robotsLine = `sitemap: https://www.yourstore.com/sitemap_www.yourstore.com_Index.xml`;

const faqs = [
  {
    question: "Where does SuiteCommerce save the sitemap?",
    answer:
      "In the file cabinet, in the folder set as HTML Hosting Root in your domain settings. In most accounts that is Live Hosting Files. From the Sitemap Generator page, the Sitemap Files link opens that folder.",
  },
  {
    question: "Does the Sitemap Generator update the sitemap on its own?",
    answer:
      "Only if you turn on scheduling. On the Scheduling subtab of the settings you can run it daily, weekly or monthly. Otherwise you click Generate Sitemap yourself.",
  },
  {
    question: "Do I need to add the sitemap to robots.txt?",
    answer:
      "Yes, the first time. Oracle says this step is not automated because robots.txt files are often customized. Add a sitemap line with the full URL of the index file.",
  },
  {
    question: "Why are my matrix child items not in the sitemap?",
    answer:
      "Oracle includes only the matrix parent item URL. This is how the generator works, not an error.",
  },
  {
    question: "Can I edit the sitemap XML by hand?",
    answer:
      "Oracle advises against it. The next generation overwrites the files. Add missing URLs in the generator settings and regenerate instead.",
  },
];

export default function SitemapGeneratorPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Pages missing from Google?"
      ctaText="Send us your store URL. We check the sitemap, robots.txt and what Google sees, and tell you what to fix first."
      ctaButton="Ask us to check"
      service={{
        href: "/services/suitecommerce-support",
        label: "SuiteCommerce support",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> SuiteCommerce has a built-in Sitemap Generator at Commerce &gt; Marketing &gt; SEO &gt; Sitemap Generator. It adds your homepage, items and Commerce Categories that meet a few conditions. If a page is missing, the item or category usually fails one of those conditions. Anything else, such as blog posts or Site Builder categories, you add yourself as user-defined URLs.
      </p>

      <Diagram
        name="suitecommerce-sitemap-missing-urls"
        alt="Missing from the SuiteCommerce sitemap? An item is missing: check Display in Web Store, Inactive and Exclude from Sitemap on the item. A category is missing: add a URL Fragment, put it in a Commerce Catalog, turn on Display in Web Site. A blog or Site Builder page is missing: add it as a user-defined URL in the generator settings. A new landing page is missing: regenerate the sitemap, or turn on weekly scheduling. Google cannot find the sitemap: add the index file to robots.txt, then submit it in Search Console."
        caption="Most missing URLs fail one of Oracle's conditions. Based on Oracle's Sitemap Generator page."
        desktop={{ width: 800, height: 689 }}
        mobile={{ width: 360, height: 1180 }}
      />

      <H2>What the Sitemap Generator includes</H2>
      <p>
        Oracle&apos;s <a href={SITEMAP_GENERATOR} className={linkClass}>Sitemap Generator page</a> lists the conditions. A URL that does not meet them is left out without a warning.
      </p>
      <DataTable
        label="What the SuiteCommerce Sitemap Generator includes, and the conditions for each"
        headers={["Page type", "When it is included"]}
        rows={includedTable}
      />
      <p>
        One warning from Oracle first: sites with Catalog Segmentation, Gift Wrap or Add-on Items customizations should not use the Sitemap Generator, because these can affect its output. The older crawler-based tool is now called Sitemap Crawler. Oracle recommends the new Sitemap Generator for Commerce web stores.
      </p>

      <H2>Why a page is missing from the sitemap</H2>
      <DataTable
        label="Common reasons a URL is missing from the SuiteCommerce sitemap"
        headers={["What you see", "Likely reason"]}
        rows={missingTable}
      />
      <p>
        For items, Oracle&apos;s advice is to use standard names without special symbols in the Web Store Display Name and URL Component fields. Fill in a short, descriptive URL Component: if it is blank, the internal item ID is used in the URL.
      </p>

      <H2>How to generate the sitemap</H2>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Go to <strong>Commerce &gt; Marketing &gt; SEO &gt; Sitemap Generator</strong>.</li>
        <li>Select one or more domains.</li>
        <li>Click <strong>Generate Sitemap</strong> and watch the Status column.</li>
      </ol>
      <p>
        <strong>Generated</strong> means it worked, and the URL Count column shows how many URLs went in. <strong>Generated with errors</strong> or <strong>Failed</strong> are links to an error report. If a run fails, the old sitemap files stay in place and an error file with a .txt extension is written next to them.
      </p>
      <p>
        The files go to the file cabinet folder set as HTML Hosting Root, usually Live Hosting Files. The index file is named <code className="[overflow-wrap:anywhere]">sitemap_DomainName_Index.xml</code>, with one sitemap file for each 50,000 URLs.
      </p>

      <H2>Add blog posts and other pages</H2>
      <p>
        Open the domain&apos;s settings (Edit in the Settings column), choose <strong>Include these Pages in the Sitemap Generation</strong>, and add the URL paths. You can add up to 10,000. For SMT landing pages, check <strong>Add SMT Landing Pages</strong> instead.
      </p>
      <p>
        Landing pages with a go-live or expiry date are not added or removed at that moment. They change at the next generation, which is one reason to turn on scheduling.
      </p>

      <H2>Turn on scheduling</H2>
      <p>
        On the <strong>Scheduling</strong> subtab, check <strong>Enable Scheduling of Sitemap Generation</strong> and pick daily, weekly or monthly. Oracle suggests weekly if you often add items. Each time a sitemap is generated, Oracle says the generator notifies search engines such as Google and Bing.
      </p>
      <p>
        The <strong>Advanced</strong> subtab adds optional details per URL: last modified date, change frequency and priority. Priority itself is set on the item and category records; every URL starts at 0.5.
      </p>

      <H2>Add the sitemap to robots.txt</H2>
      <p>
        Do this once, after the first generation. Oracle notes that it is not automated. Find the index file name through the Sitemap Files link, edit <code>robots.txt</code> in the same folder, and add a line like this:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Example sitemap line for robots.txt">
        <code>{robotsLine}</code>
      </pre>
      <p>
        If several domains share one file cabinet root, each needs its own robots.txt. Oracle&apos;s example uses <a href={REDIRECTS} className={linkClass}>URL redirects</a> to send each domain&apos;s <code>/robots.txt</code> to its own file. More on that file in our guide to <Link href="/blogs/suitecommerce-robots-txt" className={linkClass}>SuiteCommerce robots.txt and facets</Link>, based on Oracle&apos;s <a href={ROBOTS} className={linkClass}>robots.txt page</a>.
      </p>
      <p>
        Then submit the index file in Google Search Console and Bing Webmaster Tools, so you can see how many URLs each engine has read.
      </p>

      <H2>If you use a third-party sitemap</H2>
      <p>
        Check every URL in it. Oracle warns that invalid URLs, such as ones that contain <code>undefined</code>, can end up in Google results. And do not edit the generated XML by hand: the next run overwrites it.
      </p>

      <p>
        If your store needs SEO changes built, see our <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce developer</Link> page.
      </p>

      <H2>A sitemap does not make Google index a page</H2>
      <p>
        A sitemap only tells search engines that a URL exists. If a page is in the sitemap but still not indexed, check what Google sees when it renders it. On SuiteCommerce that is the job of the <Link href="/blogs/suitecommerce-seo-page-generator" className={linkClass}>SEO page generator</Link>. For the full checklist, see <Link href="/blogs/suitecommerce-pages-not-indexed" className={linkClass}>why SuiteCommerce pages are not indexed</Link>. Slow pages can also cut rendering short; see <Link href="/blogs/suitecommerce-site-slow" className={linkClass}>why a SuiteCommerce site is slow</Link>.
      </p>
    </ArticleLayout>
  );
}
