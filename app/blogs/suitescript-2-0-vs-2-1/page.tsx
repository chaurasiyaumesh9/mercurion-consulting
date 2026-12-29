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

const post = getBlogPost("suitescript-2-0-vs-2-1");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const DIFFERENCES = `${ORACLE}/section_158755248128.html`;
const TROUBLESHOOTING = `${ORACLE}/article_0827015351.html`;
const ACCOUNT_LEVEL = `${ORACLE}/section_157960966997.html`;

const atAGlance = [
  ["JavaScript version", "ECMAScript 5.1", "ECMAScript 2023"],
  ["Runtime engine", "The older SuiteScript 2.0 engine", "A different, newer engine"],
  ["SuiteScript API", "Same modules and functions", "Same modules and functions, plus a few 2.1-only ones"],
  ["Debugging", "SuiteScript debugger", "Browser debugger"],
  ["Promises in server scripts", "Not available", "async and await with selected modules"],
  ["Future", "Must move to 2.1 before the 2028.2 release", "The standard version for new and existing scripts"],
];

const syntaxErrors = [
  ["Reserved words used as names", "A variable, function or property named extends works in 2.0. In 2.1 it is a reserved word and causes a syntax error."],
  ["for each...in loops", "Accepted in 2.0. A syntax error in 2.1. Use for...of or Object.values() instead."],
  ["Conditional catch blocks", "catch (e if e instanceof TypeError) runs in 2.0. A syntax error in 2.1. Check the error type inside the catch block instead."],
];

const runtimeErrors = [
  ["Reassigning a const", "In 2.0 the new value is silently ignored. In 2.1 the script stops with TypeError: Assignment to constant variable."],
  ["Undeclared variables in strict mode", "In code marked 'use strict', x = 122 without var, let or const runs in 2.0. In 2.1 it throws ReferenceError: x is not defined."],
  ["toSource()", "Works in 2.0. Throws an error in 2.1 because the method no longer exists."],
  ["JSON with a trailing comma", "JSON.parse('{\"mykey\": 1, }') works in 2.0. In 2.1 it throws a SyntaxError. The error message for other invalid JSON also looks different."],
];

const silentChanges = [
  ["Date strings", "toLocaleDateString() gives the long format in 2.0 (December 21, 2012) and the short format in 2.1 (2012-12-21)."],
  ["Decimals with trailing zeros", "record.setValue with 616.00 saves 616.0 in 2.0 and 616 in 2.1. 616.01 saves the same in both."],
  ["Error objects in JSON.stringify", "new Error('text') then JSON.stringify() includes the message in 2.0. In 2.1 the message is left out, so your logs or responses can come out empty."],
  ["RESTlet POST responses", "2.0 adds a JSON.stringify() call to what post() returns. 2.1 does not, so a response of \"ok\" can change from 8 characters to 4."],
  ["RESTlet return type", "When the request asks for application/json, a 2.0 RESTlet returns a string and a 2.1 RESTlet can return an object."],
  ["parseInt", "parseInt('08') gives no value in 2.0 and returns 8 in 2.1."],
];

const faqs = [
  {
    question: "What is the difference between SuiteScript 2.0 and 2.1?",
    answer:
      "The SuiteScript API is the same. SuiteScript 2.1 runs on a different engine that supports ECMAScript 2023, while 2.0 supports ECMAScript 5.1. So 2.1 adds modern JavaScript such as let, arrow functions, classes and async/await, and some code that worked in 2.0 now fails or gives a different result.",
  },
  {
    question: "Is @NApiVersion 2.x the same as 2.1?",
    answer:
      "No. 2.x is one of the older values, and Oracle asks you to move 2.0 and 2.x scripts to 2.1 before the 2028.2 release. Oracle's timeline also says that from 2028.1, 2.0 and 2.x scripts run as 2.1 by default.",
  },
  {
    question: "Can I just change @NApiVersion from 2.0 to 2.1?",
    answer:
      "That is the change Oracle describes, but test first. A script can upload without errors and still fail when it runs, or run and save different values. The changes that give no error, such as date formats, decimals and RESTlet responses, need the most testing.",
  },
  {
    question: "Do I have to move to SuiteScript 2.1?",
    answer:
      "Yes. Oracle says SuiteScript 2.1 is now the standard and that existing 2.0 and 2.x scripts must move before the 2028.2 release. Commerce scripts are an exception for now: Oracle asks SuiteCommerce customers not to migrate them yet.",
  },
  {
    question: "Can I test 2.0 scripts on the 2.1 engine without changing them?",
    answer:
      "Yes, for server scripts. Under Setup > Company > Preferences > General Preferences, NetSuite has options to execute 2.0 and 2.x server scripts as 2.1. Use them in a sandbox first. They do not cover client scripts, and scripts still use 2.0 syntax rules when you upload them.",
  },
];

