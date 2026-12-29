import Link from "next/link";
import {
  ArticleLayout,
  DataTable,
  Diagram,
  getPostMetadata,
  H2,
  linkClass,
} from "@/app/blogs/components/ArticleLayout";
import { ApiMapSearch } from "@/app/blogs/components/ApiMapSearch";
import { getBlogPost } from "@/app/lib/blogPosts";
import { apiMap } from "@/app/lib/suitescriptApiMap";

const post = getBlogPost("suitescript-1-0-to-2-1-api-map");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const API_MAP = `${ORACLE}/chapter_4752722762.html`;
const FUNCTIONS = `${ORACLE}/section_4752724744.html`;
const OBJECTS = `${ORACLE}/section_4752730521.html`;
const CONVERTING = `${ORACLE}/article_160098641577.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const commonTable = [
  ["nlapiLoadRecord", "record.load(options)", "N/record"],
  ["nlapiCreateRecord", "record.create(options)", "N/record"],
  ["nlapiSubmitRecord", "Record.save(options)", "N/record"],
  ["nlapiSubmitField", "record.submitFields(options)", "N/record"],
  ["nlapiTransformRecord", "record.transform(options)", "N/record"],
  ["nlapiGetFieldValue", "Record.getValue or CurrentRecord.getValue", "N/record, N/currentRecord"],
  ["nlapiSetFieldValue", "Record.setValue or CurrentRecord.setValue", "N/record, N/currentRecord"],
  ["nlapiSearchRecord", "search.create or search.load", "N/search"],
  ["nlapiLookupField", "search.lookupFields(options)", "N/search"],
  ["nlapiGetContext", "runtime.getCurrentScript, getCurrentSession or getCurrentUser", "N/runtime"],
  ["nlapiLogExecution", "log.debug, log.audit, log.error or log.emergency", "N/log"],
  ["nlapiSendEmail", "email.send or email.sendBulk", "N/email"],
  ["nlapiScheduleScript", "task.create(options)", "N/task"],
  ["nlapiResolveURL", "url.resolveRecord, url.resolveScript or url.resolveTaskLink", "N/url"],
  ["nlapiStringToDate", "format.parse(options)", "N/format"],
  ["nlapiCreateError", "error.create(options)", "N/error"],
];

const beforeCode = `// SuiteScript 1.0
var rec = nlapiLoadRecord('salesorder', orderId);
var memo = rec.getFieldValue('memo');
nlapiSubmitField('salesorder', orderId, 'custbody_status', 'Ready');
nlapiLogExecution('DEBUG', 'Order', memo);`;

const afterCode = `/**
 * @NApiVersion 2.1
 */
