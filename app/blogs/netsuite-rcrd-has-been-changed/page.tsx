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

const post = getBlogPost("netsuite-rcrd-has-been-changed");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const SUBMIT_FIELDS = `${ORACLE}/section_4267283788.html`;
const AFTER_SUBMIT = `${ORACLE}/section_4407992281.html`;
const WORKFLOW_AFTER = `${ORACLE}/section_4103739018.html`;
const SCRIPTED_RECORDS = `${ORACLE}/chapter_N2936246.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const causesTable = [
  ["A script loads a record, then saves it much later", "Someone else saved it in between"],
  ["An afterSubmit script loads and saves the same record", "Its save can collide with other scripts, workflows or users"],
  ["A workflow action on after record submit", "The workflow saves the record again after the first save"],
  ["Map/reduce or parallel jobs update one record", "Two tasks save the same record at the same moment"],
  ["An integration sends several updates at once", "Parallel calls collide on the same record"],
];

const submitFieldsCode = `// Instead of load, change, save:
record.submitFields({
  type: record.Type.SALES_ORDER,
  id: soId,
  values: { memo: 'Sent to warehouse', custbody_wms_status: 2 },
});`;

const retryCode = `function saveWithRetry(type, id, applyChanges) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    const rec = record.load({ type, id });
    applyChanges(rec);
    try {
      return rec.save();
    } catch (e) {
      if (e.name !== 'RCRD_HAS_BEEN_CHANGED' || attempt === 3) throw e;
      log.audit('Record changed, reloading', type + ' ' + id);
    }
  }
}`;

const faqs = [
  {
    question: "What does RCRD_HAS_BEEN_CHANGED mean?",
    answer:
      "“Record has been changed.” Your script loaded a record, and before it saved, something else saved the same record. NetSuite stops the second save so it does not overwrite the first change.",
  },
  {
    question: "Does record.submitFields avoid this error?",
    answer:
      "It helps for body fields. Oracle says submitFields updates fields without loading or submitting the record, so there is no gap between a load and a save. It only works for body fields that support inline editing, not sublist lines or subrecords.",
  },
  {
    question: "Why does it happen in an afterSubmit script?",
    answer:
      "In afterSubmit, the record is already saved and read only, so a script that changes it must load and save it again. That second save can collide with other scripts, workflows or users. Set the value in beforeSubmit when you can.",
  },
  {
    question: "Is it safe to retry?",
    answer:
      "Yes, if the retry reloads the record and applies the change again. Never save the old copy again. Limit the tries, and log each one so you can see how often it happens.",
  },
  {
    question: "How do I find what changed the record?",
    answer:
      "Open the record's System Notes to see who or what changed it just before your save. Then check the scripts and workflows on that record type under Customization > Scripting > Scripted Records.",
  },
];

export default function RcrdHasBeenChangedPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Scripts failing with Record has been changed?"
      ctaText="Send us the error, the record type and the scripts or workflows on it. We find which saves collide and change the design so they stop."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">RCRD_HAS_BEEN_CHANGED</code> (&quot;Record has been changed&quot;) means another user, script, workflow or integration saved the record after your script loaded it. Use <code>record.submitFields</code> for body fields, move changes from afterSubmit to beforeSubmit where you can, and when a collision is still possible, reload the record and try again.
      </p>

      <Diagram
        name="rcrd-has-been-changed-fixes"
        alt="RCRD_HAS_BEEN_CHANGED: what to do. Only body fields change: use record.submitFields instead of load and save. An afterSubmit script saves the record again: set the value in beforeSubmit if you can. Map/reduce updates one record many times: group the work so one task saves each record. Users and scripts save at the same time: catch the error, reload, apply again, save. You do not know who changed it: check System Notes and Scripted Records."
        caption="Two saves on one record, one of them loses. Based on Oracle's N/record, user event and workflow pages."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1165 }}
      />

      <H2>What the error means</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error list</a> gives the message as &quot;Record has been changed&quot;. A script loads a record, changes it and saves it. If anything else saved the same record in between, NetSuite rejects the second save, so it does not quietly undo the first change. The record itself is fine; your save lost the race.
      </p>
      <p>
        If you see this error in Celigo, the causes on the integration side are different. See <Link href="/blogs/celigo-record-has-been-changed" className={linkClass}>Celigo &quot;Record has been changed&quot;</Link>.
      </p>

      <H2>Common causes in SuiteScript</H2>
      <DataTable
        label="Common causes of RCRD_HAS_BEEN_CHANGED in SuiteScript"
        headers={["Cause", "Why it collides"]}
        rows={causesTable}
      />

      <H2>Fix 1: use submitFields for body fields</H2>
      <p>
        Oracle describes <a href={SUBMIT_FIELDS} className={linkClass}>record.submitFields</a> as a way to update body fields without loading or submitting the record. With no load, there is no gap for another save to slip into. Oracle&apos;s governance figures also make it cheaper: 10 units for a transaction, against 10 to load and 20 to save.
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that updates sales order body fields with record.submitFields">
        <code>{submitFieldsCode}</code>
      </pre>
      <p>
        The limits: Oracle says it works for body fields that support inline editing, and for select and multi-select fields. It does not work for sublist lines or subrecords such as addresses. For those you still need a load and a save.
      </p>

      <H2>Fix 2: change the record before it is saved</H2>
      <p>
        In <a href={AFTER_SUBMIT} className={linkClass}>afterSubmit</a>, the record has been saved and is read only. A script that changes it there must load it and save it again, which is a second save that can collide. If the value does not depend on something that exists only after the save, such as the new record&apos;s ID, set it in beforeSubmit instead, so it goes into the original save.
      </p>
      <p>
        Workflows do the same. Oracle says that for an action on the after record submit trigger, NetSuite <a href={WORKFLOW_AFTER} className={linkClass}>reloads the record, runs the action and saves it again</a> if the action changed it. A workflow like that and an afterSubmit script on the same record are a common pair behind this error.
      </p>

      <H2>Fix 3: do not update one record from parallel tasks</H2>
      <p>
        In a map/reduce script, the map and reduce stages run in parallel. If several map tasks each save the same sales order, they collide. Write the record ID as the key in the map stage, so all changes for one record reach the same reduce task and it saves once.
      </p>
      <p>
        The same idea applies to integrations: send updates for one record one at a time, not in parallel.
      </p>

      <H2>Fix 4: reload and retry</H2>
      <p>
        When users, scripts and integrations all touch busy records like sales orders, a collision can still happen. Catch this one error, reload the record and apply your change again:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that reloads a record and saves again when RCRD_HAS_BEEN_CHANGED is thrown">
        <code>{retryCode}</code>
      </pre>
      <p>
        Always reload before trying again. Saving the old copy a second time fails the same way, and if it worked it would overwrite the other change.
      </p>

      <H2>How to find what changed the record</H2>
      <ol className="list-decimal pl-6 space-y-2">
        <li>Open the record&apos;s <strong>System Notes</strong> and look at the changes just before the time of your error. They show which user or script saved it.</li>
        <li>Go to Customization &gt; Scripting &gt; <a href={SCRIPTED_RECORDS} className={linkClass}>Scripted Records</a>, open the record type and list its user event scripts and workflows.</li>
        <li>Check the execution logs of those scripts at the same time.</li>
      </ol>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><Link href="/blogs/netsuite-rcrd-locked-by-wf" className={linkClass}>RCRD_LOCKED_BY_WF</Link>: a workflow has locked the record.</li>
        <li><Link href="/blogs/celigo-record-has-been-changed" className={linkClass}>Celigo Record has been changed</Link>: the same error from Celigo flows.</li>
        <li><Link href="/blogs/netsuite-sss-usage-limit-exceeded" className={linkClass}>SSS_USAGE_LIMIT_EXCEEDED</Link>: retries and loads used up the script&apos;s units.</li>
      </ul>
    </ArticleLayout>
  );
}
