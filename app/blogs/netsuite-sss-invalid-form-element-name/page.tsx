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

const post = getBlogPost("netsuite-sss-invalid-form-element-name");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERROR_CODES = `${ORACLE}/section_N3539978.html`;
const ADD_FIELD = `${ORACLE}/section_4337905245.html`;
const ADD_SUBLIST = `${ORACLE}/section_4339569512.html`;
const SUBLIST_ADD_FIELD = `${ORACLE}/section_456415649413.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const idRules = [
  ["custpage_ship_notes", "Works", "Lowercase, custpage prefix, underscores"],
  ["ship_notes", "Fails on an existing record", "No custpage prefix"],
  ["custpage_ShipNotes", "Fails", "Capital letters"],
  ["custpage ship notes", "Fails", "Spaces"],
  ["custpage-ship-notes", "Fails", "Hyphens are not letters, digits or underscores"],
  ["custpage_notes (used twice)", "Fails", "Not unique on the form"],
];

const wrongCode = `// beforeLoad on a sales order: fails
form.addField({
  id: 'Ship Notes',          // spaces and capitals, no prefix
  type: serverWidget.FieldType.TEXT,
  label: 'Ship notes'
});`;

const rightCode = `// beforeLoad on a sales order: works
form.addField({
  id: 'custpage_ship_notes',
  type: serverWidget.FieldType.TEXT,
  label: 'Ship notes'
});

const lines = form.addSublist({
  id: 'custpage_lines',
  type: serverWidget.SublistType.LIST,
  label: 'Lines'
});
lines.addField({ id: 'custpage_line_qty', type: serverWidget.FieldType.INTEGER, label: 'Qty' });`;

const faqs = [
  {
    question: "What does SSS_INVALID_FORM_ELEMENT_NAME mean?",
    answer:
      "A script tried to add a field, sublist or other form element with an ID NetSuite will not accept. Oracle's message says the name must be prefixed with custpage, unique, and cannot contain non-alphanumeric characters.",
  },
  {
    question: "Why does a NetSuite field ID need the custpage prefix?",
    answer:
      "Oracle's Form.addField and Form.addSublist pages say the ID must include the custpage prefix when you add the element to an existing page, such as a record form in a user event beforeLoad. The prefix keeps script-added fields apart from the record's own fields.",
  },
  {
    question: "Can a custpage field ID contain underscores?",
    answer:
      "Yes. Oracle's own examples are custpage_purchasedetails and custpage_purchase_details. Use lowercase letters, digits and underscores, with no spaces.",
  },
  {
    question: "Are custpage fields saved on the record?",
    answer:
      "No. A field added with addField exists only on the page. To keep the value, copy it to a real custom field in a script, or create a custom field in NetSuite instead.",
  },
];

export default function InvalidFormElementNamePost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Suitelet or form script failing?"
      ctaText="Send us the error and the script. We fix the form and check the rest of the script while we are there."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_INVALID_FORM_ELEMENT_NAME</code> means a script added a field, sublist or other form element with an ID NetSuite will not accept. Use an ID that starts with <code>custpage</code>, is all lowercase, has no spaces or symbols other than underscores, and is not used twice on the form, for example <code>custpage_ship_notes</code>.
      </p>

      <H2>What Oracle&apos;s message says</H2>
      <p>
        From Oracle&apos;s <a href={ERROR_CODES} className={linkClass}>error code list</a>: &quot;You have entered an invalid form element name. It must be prefixed with &apos;custpage&apos;, unique, and cannot contain any non-alphanumeric characters to be added to the form or sublist.&quot;
      </p>
      <p>
        You see it in Suitelets and in user event scripts that change a form in <code>beforeLoad</code>, the places where <code>serverWidget</code> methods such as <code>addField</code> and <code>addSublist</code> run.
      </p>

      <H2>The ID rules</H2>
      <p>
        Oracle&apos;s <a href={ADD_FIELD} className={linkClass}>Form.addField</a> reference says the ID must be lowercase, contain no spaces, and include the <code>custpage</code> prefix when you add the field to an existing page. Its examples are <code>custpage_purchasedetails</code> and <code>custpage_purchase_details</code>. <a href={ADD_SUBLIST} className={linkClass}>Form.addSublist</a> has the same prefix rule for sublists, and <a href={SUBLIST_ADD_FIELD} className={linkClass}>Sublist.addField</a> requires lowercase IDs with no spaces.
      </p>
      <DataTable
        label="Form element IDs that work and fail"
        headers={["ID", "Result", "Why"]}
        rows={idRules}
        cardsOnPhone
      />

      <H2>What to check</H2>
      <Diagram
        name="netsuite-sss-invalid-form-element-name-fix"
        alt="SSS_INVALID_FORM_ELEMENT_NAME: what to check. If the ID does not start with custpage, add the prefix. If the ID has capitals, spaces or symbols, use lowercase letters, digits and underscores. If two fields or sublists share an ID, give every element its own ID. If the ID is built from a variable, log it before addField. If it works in a Suitelet but not in beforeLoad, the custpage prefix is required on an existing record."
        caption="What to check for SSS_INVALID_FORM_ELEMENT_NAME. Based on Oracle's Form.addField and Form.addSublist pages."
        desktop={{ width: 800, height: 599 }}
        mobile={{ width: 360, height: 1154 }}
      />

      <H2>Before and after</H2>
      <pre className={codeClass} tabIndex={0} aria-label="A form field ID that fails">
        <code>{wrongCode}</code>
      </pre>
      <pre className={codeClass} tabIndex={0} aria-label="Form field and sublist IDs that work">
        <code>{rightCode}</code>
      </pre>

      <H2>IDs built in a loop</H2>
      <p>
        When IDs come from data, such as one field per warehouse, the value often has capitals, spaces or hyphens, or the same name appears twice. Clean it first: make it lowercase, replace anything that is not a letter or digit with an underscore, add <code>custpage_</code>, and add a counter if the same ID could come up twice. Log the final ID before calling <code>addField</code>.
      </p>

      <H2>Remember: custpage fields are not saved</H2>
      <p>
        A field added this way lives only on the page. If users expect the value to stay on the record, it needs a real custom field, or a script that copies the value when the record is saved.
      </p>

      <H2>Related SuiteScript errors</H2>
      <ul className="[overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-sss-invalid-ui-object-type" className={linkClass}>SSS_INVALID_UI_OBJECT_TYPE</Link>: a method used on the wrong kind of field, such as insertSelectOption.</li>
        <li><Link href="/blogs/netsuite-sss-missing-reqd-argument" className={linkClass}>SSS_MISSING_REQD_ARGUMENT</Link>: a call is missing a value it needs.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-sublist-operation" className={linkClass}>SSS_INVALID_SUBLIST_OPERATION</Link>: a sublist line does not exist or cannot be changed.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link> we have written about.</li>
      </ul>
    </ArticleLayout>
  );
}
