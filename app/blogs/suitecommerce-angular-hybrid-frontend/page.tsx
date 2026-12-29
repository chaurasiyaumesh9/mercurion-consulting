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

const post = getBlogPost("suitecommerce-angular-hybrid-frontend");

export const metadata = getPostMetadata(post);

const DEVTO =
  "https://dev.to/chaurasiyaumesh9/modernizing-suitecommerce-with-angular-a-hybrid-frontend-architecture-guide-2gf0";

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const archCode = `[ Angular / React / Vue app ]
              |
        [ SSP shell page ]
              |
      [ NetSuite commerce APIs ]
  /api/items        -> products, search, facets
  LiveOrder.Service -> cart and checkout`;

const apiCode = `# Product listing, search and facets (your own account and site values)
/api/items?c=<ACCOUNT_ID>&country=US&currency=USD&fieldset=search&include=facets

# Add to cart
/liveorder.service.ss?method=add&internalid=123&quantity=1`;

const routeCode = `/ng-shopping.ssp#/search?brand=nike`;

const stateCode = `// Angular signals for the product list
const products = signal<Product[]>([]);

function setProducts(data: Product[]) {
  products.set(data);
}`;

const tradeOffs = [
  ["SuiteCommerce is still required", "The site record, commerce categories, items and pricing still come from SuiteCommerce and NetSuite. This is a hybrid, not a full headless setup."],
  ["SEO with hash routes", "Pages behind #/ routes need server-side rendering or prerendering to rank well in search."],
  ["Two skill sets", "The team needs both SPA skills (Angular, React or Vue) and SuiteCommerce knowledge."],
  ["Native extensions", "Features built as SCA extensions do not carry over to the new frontend automatically."],
];

const faqs = [
  {
    question: "Can you use Angular with SuiteCommerce Advanced?",
    answer:
      "Yes, as a hybrid. An SSP page hosts an Angular app, and the app reads products and the cart from NetSuite's commerce APIs. SuiteCommerce stays in place as the backend for the site.",
  },
  {
    question: "Is this the same as headless commerce?",
    answer:
      "Not fully. The frontend is replaced, but the SuiteCommerce site record, categories, items and pricing are still used. It is a controlled step toward headless, not a full decoupling.",
  },
  {
    question: "Does it work with React or Vue?",
    answer:
      "Yes. The SSP shell and the NetSuite APIs do not depend on the framework, so React or Vue can replace Angular.",
  },
  {
    question: "Will the site be faster?",
    answer:
      "It can be, because the new frontend controls rendering. Measure Core Web Vitals before and after on your own store; results depend on the build, the catalog and the theme you replace.",
  },
  {
    question: "Is it good for SEO?",
    answer:
      "Only with extra work. With hash-based routes, product and search pages need server-side rendering or prerendering before search engines can index them well.",
  },
];

export default function SuiteCommerceAngularHybridPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Thinking about a new SuiteCommerce frontend?"
      ctaText="We work in both SuiteCommerce and Angular. Tell us what your store needs and we will tell you whether a hybrid frontend, a theme or an extension fits best."
      ctaButton="Discuss your store"
      service={{
        href: "/services/suitecommerce-development",
        label: "SuiteCommerce development services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> you can modernize a SuiteCommerce Advanced store without replatforming by running an Angular (or React or Vue) app inside an SSP page. The app reads products, search and the cart from NetSuite&apos;s own commerce APIs, so NetSuite stays the single source of truth. You gain full control of the frontend; in return you keep SuiteCommerce as the backend and must plan SEO, because hash routes need prerendering or server-side rendering.
      </p>

      <H2>Why modernize a SuiteCommerce frontend?</H2>
      <p>SuiteCommerce Advanced is built on a Backbone.js frontend. For stores with complex product listing and product detail pages, that can mean:</p>
      <ul>
        <li>Slower rendering on large listing and product pages</li>
        <li>Limited room for advanced UI and UX ideas</li>
        <li>No modern state management patterns</li>
        <li>Customization mostly through themes and extensions</li>
      </ul>
      <p>
        The goals of a hybrid frontend are better Core Web Vitals (LCP, CLS and INP), full control of the UI, a modern framework, and no change to the NetSuite data model.
      </p>

      <H2>How does the hybrid architecture work?</H2>
      <pre className={codeClass} tabIndex={0} aria-label="Hybrid SuiteCommerce architecture">
        <code>{archCode}</code>
      </pre>
      <ul>
        <li><strong>SSP shell:</strong> a SuiteCommerce <code>.ssp</code> page that bootstraps the app, keeps the NetSuite session and serves the static assets.</li>
        <li><strong>Frontend app:</strong> Angular in our build, using signals and standalone components. React or Vue work the same way.</li>
        <li><strong>Backend:</strong> stays fully NetSuite. No Shopify or BigCommerce in between, and no catalog, price or customer sync to maintain.</li>
      </ul>

      <H2>Which NetSuite APIs does it use?</H2>
      <p>Two native endpoints do most of the work: <code>/api/items</code> for product listing, search and facets, and <code>LiveOrder.Service.ss</code> for the cart and checkout.</p>
      <pre className={codeClass} tabIndex={0} aria-label="Example NetSuite commerce API calls">
        <code>{apiCode}</code>
      </pre>
      <p>Use your own account ID, site and currency values, and never hard-code an account ID from another environment.</p>

      <H2>Routing</H2>
      <p>To avoid clashing with SSP routing, the app uses hash-based routes, plus small URL translators so links stay compatible with SuiteCommerce URLs:</p>
      <pre className={codeClass} tabIndex={0} aria-label="Hash route example">
        <code>{routeCode}</code>
      </pre>

      <H2>State and components</H2>
      <pre className={codeClass} tabIndex={0} aria-label="Angular signals example">
        <code>{stateCode}</code>
      </pre>
      <p>
        Signals give fine-grained updates with less RxJS code. The listing page is split into standalone components: the grid, the facet sidebar, sorting and pagination. State lives in the URL, so filters survive a refresh and can be shared.
      </p>

      <H2>Is a hybrid frontend right for your store?</H2>
      <Diagram
        name="suitecommerce-angular-hybrid-frontend-fit"
        alt="Hybrid SuiteCommerce frontend: is it a fit? If you need full control of the shopping UI, start with a hybrid Angular, React or Vue frontend. If you want to stay on NetSuite with no replatform, keep SCA and NetSuite APIs as the backend. If your changes fit themes and extensions, stay with native SCA customization. If search pages must rank in Google, plan SSR or prerendering first. If there are no frontend engineers on the team, it is not ideal: it needs SPA and SCA skills."
        caption="Is a hybrid frontend a fit? Based on our hybrid SuiteCommerce architecture."
        desktop={{ width: 800, height: 577 }}
        mobile={{ width: 360, height: 1098 }}
      />

      <H2>Trade-offs to plan for</H2>
      <DataTable
        label="Trade-offs of a hybrid SuiteCommerce frontend"
        headers={["Trade-off", "What it means"]}
        rows={tradeOffs}
      />

      <H2>What about performance?</H2>
      <p>
        The new frontend removes the Backbone rendering layer from the pages it replaces and lets you optimize rendering per component. That is why it can improve LCP, CLS and INP. How much depends on your catalog, images and code, so measure Core Web Vitals on the current pages first and compare after launch.
      </p>

      <H2>Where it can go next</H2>
      <ul>
        <li>Clean URLs instead of hash routes</li>
        <li>Server-side rendering, for example with Angular&apos;s SSR or Next.js</li>
        <li>Edge caching and CDN rules</li>
        <li>A gradual path toward a headless-ready store</li>
      </ul>

      <p>
        A shorter version of this article first appeared on <a href={DEVTO} className={linkClass}>dev.to</a>.
      </p>

      <H2>Related reading</H2>
      <ul>
        <li><Link href="/blogs/suitecommerce-customization" className={linkClass}>SuiteCommerce customization guide</Link>: themes, extensions and when to touch SCA code.</li>
        <li><Link href="/blogs/suitecommerce-advanced-upgrade" className={linkClass}>SuiteCommerce Advanced upgrade</Link>: what to check in custom code.</li>
        <li><Link href="/blogs/angular-20-to-22-upgrade" className={linkClass}>Angular 20 to 22 upgrade</Link></li>
        <li><Link href="/services/angular-consultant" className={linkClass}>Angular consulting services</Link></li>
      </ul>
    </ArticleLayout>
  );
}
