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

const post = getBlogPost("suitecommerce-site-slow");

export const metadata = getPostMetadata(post);

const DEV = "https://developers.suitecommerce.com";
const CAUSES = `${DEV}/common-causes-of-web-store-performance-problems.html`;
const PERFORMANCE = `${DEV}/performance.html`;

const symptoms = [
  ["Every page waits a long time before anything appears", "CDN caching, the SEO page generator, or SCA environment files", "Checks 1, 2 and 6"],
  ["The page appears but takes long to look ready", "Images, custom fonts, third-party tags", "Checks 3 and 4"],
  ["Search results, category pages and filters are slow", "Item Search API fields and facets, commerce categories", "Checks 5 and 7"],
  ["Adding to cart or moving through checkout is slow", "Scriptable Cart", "Check 8"],
  ["Placing the order takes a long time", "User event scripts on sales orders", "Check 9"],
];

const whoFixes = [
  ["CDN caching is off", "You or your admin can turn it on in NetSuite"],
  ["Large images", "Your team, by resizing and compressing them"],
  ["Too many tracking tags", "Your marketing team, by removing tags you no longer use"],
  ["Heavy field sets or unused facets", "Usually a developer, because templates may use those fields"],
  ["Deep or repeated categories", "Your merchandising team, with care for URLs"],
  ["Slow Scriptable Cart or user event scripts", "A developer, to find out why the script is slow and fix it"],
  ["Custom code in SCA environment SSP files", "A developer"],
];

const faqs = [
  {
    question: "Why is my SuiteCommerce site so slow?",
    answer:
      "The most common causes listed by Oracle's SuiteCommerce developer site are CDN caching that is off or not working, large images, third-party tags, item searches that request too many fields, deep category trees, and Scriptable Cart or user event scripts that run during cart and checkout. Find the slow moment first, then check the matching area.",
  },
  {
    question: "How do I check whether the SuiteCommerce CDN is working?",
    answer:
      "Look up your web store domain with dig on Mac or Linux, or nslookup on Windows. If the CDN is on, the domain resolves through NetSuite hosting to the CDN provider. If it resolves straight to a NetSuite IP address, the CDN is not being used. Make sure you check the exact domain your store uses, with or without www.",
  },
  {
    question: "Why is SuiteCommerce checkout slow?",
    answer:
      "Often because of scripts that run on the sales order. Scriptable Cart scripts can block adding items and moving through checkout, and user event scripts can slow down placing the order. Check which scripts run on the sales order, and whether they need to run on the web store at all.",
  },
  {
    question: "How do I see how long a SuiteCommerce item search takes?",
    answer:
      "Copy the item search request URL from the Network tab of your browser's developer tools, add ssdebug=T to the end, and open it. The perftiming section at the bottom shows how long the response took, including the database query time.",
  },
  {
    question: "Does lazy loading help SuiteCommerce performance?",
    answer:
      "It can help with images further down long pages, but it does not fix slow server responses, heavy item searches or slow checkout scripts. Find where the time goes first, then choose the fix.",
  },
];

