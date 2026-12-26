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

const post = getBlogPost("netsuite-please-enter-values-for");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const ERRORS = `${ORACLE}/section_N3539978.html`;
const RECORD_SAVE = `${ORACLE}/section_4267286323.html`;
const CSV_GENERAL = `${ORACLE}/section_4568642498.html`;
const CSV_TYPE = `${ORACLE}/section_1534428607.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const causesTable = [
  ["The script never sets the field", "A required field, such as Subsidiary, left out of record.create"],
  ["The field is sourced in the UI", "In the UI, picking a customer fills other fields; in a standard-mode script that may not happen before save"],
  ["A custom form makes it required", "The field is required on the form the script uses, not on the form people use"],
  ["The value is set, but empty", "The source data had a blank or null value"],
  ["A sublist line is missing a value", "For example, an item line without the field the line needs"],
];

const createCode = `const customer = record.create({
  type: record.Type.CUSTOMER,
  isDynamic: true,
});

customer.setValue({ fieldId: 'companyname', value: data.company });
customer.setValue({ fieldId: 'subsidiary', value: subsidiaryId });
customer.setValue({ fieldId: 'email', value: data.email });

const id = customer.save();`;

const formCode = `// Use a known form, so the required fields are predictable
const so = record.create({
  type: record.Type.SALES_ORDER,
  isDynamic: true,
});
so.setValue({ fieldId: 'customform', value: SALES_ORDER_FORM_ID });`;

const faqs = [
  {
    question: "What does “Please enter value(s) for” mean in NetSuite?",
    answer:
      "NetSuite stopped the save because one or more required fields are empty. The fields are listed after the colon, for example “Please enter value(s) for: Company Name, Subsidiary”. Scripts and integrations often show it with the code USER_ERROR.",
  },
  {
    question: "Why does a field work in the UI but fail in a script?",
    answer:
      "In the UI, NetSuite fills some fields for you when you pick another value, which is called sourcing. Oracle notes that in standard mode, sourced values are only available after you submit and load the record. Set the field yourself, create the record in dynamic mode, or use enableSourcing on save.",
  },
  {
    question: "Should I use ignoreMandatoryFields?",
    answer:
      "Only with care. Oracle says it skips fields required through customization and company preferences, and advises using it mostly in scheduled scripts rather than user event scripts, so users do not bypass rules set on forms. It is better to set the missing value.",
  },
  {
    question: "How do I fix it in a CSV import?",
    answer:
      "Map a column to the field named in the message, or give the field a default value on the Field Mapping page. Oracle documents examples such as “Please enter value(s) for: Type” on related item imports.",
  },
  {
    question: "Why does an integration get this error after we changed a form?",
    answer:
      "Making a field required on a form also affects records created with that form. If the integration does not send the new field, its saves start failing. Send the value, set a default in NetSuite, or have the integration use a form without that rule.",
  },
];

export default function PleaseEnterValuesForPost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Saves failing with Please enter value(s) for?"
      ctaText="Send us the full message and where the record is created. We find why the field is empty and fix the script, form, import or integration."
      ctaButton="Send us the error"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> &quot;Please enter value(s) for: …&quot; means NetSuite would not save the record because the required fields listed after the colon are empty. Set those fields before saving. If the field is filled automatically in the UI, set it yourself in the script or use dynamic mode. In imports and integrations, map the field or give it a default value.
      </p>

      <Diagram
        name="please-enter-values-fixes"
        alt="Please enter value(s) for: where to look. A script creates the record: set every required field before save. The field is filled by sourcing in the UI: set it yourself, or use enableSourcing or dynamic mode. Required only on one custom form: check which form the script uses. A CSV import: map the field, or give it a default value. An integration sync: send the field, or set a default in NetSuite."
        caption="The message lists the empty fields. Based on Oracle's Record.save and CSV import pages."
        desktop={{ width: 800, height: 599 }}
        mobile={{ width: 360, height: 1075 }}
      />

      <H2>Read the field names</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error list</a> shows this message under the code <code>USER_ERROR</code>, with the example &quot;Please enter value(s) for: Company Name, Subsidiary&quot;. The names after the colon are the field labels from the form. Find the matching field IDs, then work out why each one is empty when the record is saved.
      </p>

      <H2>Common causes</H2>
      <DataTable
        label="Common causes of Please enter value(s) for in NetSuite"
        headers={["Cause", "What it looks like"]}
        rows={causesTable}
      />

      <H2>In scripts: set every required field</H2>
      <p>
        When a script creates a record, it must set the same required fields a user would fill in:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that creates a customer with its required fields set">
        <code>{createCode}</code>
      </pre>
      <p>
        Watch for fields that are only filled by sourcing. Oracle&apos;s <a href={RECORD_SAVE} className={linkClass}>Record.save reference</a> says that in standard mode you must submit and then load the record to get sourced values, and that <code>enableSourcing</code> fills dependent fields that are empty. In dynamic mode, values are always sourced. If a field fills itself when you pick a customer in the UI, it may stay empty in a standard-mode script.
      </p>

      <H2>Check which form the script uses</H2>
      <p>
        A custom form can make a field required that is optional elsewhere. If people use one form and the script ends up with another, the script meets rules nobody sees in the UI. Set the form first, right after you create the record, so the rules are the same every time:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Code that creates a sales order with a specific custom form">
        <code>{formCode}</code>
      </pre>

      <H2>About ignoreMandatoryFields</H2>
      <p>
        <code>Record.save</code> has an <code>ignoreMandatoryFields</code> option. Oracle says it skips standard and custom fields required through customization, and fields required through company preferences. Oracle also warns to use it with caution, mostly in scheduled scripts rather than user event scripts, so users do not bypass rules set on forms. Treat it as a last resort, not the fix.
      </p>

      <H2>In CSV imports and integrations</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><strong>CSV imports:</strong> map a column to each field in the message, or set a default value for it on the Field Mapping page. Oracle documents a <a href={CSV_TYPE} className={linkClass}>Please enter value(s) for: Type</a> case on related item imports, and a &quot;Mandatory field missing&quot; error on its <a href={CSV_GENERAL} className={linkClass}>general import errors</a> page.</li>
        <li><strong>Integrations:</strong> check whether the sync sends the field at all, and whether the source has a value for every record. If the field was made required recently, the integration needs updating too. For Celigo flows, see <Link href="/blogs/celigo-netsuite-errors" className={linkClass}>common Celigo NetSuite errors</Link>.</li>
      </ul>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2">
        <li><Link href="/blogs/netsuite-csv-import-errors" className={linkClass}>NetSuite CSV import errors</Link>: the common import messages and their fixes in one place.</li>
        <li><Link href="/blogs/netsuite-sss-missing-reqd-argument" className={linkClass}>SSS_MISSING_REQD_ARGUMENT</Link>: an argument to a SuiteScript method is missing, not a field on the record.</li>
        <li><Link href="/blogs/netsuite-invalid-fld-value" className={linkClass}>INVALID_FLD_VALUE</Link>: the field has a value, but the wrong type or format.</li>
        <li><Link href="/blogs/netsuite-invalid-key-or-ref" className={linkClass}>INVALID_KEY_OR_REF</Link>: a reference field has an ID NetSuite will not accept.</li>
        <li><Link href="/blogs/netsuite-dup-entity" className={linkClass}>DUP_ENTITY</Link>: the customer or other entity already exists.</li>
      </ul>
    </ArticleLayout>
  );
}
