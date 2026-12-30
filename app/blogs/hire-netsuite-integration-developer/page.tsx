import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("hire-netsuite-integration-developer");

export const metadata = getPostMetadata(post);

const skillTable = [
  ["Sync a Shopify or WooCommerce store with NetSuite", "Celigo or the NetSuite Connector, and the NetSuite records behind orders, items and refunds"],
  ["Take card payments into NetSuite", "Payment app setup, customer payments and deposits"],
  ["Live shipping rates or labels", "Shipping integrations and checkout scripts"],
  ["Connect your own app or a tool with no ready connector", "RESTlets or SuiteTalk REST web services, OAuth 2.0"],
  ["Move off SOAP web services", "REST web services and a plan to move each integration"],
  ["Fix a flow that keeps failing", "Reading NetSuite errors, scripts on the records, and the flow's settings"],
];

const optionTable = [
  ["Connector vendor's own team", "A standard setup with their connector", "What they do when the problem is a script in NetSuite"],
  ["Freelancer", "One clear integration, and you can manage the work yourself", "Who looks after it when it breaks later"],
  ["Specialist consultancy", "Custom flows, fixes and support on a live account", "Who will actually do the work"],
  ["Full-service NetSuite partner", "A new NetSuite setup with integrations as one part", "Whether an integration developer is on your project"],
];

const questions = [
  {
    q: "Would you use a connector, middleware or custom code here?",
    a: "They explain the trade-off for your case, not one answer for everything. See our comparison of Celigo and the NetSuite Connector for Shopify.",
  },
  {
    q: "How will the integration sign in to NetSuite?",
    a: "For a new integration, OAuth 2.0 with its own integration record and role. From NetSuite 2027.1, NLAuth stops working and new integrations can no longer use token-based authentication; see our 2027.1 guide.",
  },
  {
    q: "Which role will it use?",
    a: "A role made for the integration, with only the permissions it needs. Not an employee's Administrator login.",
  },
  {
    q: "How do you stop duplicate records?",
    a: "External IDs and upserts, or a clear matching rule. Ask what happens if the same order arrives twice.",
  },
  {
    q: "What happens when NetSuite rejects a record?",
    a: "The error is logged with the record it belongs to, someone is told, and the record can be sent again after the fix.",
  },
  {
    q: "What if two updates hit the same record at once?",
    a: "They know errors like RCRD_HAS_BEEN_CHANGED and plan retries or a different order of steps.",
  },
  {
    q: "How many requests will it send, and when?",
    a: "A rough number per hour and a plan for busy times, because NetSuite limits how many requests run at once.",
  },
  {
    q: "Where do you test?",
    a: "In a NetSuite sandbox connected to a test version of the other system, with real-looking orders, refunds and edge cases.",
  },
  {
    q: "How will we know it has stopped working?",
    a: "Alerts or a daily check, and a short guide for your team on what to look at first.",
  },
  {
    q: "What do I get at the end?",
    a: "A list of what syncs, in which direction and how often, the field mapping, and the settings needed to support it without them.",
  },
];

const faqs = [
  {
    question: "What does a NetSuite integration developer do?",
    answer:
      "They connect NetSuite to other systems, such as online stores, payment, shipping and marketing tools, or your own apps. That includes setting up connectors like Celigo, writing RESTlets and scripts, and fixing flows that fail.",
  },
  {
    question: "Do I need a developer if I use Celigo or the NetSuite Connector?",
    answer:
      "Not always for a standard setup. You often do when the flow needs custom fields or logic, when scripts on NetSuite records get in the way, or when errors keep coming back.",
  },
  {
    question: "Should I hire hourly or for a fixed price?",
    answer:
      "Fixed price suits one integration with a clear scope. Hourly suits fixes, support and flows where the cause of failures is not known yet. With hourly work, agree a starting number of hours and regular updates.",
  },
  {
    question: "What access does an integration developer need?",
    answer:
      "A sandbox, a role for the integration with only the permissions it needs, and test access to the other system. Give live access only for the release.",
  },
];

export default function HireNetSuiteIntegrationDeveloperPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Looking for a NetSuite integration developer?"
      ctaText="Tell us which systems you want to connect. Ask us any question from this list, and we will tell you if we are the right fit."
      ctaButton="Discuss your integration"
      service={{
        href: "/services/netsuite-integrations",
        label: "NetSuite integration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> match the developer to the systems you connect and the tool you use. Ask how the integration signs in, which role it uses, how it stops duplicates, and what happens when NetSuite rejects a record. Then start with one small paid task, such as fixing one failing flow.
      </p>

      <H2>First, decide what kind of work it is</H2>
      <p>Find your need in this table and ask about that skill first:</p>
      <DataTable
        label="NetSuite integration work and the skills it needs"
        headers={["What you want", "Skills to look for"]}
        rows={skillTable}
      />
      <p>
        For custom work, our guide to <Link href="/blogs/netsuite-restlet-vs-rest-web-services" className={linkClass}>RESTlets vs REST web services</Link> explains the two main ways in. If you still use SOAP, see <Link href="/blogs/netsuite-soap-to-rest-migration" className={linkClass}>moving from SOAP to REST</Link>.
      </p>

      <H2>Connector team, freelancer, consultancy or partner?</H2>
      <DataTable
        label="Ways to hire a NetSuite integration developer"
        headers={["Option", "Good fit when", "Ask about"]}
        rows={optionTable}
        cardsOnPhone
      />
      <p>
        We are a specialist consultancy, so read this with that in mind. We are not a Celigo or Oracle partner. If you need a full NetSuite setup with finance and warehouse processes, a full-service partner is usually the better start.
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
        Background for some answers: <Link href="/blogs/celigo-vs-netsuite-connector-shopify" className={linkClass}>Celigo vs NetSuite Connector</Link>, <Link href="/blogs/netsuite-2027-1-changes" className={linkClass}>NetSuite 2027.1 changes</Link>, <Link href="/blogs/netsuite-tba-to-oauth-2" className={linkClass}>TBA to OAuth 2.0</Link>, <Link href="/blogs/netsuite-dup-rcrd" className={linkClass}>DUP_RCRD</Link>, <Link href="/blogs/netsuite-rcrd-has-been-changed" className={linkClass}>RCRD_HAS_BEEN_CHANGED</Link> and <Link href="/blogs/netsuite-sss-request-limit-exceeded" className={linkClass}>SSS_REQUEST_LIMIT_EXCEEDED</Link>.
      </p>

      <H2>Warning signs</H2>
      <ul>
        <li>They want the integration to sign in with a person&apos;s login.</li>
        <li>They ask for an Administrator role before they know what the integration does.</li>
        <li>They test only with a few perfect orders.</li>
        <li>There is no plan for errors beyond &quot;we will check the logs&quot;.</li>
        <li>They give an exact price for a failing flow nobody has looked at yet.</li>
        <li>They will not say who builds it.</li>
      </ul>

      <H2>What to have ready</H2>
      <p>A good brief gets you better answers. Prepare these before the first call:</p>
      <ul>
        <li>The systems to connect, and the tool you use today, if any</li>
        <li>What should sync, in which direction, and how often</li>
        <li>Rough numbers: orders, items or customers per day</li>
        <li>Error messages you see, with the record they belong to</li>
        <li>Scripts and workflows already running on those records</li>
        <li>Whether you have a sandbox, and test access to the other system</li>
      </ul>

      <H2>Start with one small paid task</H2>
      <p>
        Choose a real problem that takes a few hours, such as one error that keeps coming back. Then look at four things:
      </p>
      <ol>
        <li>Did they ask questions before they started?</li>
        <li>Was the first estimate close to the final hours?</li>
        <li>Did they find the cause, not only resend the record?</li>
        <li>Could your team follow their notes?</li>
      </ol>
      <p>If all four go well, give them the larger project.</p>

      <H2>Hiring an integration developer in another country</H2>
      <p>
        This is common, and it can work well. Agree on three things at the start: how quickly you get a reply, which person you can contact, and who watches the integration if it fails while they are offline.
      </p>

      <H2>How we work</H2>
      <p>
        Mercurion is an India-based consultancy that works with US brands and US NetSuite agencies. Umesh Chaurasiya, our founder and lead consultant, has 8+ years of experience and works on every project himself. We bill hourly, agree the starting hours with you, and usually reply within 24 to 48 hours.
      </p>
      <p>
        To see what we build and how an engagement starts, visit our <Link href="/services/netsuite-integrations" className={linkClass}>NetSuite integration services</Link> page, or our pages for <Link href="/services/celigo-netsuite-integration" className={linkClass}>Celigo</Link> and <Link href="/services/shopify-netsuite-integration" className={linkClass}>Shopify</Link> integrations.
      </p>
    </ArticleLayout>
  );
}
