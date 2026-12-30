import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { getBlogPost } from "@/app/lib/blogPosts";

const post = getBlogPost("hire-suitescript-developer");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const GOVERNANCE = `${ORACLE}/section_N3351480.html`;
const UE_BEST = `${ORACLE}/chapter_N3361453.html`;

const skillTable = [
  ["Check or fill fields while users edit a form", "Client scripts"],
  ["Rules that must hold for imports, integrations and the UI", "User event scripts (beforeSubmit)"],
  ["Update thousands of records, or a nightly batch job", "Map/reduce or scheduled scripts"],
  ["A custom page or tool inside NetSuite", "Suitelets"],
  ["Let another system read or write NetSuite data", "RESTlets, or SuiteTalk REST web services"],
  ["Reports and data for a script or integration", "Saved searches (N/search) or SuiteQL (N/query)"],
  ["Move old SuiteScript 1.0 code to 2.1", "Both APIs, and a plan for testing each script"],
];

const optionTable = [
  ["Freelancer", "One clear script, and you can review the work yourself", "What happens when they are away or busy"],
  ["Specialist consultancy", "Custom scripts, fixes and support on a live account", "Who will actually write the code"],
  ["Full-service NetSuite partner", "A new NetSuite setup with scripts as one part", "Whether a SuiteScript developer is on your project"],
  ["In-house developer", "Steady script work every week", "How they learn NetSuite, and who reviews their code"],
];

const questions = [
  {
    q: "Which script type would you use for this, and why?",
    a: "They name a type and a reason, for example a user event script because the rule must also apply to CSV imports. See our guide to client vs user event scripts.",
  },
  {
    q: "Will you write it in SuiteScript 2.1?",
    a: "For new scripts, yes. NetSuite has announced a phase-out of SuiteScript 1.0, so new 1.0 code adds to a later migration.",
  },
  {
    q: "How will the script stay within its usage limit?",
    a: "They know the limit for the script type, such as 1,000 units for a user event script and 10,000 for a scheduled script, and how to save units, for example with record.submitFields instead of a load and a save.",
  },
  {
    q: "What happens if it stops halfway?",
    a: "Errors are logged with enough detail to act on, and the script can run again without creating duplicates.",
  },
  {
    q: "Will this slow down saving records?",
    a: "They think about how often the script runs. Oracle suggests keeping user event scripts under 5 seconds.",
  },
  {
    q: "Which role will the script run with?",
    a: "A clear answer on permissions, not Administrator for everything.",
  },
  {
    q: "Where do you test, and with what data?",
    a: "In a sandbox, with records that look like yours, including the odd ones: empty fields, long text, many lines.",
  },
  {
    q: "How do you deploy, and how do you undo a release?",
    a: "A SuiteCloud Development Framework project or a clear list of files and deployment settings, and a way back to the last version.",
  },
  {
    q: "Who will write the code, and who do I talk to?",
    a: "A name. If it is a team, ask to speak to the developer before you sign.",
  },
  {
    q: "What do I get at the end?",
    a: "The source code, a short note on what each script does and where it is deployed, and the settings needed to support it without them.",
  },
];

const faqs = [
  {
    question: "What does a SuiteScript developer do?",
    answer:
      "They write the JavaScript that customizes NetSuite: scripts that check and fill fields, run when records are saved, process records in bulk, add custom pages, and connect NetSuite to other systems through RESTlets and web services.",
  },
  {
    question: "Can any JavaScript developer write SuiteScript?",
    answer:
      "They can learn it, because SuiteScript 2.1 is modern JavaScript. They will need time to learn NetSuite records, script types, usage limits and deployments, so allow for that or hire someone who already knows them.",
  },
  {
    question: "Should I hire a SuiteScript developer hourly or for a fixed price?",
    answer:
      "Fixed price suits one script with a clear finish. Hourly suits fixes, support and work where the cause is not known yet. With hourly work, agree a starting number of hours and regular updates.",
  },
  {
    question: "What access does a SuiteScript developer need?",
    answer:
      "Start with a sandbox and a role that can create and deploy scripts for the records in the task. Give access to the live account only for the release, and remove what is no longer needed after it.",
  },
];

export default function HireSuiteScriptDeveloperPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Looking for a SuiteScript developer?"
      ctaText="Tell us what the script should do. Ask us any question from this list, and we will tell you if we are the right fit."
      ctaButton="Discuss your script"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> match the developer to the job: form logic, record rules, batch jobs and integrations each use different script types. Ask which script type they would use and why, how they stay within usage limits, and how they test and release. Then start with one small paid task before a large project.
      </p>

      <H2>First, decide what kind of work it is</H2>
      <p>
        &quot;SuiteScript developer&quot; covers several jobs. Find yours in this table and ask about that skill first:
      </p>
      <DataTable
        label="SuiteScript work and the skills it needs"
        headers={["What you want", "Skills to look for"]}
        rows={skillTable}
      />
      <p>
        Not sure which applies? Our comparisons of <Link href="/blogs/suitescript-client-vs-user-event-script" className={linkClass}>client vs user event scripts</Link>, <Link href="/blogs/suitescript-map-reduce-vs-scheduled-script" className={linkClass}>map/reduce vs scheduled scripts</Link> and <Link href="/blogs/netsuite-saved-search-vs-suiteql" className={linkClass}>saved search vs SuiteQL</Link> explain the choices in plain words.
      </p>

      <H2>Freelancer, consultancy, partner or in-house?</H2>
      <DataTable
        label="Ways to hire a SuiteScript developer"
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
        You can check the third answer against Oracle&apos;s <a href={GOVERNANCE} className={linkClass}>script type usage limits</a>, or add up a script&apos;s units with our <Link href="/blogs/suitescript-governance-calculator" className={linkClass}>governance calculator</Link>. The fifth comes from Oracle&apos;s <a href={UE_BEST} className={linkClass}>user event script best practices</a>.
      </p>

      <H2>Warning signs</H2>
      <ul>
        <li>They want to write and test scripts directly in your live account.</li>
        <li>They ask for an Administrator login before they know what the task is.</li>
        <li>They plan new work in SuiteScript 1.0.</li>
        <li>They have no answer for what happens when a script runs out of units. See <Link href="/blogs/netsuite-sss-usage-limit-exceeded" className={linkClass}>SSS_USAGE_LIMIT_EXCEEDED</Link>.</li>
        <li>They give an exact price for a problem nobody has looked at yet.</li>
        <li>They will not say who writes the code.</li>
      </ul>

      <H2>What to have ready</H2>
      <p>A good brief gets you better answers. Prepare these before the first call:</p>
      <ul>
        <li>What should happen, in two or three sentences, and on which records</li>
        <li>Where the change comes from: users in forms, CSV imports, integrations, or all of them</li>
        <li>Roughly how many records it handles in a day</li>
        <li>Any scripts already deployed on those records, and any error messages you see</li>
        <li>Whether you have a sandbox, and when it was last refreshed</li>
        <li>A role for the developer with only the access that the task needs</li>
      </ul>
      <p>
        If you have old scripts, our guide to <Link href="/blogs/find-scripts-not-on-suitescript-2-1" className={linkClass}>finding scripts that are not on SuiteScript 2.1</Link> shows how to list them first.
      </p>

      <H2>Start with one small paid task</H2>
      <p>
        Interviews only show so much. Choose a real problem that takes a few hours, such as one failing script or one slow record save. Then look at four things:
      </p>
      <ol>
        <li>Did they ask questions before they started?</li>
        <li>Was the first estimate close to the final hours?</li>
        <li>Did they test with imports and other sources, not only the form?</li>
        <li>Could another developer understand their code and notes?</li>
      </ol>
      <p>If all four go well, give them the larger project.</p>

      <H2>Hiring a SuiteScript developer in another country</H2>
      <p>
        This is common, and it can work well. Agree on three things at the start: how quickly you get a reply, which person you can contact, and who can undo a release if something goes wrong while they are offline.
      </p>

      <H2>How we work</H2>
      <p>
        Mercurion is an India-based consultancy that works with US brands and US NetSuite agencies. Umesh Chaurasiya, our founder and lead consultant, has 8+ years of experience and works on every project himself. We write new scripts in SuiteScript 2.1, test in a sandbox, bill hourly, agree the starting hours with you, and usually reply within 24 to 48 hours.
      </p>
      <p>
        To see what we build and how an engagement starts, visit our <Link href="/services/suitescript-development" className={linkClass}>SuiteScript development</Link> page. Moving old code? See <Link href="/services/suitescript-2-1-migration" className={linkClass}>SuiteScript 2.1 migration</Link>.
      </p>
    </ArticleLayout>
  );
}