export default function SuiteScript20vs21Post() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Moving scripts from 2.0 to 2.1?"
      ctaText="We review your scripts, test them on the 2.1 engine in a sandbox, fix what changes, and release them in stages."
      ctaButton="Ask about a script review"
      service={{
        href: "/services/suitescript-2-1-migration",
        label: "SuiteScript 2.1 migration services",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> SuiteScript 2.0 and 2.1 have the same API. The difference is the engine underneath: 2.1 supports modern JavaScript (ECMAScript 2023) instead of ECMAScript 5.1. Most 2.0 code still works in 2.1, but Oracle lists more than a dozen behaviours that change. Some cause an error, and some just give a different result with no error. Oracle wants all 2.0 and 2.x scripts on 2.1 before the 2028.2 release.
      </p>

      <H2>SuiteScript 2.0 vs 2.1 at a glance</H2>
      <DataTable
        label="SuiteScript 2.0 and 2.1 compared"
        headers={["", "SuiteScript 2.0", "SuiteScript 2.1"]}
        rows={atAGlance}
        cardsOnPhone
      />
      <p>
        Source: Oracle&apos;s <a href={DIFFERENCES} className={linkClass}>differences between SuiteScript 2.0 and 2.1</a> and <a href={`${ORACLE}/article_0826084435.html`} className={linkClass}>transition guide</a>.
      </p>

      <H2>What SuiteScript 2.1 adds</H2>
      <ul>
        <li><strong>Modern JavaScript.</strong> let, arrow functions, template strings, destructuring, classes, and async/await. Code is shorter and easier to read.</li>
        <li><strong>Promises in server scripts.</strong> You can use async and await with supported APIs in the N/dataStore, N/http, N/https, N/llm, N/query, N/search and N/transaction modules. Using them with other modules causes an error.</li>
        <li><strong>Modules only in 2.1.</strong> N/llm and N/pgp work only in SuiteScript 2.1. N/crypto/random in server scripts is also 2.1 only.</li>
        <li><strong>Browser debugging.</strong> 2.1 scripts are debugged in the browser debugger instead of the SuiteScript debugger.</li>
      </ul>

      <H2>What happens when a 2.0 script runs as 2.1?</H2>
      <p>
        Oracle lists the behaviours that change. We sorted them by how you find out about the problem, because that decides how you test.
      </p>
      <Diagram
        name="suitescript-2-0-vs-2-1-differences"
        alt="What happens when a 2.0 script runs as 2.1. Syntax error, usually when you upload the file: reserved words as names like extends, for each...in loops, conditional catch blocks. Error when it runs, the script stops part way: reassigning a const, undeclared variables in strict mode, toSource(), JSON with a trailing comma. No error but a different result: date strings in short format by default, 616.00 saved as 616, error message missing from JSON.stringify, RESTlet POST and return values, parseInt('08') returns 8. Test the third group hardest."
        caption="Oracle's list of 2.0 to 2.1 differences, grouped by how they show up."
        desktop={{ width: 800, height: 553 }}
        mobile={{ width: 360, height: 1042 }}
      />

      <h3 className="font-heading text-[20px] font-bold text-[#12201F]">1. Syntax errors</h3>
      <p>
        These are the easy ones. Setting @NApiVersion to 2.1 turns on 2.1 syntax checks, so these usually show up as soon as you upload the file.
      </p>
      <DataTable
        label="Changes that cause a syntax error in SuiteScript 2.1"
        headers={["Code", "What changes"]}
        rows={syntaxErrors}
      />

      <h3 className="font-heading text-[20px] font-bold text-[#12201F]">2. Errors when the script runs</h3>
      <p>
        The file uploads, but the script stops when it reaches the line. You only find these if your test runs that part of the code.
      </p>
      <DataTable
        label="Changes that cause an error when a SuiteScript 2.1 script runs"
        headers={["Code", "What changes"]}
        rows={runtimeErrors}
      />

      <h3 className="font-heading text-[20px] font-bold text-[#12201F]">3. No error, but a different result</h3>
      <p>
        These are the risky ones. The script runs, the log looks clean, and a value is different. A memo field, a date in an email, or a response that another system reads can change without anyone noticing.
      </p>
      <DataTable
        label="Changes that give a different result in SuiteScript 2.1 with no error"
        headers={["Behaviour", "What changes"]}
        rows={silentChanges}
      />
      <p>
        RESTlets need extra care, because the system that calls them may expect the old format. Oracle&apos;s <a href={TROUBLESHOOTING} className={linkClass}>troubleshooting guide</a> says to compare the request and response with the 2.0 version and check every integration that calls the RESTlet.
      </p>

      <H2>How to test a 2.0 script on 2.1</H2>
      <ol>
        <li><strong>Start in a sandbox.</strong> Never test the switch in production first.</li>
        <li><strong>Try the account setting for server scripts.</strong> Under Setup &gt; Company &gt; Preferences &gt; General Preferences, NetSuite can <a href={ACCOUNT_LEVEL} className={linkClass}>run 2.0 and 2.x server scripts on the 2.1 engine</a> without changing the files. Client scripts are not covered, so test those on their own.</li>
        <li><strong>Search the code for the first two groups.</strong> Look for extends, for each, catch (e if, toSource and const values that are reassigned. These are quick to find and fix.</li>
        <li><strong>Compare results, not just errors.</strong> Run the same records through 2.0 and 2.1 and compare saved values, dates, emails and RESTlet responses. This is the only way to catch the third group.</li>
        <li><strong>Check which version really ran.</strong> Look at the Execute As Version field on the script record. A script with Execute As set to 2.0 keeps running as 2.0.</li>
        <li><strong>Change the tag to 2.1 when it passes,</strong> and release in small groups.</li>
      </ol>
      <p>
        One trap: with the account setting on, scripts still tagged 2.0 or 2.x are checked with 2.0 syntax rules when you upload them. If you add 2.1 syntax such as arrow functions, change the tag to 2.1 first, or the upload fails.
      </p>

      <H2>Should you upgrade to SuiteScript 2.1 now?</H2>
      <p>
        For most scripts, yes. Oracle says 2.1 is now the standard for new and existing scripts and that 2.0 and 2.x scripts must move before the 2028.2 release. Starting early leaves time to test the silent changes properly. Write every new script in 2.1.
      </p>
      <p>
        <strong>The exception is SuiteCommerce.</strong> Oracle has said SuiteScript 2.1 is not yet supported for Commerce scripts and asks customers not to migrate them yet. See <Link href="/blogs/suitecommerce-suitescript-2-1" className={linkClass}>which SuiteCommerce scripts can wait</Link>.
      </p>
      <p>
        Not sure which scripts are still on 2.0, 2.x or 1.0? Start with our guide to <Link href="/blogs/find-scripts-not-on-suitescript-2-1" className={linkClass}>finding scripts that are not on SuiteScript 2.1</Link>. Converting from 1.0? Look up each call in our <Link href="/blogs/suitescript-1-0-to-2-1-api-map" className={linkClass}>SuiteScript 1.0 to 2.1 API map</Link>. If you also have SOAP or TBA integrations, see <Link href="/blogs/netsuite-2027-1-changes" className={linkClass}>what changes in NetSuite 2027.1</Link>, so you can plan the work together.
      </p>
    </ArticleLayout>
  );
}
