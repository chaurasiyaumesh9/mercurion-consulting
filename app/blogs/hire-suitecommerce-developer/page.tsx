import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("hire-suitecommerce-developer");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";

const skillTable = [
  ["Change colors, layout or page templates", "Theme work: HTML templates and Sass"],
  ["Add a feature to a product page, the cart or an account page", "SuiteCommerce extensions and JavaScript"],
  ["Change how shipping, stock or promotions work in checkout", "Extensions, Scriptable Cart and SuiteScript"],
  ["Connect a shipping, payment or marketing tool", "SuiteScript, RESTlets and API experience"],
  ["Upgrade an old SuiteCommerce Advanced site", "Experience with the source code of older versions"],
];

const optionTable = [
  ["Freelancer", "One clear task, and you can manage the work yourself", "What happens when they are away or busy"],
  ["Specialist consultancy", "Custom features, fixes and support for a live store", "Who will actually do the work"],
  ["Full-service NetSuite partner", "A new NetSuite setup and a new store together", "Whether a SuiteCommerce developer is on your project"],
  ["In-house developer", "Steady work every week", "How they learn NetSuite, and who checks their code"],
];

const questions = [
  {
    q: "Do you work on SuiteCommerce, SuiteCommerce Advanced, or both?",
    a: "They should ask which one you have, and which version. The answer changes what is possible.",
  },
  {
    q: "Would you build this as an extension or change the source code?",
    a: "An extension first, where it can do the job. On SuiteCommerce you cannot change the source code at all.",
  },
  {
    q: "How will my store be upgraded after your work?",
    a: "They can say what an upgrade may break and how they keep a record of custom code.",
  },
  {
    q: "Would you write my cart script in SuiteScript 2.1?",
    a: "No. Oracle does not support 2.1 client scripts in Scriptable Cart yet. Someone who says yes may not have worked on a cart.",
  },
  {
    q: "How do you keep checkout fast?",
    a: "They talk about how often cart scripts run, saving results, and calling outside services only when needed.",
  },
  {
    q: "What happens if an outside service stops answering during checkout?",
    a: "There is a plan, such as a backup shipping rate, so the customer can still order.",
  },
  {
    q: "Where do you test, and what do you test?",
    a: "In a sandbox, with full orders through to the sales order in NetSuite. Not only the page you can see.",
  },
  {
    q: "How do you release a change, and how do you undo it?",
    a: "A quiet time, a short list of checks after release, and a clear way back to the last working version.",
  },
  {
    q: "Who will do the work, and who do I talk to?",
    a: "A name. If it is a team, ask to speak to the developer before you sign.",
  },
  {
    q: "What do I get at the end?",
    a: "The source code, a note on what was changed, and the settings needed to support it without them.",
  },
];

const faqs = [
  {
    question: "What does a SuiteCommerce developer do?",
    answer:
      "They build and change NetSuite web stores: themes, extensions, checkout, account pages, and the SuiteScript behind them. Many also connect the store to shipping, payment and marketing tools.",
  },
  {
    question: "Can any NetSuite developer work on SuiteCommerce?",
    answer:
      "Not always. A NetSuite developer may know SuiteScript well and never have built an extension or a theme. Ask to see SuiteCommerce work, not only NetSuite work.",
  },
  {
    question: "Can a regular web developer work on SuiteCommerce?",
    answer:
      "They can learn it, because it uses JavaScript, HTML and Sass. They will need time to learn the extension framework and NetSuite records, so allow for that in your plan.",
  },
  {
    question: "Should I hire hourly or for a fixed price?",
    answer:
      "Fixed price suits a small task with a clear finish. Hourly suits fixes, support and work where the cause is not known yet. With hourly work, agree a starting number of hours and regular updates.",
  },
];

export default function HireSuiteCommerceDeveloperPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Looking for a SuiteCommerce developer?"
      ctaText="Tell us what your store needs. Ask us any question from this list, and we will tell you if we are the right fit."
      ctaButton="Discuss your store"
      service={{
        href: "/services/suitecommerce-development",
        label: "SuiteCommerce development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> Match the developer to the job. Theme work, checkout changes and integrations need different skills. Ask to see SuiteCommerce work, ask how they test and release, and start with one small paid task before you give them a large project. If you want us to do the work, see our <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce developer</Link> service.
      </p>

      <H2>First, decide what kind of work it is</H2>
      <p>
        &quot;SuiteCommerce developer&quot; covers several jobs, and few people are equally good at all of them. Find your need in this table and ask about that skill first:
      </p>
      <DataTable
        label="SuiteCommerce work and the skills it needs"
        headers={["What you want", "Skills to look for"]}
        rows={skillTable}
      />
      <p>
        Also find out which product you have. SuiteCommerce is updated by NetSuite, and <a href={`${ORACLE}/section_161730713682.html`} className={linkClass}>you cannot change its source code</a>. SuiteCommerce Advanced gives you the source code, and your team has to manage the upgrades.
      </p>

      <H2>Extra checks for SuiteCommerce Advanced work</H2>
      <p>
        SuiteCommerce Advanced needs a few extra checks, because the developer works with source code and your team owns the upgrades:
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Version:</strong> tell them your release name and ask which SuiteCommerce Advanced releases they have worked on. Tools and file structure can differ between releases.</li>
        <li><strong>Extension or core change:</strong> ask them to explain when they would change the source code instead of building an extension. Every core change is something to carry through the next upgrade.</li>
        <li><strong>Upgrades:</strong> ask how they would find and test your customizations before moving to a newer release. Our guide to <Link href="/blogs/suitecommerce-advanced-upgrade" className={linkClass}>SuiteCommerce Advanced upgrades</Link> lists what usually needs checking.</li>
        <li><strong>Deploys:</strong> ask how they deploy to a sandbox first and how they roll back. See <Link href="/blogs/suitecommerce-gulp-deploy-errors" className={linkClass}>common gulp deploy errors</Link> for what can go wrong.</li>
      </ul>

      <H2>Freelancer, consultancy, partner or in-house?</H2>
      <DataTable
        label="Ways to hire a SuiteCommerce developer"
        headers={["Option", "Good fit when", "Ask about"]}
        rows={optionTable}
        cardsOnPhone
      />
      <p>
        We are a specialist consultancy, so read this with that in mind. If you need a full NetSuite setup with finance and warehouse processes, a full-service partner is usually the better start.
      </p>

      <H2>10 questions to ask, and what a good answer sounds like</H2>
      <ol>
        {questions.map((item) => (
          <li key={item.q}>
            <strong>{item.q}</strong> {item.a}
          </li>
        ))}
      </ol>
      <p>
        You can check the fourth answer yourself in <Link href="/blogs/suitecommerce-suitescript-2-1" className={linkClass}>what Oracle says about SuiteCommerce and SuiteScript 2.1</Link>. For the fifth, Oracle notes that <a href={`${ORACLE}/article_63082620519.html`} className={linkClass}>Scriptable Cart functions are called much more often</a> than other scripts, which can slow the store.
      </p>

      <H2>Warning signs</H2>
      <ul>
        <li>They want to work directly in your live account.</li>
        <li>They ask for an Administrator login before they know what the task is.</li>
        <li>They give an exact price for a problem nobody has looked at yet.</li>
        <li>They can show NetSuite projects, but no web store.</li>
        <li>They will not say who writes the code.</li>
        <li>Their first answer to a small bug is to rebuild the store.</li>
      </ul>

      <H2>What to have ready</H2>
      <p>
        A good brief gets you better answers. Prepare these before the first call:
      </p>
      <ul>
        <li>Your product and version: SuiteCommerce, or SuiteCommerce Advanced with its release name</li>
        <li>A list of your active extensions and the tools connected to checkout</li>
        <li>The problem in two or three sentences, with a screenshot and a link</li>
        <li>What should happen instead</li>
        <li>Whether you have a sandbox, and when it was last refreshed</li>
        <li>A role for the developer with only the access that the task needs</li>
      </ul>

      <H2>Start with one small paid task</H2>
      <p>
        Interviews only show so much. Choose a real problem that takes a few hours, such as a small checkout bug or one slow page. Then look at four things:
      </p>
      <ol>
        <li>Did they ask questions before they started?</li>
        <li>Was the first estimate close to the final hours?</li>
        <li>Did they test the order in NetSuite, not only on the website?</li>
        <li>Could another developer understand their notes?</li>
      </ol>
      <p>
        If all four go well, give them the larger project.
      </p>

      <H2>Hiring a SuiteCommerce developer in another country</H2>
      <p>
        This is common, and it can work well. Agree on three things at the start: how quickly you get a reply, which person you can contact, and who can undo a release if something goes wrong while they are offline.
      </p>

      <H2>How we work</H2>
      <p>
        Mercurion is an India-based consultancy that works with US brands and US NetSuite agencies. Umesh Chaurasiya, our founder and lead consultant, has 8+ years of experience and works on every project himself. We bill hourly, agree the starting hours with you, and usually reply within 24 to 48 hours. You can see the work in our <Link href="/case-studies" className={linkClass}>SuiteCommerce case studies</Link>.
      </p>
      <p>
        To see what we build and how an engagement starts, visit our <Link href="/services/suitecommerce-development" className={linkClass}>SuiteCommerce developer</Link> page.
      </p>
      <p>
        Hiring for other NetSuite work? See how to hire a <Link href="/blogs/hire-suitescript-developer" className={linkClass}>SuiteScript developer</Link> or a <Link href="/blogs/hire-netsuite-integration-developer" className={linkClass}>NetSuite integration developer</Link>.
      </p>
    </ArticleLayout>
  );
}