export default function SuiteCommerceSlowPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Store still slow after these checks?"
      ctaText="We find where the time goes, in the browser, the item searches and the scripts, and fix the causes in your SuiteCommerce site and NetSuite account."
      ctaButton="Ask about a performance check"
      service={{
        href: "/services/suitecommerce-support",
        label: "SuiteCommerce support services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> First find the slow moment: before the page appears, while it loads, on search and category pages, or in cart and checkout. Then check the matching cause. The usual ones are CDN caching that is off, large images and too many tags, item searches that fetch too many fields, and scripts that run on the sales order. Several of these you can check yourself in a few minutes.
      </p>

      <H2>Start by finding the slow moment</H2>
      <p>
        &quot;The site is slow&quot; can mean very different problems. Note exactly when you wait, then use this table.
      </p>
      <DataTable
        label="SuiteCommerce slowness: symptom, likely area and which check to run"
        headers={["What you notice", "Where to look", "Checks below"]}
        rows={symptoms}
        cardsOnPhone
      />
      <Diagram
        name="suitecommerce-slow-where"
        alt="Where is your SuiteCommerce site slow? Find the slow moment first. Before anything appears, a long wait for the first byte: CDN caching off or cache misses, SEO page generator sub-requests, SCA environment SSP files. While the page loads, the page takes long to look ready: large images, custom fonts, third-party tags and scripts. Search and category pages, lists and filters are slow: too many fields in field sets, facets you do not use, deep or repeated categories. Cart and checkout, add to cart or place order hangs: Scriptable Cart scripts, user event scripts on sales orders, integrations that run on order."
        caption="Four places a SuiteCommerce site can be slow, and what usually causes each."
        desktop={{ width: 800, height: 548 }}
        mobile={{ width: 360, height: 1088 }}
      />
      <p>
        The checks below follow Oracle&apos;s <a href={CAUSES} className={linkClass}>common causes of web store performance problems</a> on its SuiteCommerce developer site. That page was last updated in 2020, so confirm menu names and settings in your account&apos;s current help.
      </p>

      <H2>1. Is CDN caching on and working?</H2>
      <p>
        Oracle&apos;s performance team says the most common problem it sees is that the CDN is not working at all. A frequent reason: caching was turned off during development and never turned back on at go-live.
      </p>
      <p>
        <strong>Check it yourself:</strong> run <code className="[overflow-wrap:anywhere]">nslookup -class=IN -querytype=A www.yourstore.com</code> on Windows, or <code className="[overflow-wrap:anywhere]">dig IN A www.yourstore.com</code> on Mac or Linux. If the CDN is on, the answer goes through NetSuite hosting to the CDN provider. If it points straight to a NetSuite IP address, it is off. Check the exact domain your store uses, because www and non-www are different domains.
      </p>
      <p>
        Pages are also slower for a while after you clear the cache or add many new items, until the CDN has copies again. That is normal and should pass.
      </p>

      <H2>2. Is the first byte slow?</H2>
      <p>
        Time to first byte (TTFB) is how long the browser waits before content starts to arrive. You can see it in the Network tab of your browser&apos;s developer tools. If it is high, the SEO page generator&apos;s debug mode can break the request into sub-requests. Look for sub-requests that take thousands of milliseconds, redirects (301, 302), not found errors (404), server errors (500, 502, 503), and service calls the page does not need.
      </p>

      <H2>3. Are images too large?</H2>
      <p>
        Oracle notes that images are often the biggest part of a page&apos;s weight. Compress them, use the size the page actually shows, and reduce the number of images per page. NetSuite&apos;s help has a full guide to managing and maintaining images for Commerce sites.
      </p>

      <H2>4. Are fonts and third-party tags slowing the page?</H2>
      <p>
        Custom fonts, blocking requests and tracking tags can make a page feel slow even when the server is fast. Oracle suggests loading tags through Google Tag Manager rather than one by one.
      </p>
      <p>
        <strong>Check it yourself:</strong> in Chrome, open the Network tab, right-click a request from a tag provider and choose Block request domain, then reload. If the page is much faster, you have found a cause. Remove tags nobody uses any more.
      </p>

      <H2>5. Do item searches ask for too much data?</H2>
      <p>
        Almost all product data on the site comes from the Item Search API. The more fields each request asks for, the slower it is, and on search and category pages that cost repeats for every item on the page.
      </p>
      <p>
        <strong>Check it yourself:</strong> copy an item search request URL from the Network tab, add <code className="[overflow-wrap:anywhere]">ssdebug=T</code> to the end, and open it. The perftiming section shows how long the response took, including the database query. Add another parameter with a random value to avoid a cached answer.
      </p>
      <p>
        The fixes are usually developer work: trim field sets to what the page shows, do not fetch facets you do not use, and do not reuse a large field set for a page that needs a few fields. For stock, use the built-in isinstock field rather than fetching all stock data and working it out in code.
      </p>

      <H2>6. On SCA: what is in the environment files?</H2>
      <p>
        This one applies only to SuiteCommerce Advanced. Two files run when the application starts: shopping.environment.ssp, which is cached, and shopping.user.environment.ssp, which is not. Code added to them slows down every page. Move data that is not user-specific out of the user file, and replace bootstrapped data with a service where you can.
      </p>

      <H2>7. Is the category tree too deep?</H2>
      <p>
        Commerce categories can be expensive to generate. Oracle&apos;s tips: use commerce categories, not the old Site Builder categories, do not go deeper than three levels, and try to put each product in one category. Changing categories can change URLs, so plan redirects before you restructure.
      </p>

      <H2>8. Is Scriptable Cart blocking the cart or checkout?</H2>
      <p>
        Scriptable Cart scripts run on both the web store and back-office sales orders, and they often make the shopper wait. A script that reacts to every line change slows down adding items, and a script that calls another system can slow the checkout.
      </p>
      <p>
        <strong>Check it yourself:</strong> go to Customization &gt; Scripting &gt; Scripted Records &gt; Sales Order to see every script that runs on sales orders. Ask, for each one, whether it needs to run on the web store at all. Oracle&apos;s note on testing this by changing a deployment&apos;s roles is a diagnosis step, not a fix.
      </p>

      <H2>9. Are user event scripts slowing down order placement?</H2>
      <p>
        If placing the order is slow, look at user event scripts on the sales order. The Execute in Commerce Context option on a deployment decides whether it runs for web store orders. NetSuite also has an Asynchronous afterSubmit Sales Order Processing feature, which runs afterSubmit user events in the background for web store orders, so the next page can load while they finish. Check that your scripts still work when they run in the background before you turn it on.
      </p>
      <p>
        Integrations often add their own scripts here. If you use ShipHawk or another shipping tool, see <Link href="/blogs/shiphawk-live-rates-suitecommerce-checkout" className={linkClass}>ShipHawk rates in SuiteCommerce checkout</Link>.
      </p>

      <H2>What you can fix yourself, and what needs a developer</H2>
      <DataTable
        label="Who usually fixes each SuiteCommerce performance problem"
        headers={["Problem", "Who usually fixes it"]}
        rows={whoFixes}
      />
      <p>
        Oracle&apos;s <a href={PERFORMANCE} className={linkClass}>SuiteCommerce performance section</a> also links a performance checklist and standards from NetSuite&apos;s performance team. If your site was heavily customized, read <Link href="/blogs/suitecommerce-customization" className={linkClass}>how SuiteCommerce customization works</Link>, because code in the wrong place is a common cause of slow pages.
      </p>
      <p>
        If the cause is in custom code, a <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce developer</Link> can profile the theme and extensions and fix the slow parts. That is work we do for brands and agencies.
      </p>
    </ArticleLayout>
  );
}