define(['N/record', 'N/log'], (record, log) => {
  const updateOrder = (orderId) => {
    const rec = record.load({ type: record.Type.SALES_ORDER, id: orderId });
    const memo = rec.getValue({ fieldId: 'memo' });
    record.submitFields({
      type: record.Type.SALES_ORDER,
      id: orderId,
      values: { custbody_status: 'Ready' }
    });
    log.debug({ title: 'Order', details: memo });
  };
  return { updateOrder };
});`;

const faqs = [
  {
    question: "Where does this API map come from?",
    answer:
      "From Oracle's SuiteScript 1.0 to SuiteScript 2.1 API Map, which has one table for functions (nlapi) and one for objects (nlobj). We put both into one search box and link each entry to Oracle's reference page for the 2.1 API.",
  },
  {
    question: "Does every SuiteScript 1.0 function have a 2.1 equivalent?",
    answer:
      "No. Oracle lists some with no direct equivalent, such as nlapiAddDays, nlapiAddMonths and nlapiYieldScript. For those, the map shows what to use instead: plain JavaScript Date methods, the N/format module, the user event context, or a map/reduce script.",
  },
  {
    question: "Can I convert a script by swapping each function name?",
    answer:
      "Not quite. 2.1 scripts use define() with modules, take one options object instead of positional arguments, and use different entry points for each script type. The map tells you which 2.1 API to use. The script structure still has to change around it.",
  },
  {
    question: "What replaces nlapiGetNewRecord and nlapiGetOldRecord?",
    answer:
      "In a SuiteScript 2.1 user event script, use context.newRecord and context.oldRecord inside beforeLoad, beforeSubmit or afterSubmit. Oracle notes that oldRecord is available in beforeSubmit and afterSubmit.",
  },
  {
    question: "Should I convert to SuiteScript 2.0 or 2.1?",
    answer:
      "Convert to 2.1. It uses the same modules as 2.0 with a newer JavaScript version, and it is the version Oracle recommends for new and updated scripts.",
  },
];

export default function SuiteScriptApiMapPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Have a lot of SuiteScript 1.0 to convert?"
      ctaText="Send us a list of your 1.0 scripts. We check what each one does, which APIs need more than a rename, and plan the move to 2.1 with sandbox testing."
      ctaButton="Plan the migration"
      service={{
        href: "/services/suitescript-2-1-migration",
        label: "SuiteScript 2.1 migration",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> type any SuiteScript 1.0 function or object below, such as <code>nlapiLoadRecord</code> or <code>nlobjRecord.setFieldValue</code>, to see its SuiteScript 2.1 equivalent and module. The list holds all {apiMap.length} rows of Oracle&apos;s official <a href={API_MAP} className={linkClass}>SuiteScript 1.0 to 2.1 API Map</a>. Where Oracle lists no direct equivalent, we show what to use instead.
      </p>

      <ApiMapSearch />

      <H2>How to use this map</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li>Search by full name (<code>nlapiSubmitField</code>) or part of it (<code>submitfield</code>). Case and spaces do not matter.</li>
        <li>You can also search the 2.1 side, for example <code>lookupFields</code>, to see which 1.0 calls it replaces.</li>
        <li>Pick a module to see everything that moves to it, for example all calls that now live in <code>N/search</code>.</li>
        <li>&quot;Oracle reference&quot; opens Oracle&apos;s page for the 2.1 API, with its parameters and errors.</li>
      </ul>
      <p>
        The data comes from Oracle&apos;s <a href={FUNCTIONS} className={linkClass}>functions (nlapi)</a> and <a href={OBJECTS} className={linkClass}>objects (nlobj)</a> tables. The short notes on entries without a direct equivalent are our own wording of Oracle&apos;s notes.
      </p>

      <Diagram
        name="suitescript-api-map-steps"
        alt="Converting SuiteScript 1.0 calls to 2.1. An nlapi function: find it in the map and load its 2.1 module. An nlobj object method: use the matching 2.1 object, such as Record. No direct equivalent: read the note, plain JavaScript, N/format or context. nlapiYieldScript or recovery points: move the work to a map/reduce script. The whole script is converted: test it in a sandbox before release."
        caption="What to do with each kind of 1.0 call. Based on Oracle's SuiteScript 1.0 to 2.1 API Map."
        desktop={{ width: 800, height: 599 }}
        mobile={{ width: 360, height: 1056 }}
      />

      <H2>The 1.0 calls you will meet most often</H2>
      <p>
        Most 1.0 scripts use a small set of functions again and again. These are their 2.1 equivalents from Oracle&apos;s map:
      </p>
      <DataTable
        label="Common SuiteScript 1.0 functions and their SuiteScript 2.1 equivalents"
        headers={["SuiteScript 1.0", "SuiteScript 2.1", "Module"]}
        rows={commonTable}
        cardsOnPhone
      />

      <H2>A small before and after</H2>
      <p>
        The map gives you the API. The script around it changes too: modules are loaded with <code>define</code>, and each call takes one options object.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="SuiteScript 1.0 code that loads a sales order, reads a field, updates a field and logs">
        <code>{beforeCode}</code>
      </pre>
      <pre className={codeClass} tabIndex={0} aria-label="The same logic in SuiteScript 2.1 with N/record and N/log">
        <code>{afterCode}</code>
      </pre>
      <p>
        Oracle&apos;s guide to <a href={CONVERTING} className={linkClass}>converting SuiteScript 1.0 scripts to 2.1</a> covers the rest: script types, entry points and deployment.
      </p>

      <H2>What does not convert one to one</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>Date helpers.</strong> <code>nlapiAddDays</code> and <code>nlapiAddMonths</code> have no 2.1 API. Use the JavaScript <code>Date</code> methods.</li>
        <li><strong>Date and time with time zones.</strong> The <code>DateTimeValue</code> functions have no direct 2.1 API. Oracle points to the <code>N/format</code> module.</li>
        <li><strong>Yielding.</strong> <code>nlapiYieldScript</code> and <code>nlapiSetRecoveryPoint</code> have no 2.1 API. Map/reduce scripts handle yielding for you.</li>
        <li><strong>Subrecords.</strong> In 2.1 a subrecord is a <code>record.Record</code> object, and scripting subrecords works differently from 1.0.</li>
        <li><strong>Old and new record in user events.</strong> Use <code>context.oldRecord</code> and <code>context.newRecord</code>.</li>
      </ul>

      <H2>Before you start converting</H2>
      <p>
        First find out which scripts still run on 1.0. Our guide to <Link href="/blogs/find-scripts-not-on-suitescript-2-1" className={linkClass}>finding scripts that are not on SuiteScript 2.1</Link> shows how. If some scripts are on 2.0, read <Link href="/blogs/suitescript-2-0-vs-2-1" className={linkClass}>SuiteScript 2.0 vs 2.1</Link>: those need a smaller change.
      </p>
    </ArticleLayout>
  );
}
