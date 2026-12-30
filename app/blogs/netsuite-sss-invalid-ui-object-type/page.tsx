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

const post = getBlogPost("netsuite-sss-invalid-ui-object-type");

export const metadata = getPostMetadata(post);

const ORACLE = "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help";
const INSERT_OPTION = `${ORACLE}/section_4779675098.html`;
const REMOVE_OPTION = `${ORACLE}/section_4780315055.html`;
const ERROR_TYPE = `${ORACLE}/section_159469488562.html`;
const ERRORS = `${ORACLE}/section_N3539978.html`;

const codeClass =
  "overflow-x-auto rounded-xl bg-[#0F3D3E] text-[#E2F3F1] p-5 text-[14px] leading-relaxed";

const rules = [
  ["Field type", "Select or multiselect only"],
  ["Field ID", "Must start with custpage"],
  ["Where the field was added", "A Suitelet or a beforeLoad user event script"],
  ["Script type", "Client scripts (N/currentRecord)"],
];

const serverCode = `/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(['N/ui/serverWidget'], (serverWidget) => {
  const beforeLoad = (context) => {
    if (context.type !== context.UserEventType.CREATE &&
        context.type !== context.UserEventType.EDIT) return;

    // Our own select field, so its options can be changed
    const shipField = context.form.addField({
      id: 'custpage_ship_method',
      type: serverWidget.FieldType.SELECT,
      label: 'Delivery option'
    });
    shipField.addSelectOption({ value: '', text: '' });
    shipField.addSelectOption({ value: 'std', text: 'Standard' });
    shipField.addSelectOption({ value: 'exp', text: 'Express' });
  };

  return { beforeLoad };
});`;

const clientCode = `// Client script: works, because the field was added by the beforeLoad above
const field = currentRecord.get().getField({ fieldId: 'custpage_ship_method' });
field.removeSelectOption({ value: 'exp' });     // remove one option
field.insertSelectOption({ value: 'nd', text: 'Next day' });

// Throws SSS_INVALID_UI_OBJECT_TYPE: a standard field, not a custpage field
currentRecord.get().getField({ fieldId: 'shipmethod' })
  .insertSelectOption({ value: '99', text: 'Courier' });`;

const faqs = [
  {
    question: "What does SSS_INVALID_UI_OBJECT_TYPE mean?",
    answer:
      "The script called a method on a field or other UI object that does not support it. Oracle's error list gives the message “That operation is not supported for this type of UI object: {1}. It is only supported for type: {2}.” The two values name the object you used and the type the method needs.",
  },
  {
    question: "Why does insertSelectOption throw SSS_INVALID_UI_OBJECT_TYPE?",
    answer:
      "Oracle's insertSelectOption and removeSelectOption pages say the methods work only on select and multiselect fields that were added by a Suitelet or a beforeLoad user event, whose IDs start with custpage. Calling them on a standard or custom body field throws this error.",
  },
  {
    question: "Can I add options to a standard NetSuite select field?",
    answer:
      "Not with these methods. A common way round it is to hide the standard field, add your own custpage select field with the options you want, and copy the chosen value into the standard field before the record is saved.",
  },
  {
    question: "Can I use these methods on a custom field I created in the UI?",
    answer:
      "No. A custom field you create under Customization has an ID such as custbody_ or custcol_, not custpage. Its options come from its list or record type. Change the list, or use a custpage field added by script.",
  },
  {
    question: "Does the same rule apply on the server?",
    answer:
      "On the server you add options while you build the field with serverWidget, using Field.addSelectOption on a field you added to the form. Add every option you need there, then change them in the client script if the choice depends on what the user enters.",
  },
];

export default function SssInvalidUiObjectTypePost() {
  return (
    <ArticleLayout
      post={post}
      faqs={faqs}
      ctaTitle="Need dynamic dropdowns on your forms?"
      ctaText="Tell us which field should change and when. We build the custpage field, the client script and the save logic, and test them on your forms."
      ctaButton="Discuss your form"
      service={{
        href: "/services/suitescript-development",
        label: "SuiteScript development",
      }}
    >
      <p className="bg-[#EEF7F6] rounded-xl p-6">
        <strong>Short answer:</strong> <code className="[overflow-wrap:anywhere]">SSS_INVALID_UI_OBJECT_TYPE</code> means a script used a method on the wrong kind of field. Most often it is <code>insertSelectOption</code> or <code>removeSelectOption</code> on a standard or custom field. Oracle says these work only on select fields whose IDs start with <code>custpage</code>, added by a Suitelet or a beforeLoad user event. Add your own custpage field and use that.
      </p>

      <Diagram
        name="sss-invalid-ui-object-type-fixes"
        alt="SSS_INVALID_UI_OBJECT_TYPE: check the field first. The field ID does not start with custpage: add your own custpage select field instead. The field is a text or other non-select field: use the method for that field type. You want new options on a standard field: hide it, add a custpage field, copy the value on save. The custpage field was added somewhere else: add it in a Suitelet or beforeLoad user event. The script is not a client script: use serverWidget addSelectOption on the server."
        caption="Only fields your script added can change their options. Based on Oracle's Field.insertSelectOption page."
        desktop={{ width: 800, height: 644 }}
        mobile={{ width: 360, height: 1199 }}
      />

      <H2>What Oracle says about SSS_INVALID_UI_OBJECT_TYPE</H2>
      <p>
        Oracle&apos;s <a href={ERRORS} className={linkClass}>error status codes</a> list gives the message &quot;That operation is not supported for this type of UI object: &#123;1&#125;. It is only supported for type: &#123;2&#125;.&quot; It is also one of the values in the <a href={ERROR_TYPE} className={linkClass}>error.Type</a> enum. The pages for <a href={INSERT_OPTION} className={linkClass}>Field.insertSelectOption</a> and <a href={REMOVE_OPTION} className={linkClass}>Field.removeSelectOption</a> say when it is thrown: the method was used on the wrong type of field.
      </p>
      <p>Those pages set four rules for the field:</p>
      <DataTable
        label="When insertSelectOption and removeSelectOption work, according to Oracle"
        headers={["Rule", "Requirement"]}
        rows={rules}
      />

      <H2>Step 1: read the two values in the message</H2>
      <p>
        The message names the type of object you used and the type the method supports. If it says the method is only supported for a select field, check which field ID the script passes. A standard field such as <code>shipmethod</code>, or a custom field such as <code>custbody_region</code>, will not work.
      </p>

      <H2>Step 2: add your own custpage field</H2>
      <p>
        Add the field in a beforeLoad user event (or a Suitelet) with the options you need:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="beforeLoad user event that adds a custpage select field with options">
        <code>{serverCode}</code>
      </pre>

      <H2>Step 3: change the options in the client script</H2>
      <p>
        Now the client script can add and remove options on that field. The last call in this example shows the mistake that throws the error:
      </p>
      <pre className={codeClass} tabIndex={0} aria-label="Client script that changes options on a custpage field, and the call on a standard field that throws SSS_INVALID_UI_OBJECT_TYPE">
        <code>{clientCode}</code>
      </pre>
      <p>
        Oracle&apos;s removeSelectOption page notes that passing <code>value: null</code> removes all options from the list.
      </p>

      <H2>Step 4: save the value where it belongs</H2>
      <p>
        A custpage field is not stored on the record. If the choice must be kept, copy it to a real field before the save: in the client script&apos;s saveRecord, or in a beforeSubmit user event. If you replaced a standard field, hide the standard one on the form so users see only one.
      </p>

      <H2>Similar errors</H2>
      <ul className="list-disc pl-6 space-y-2 [overflow-wrap:anywhere]">
        <li><Link href="/blogs/netsuite-sss-invalid-form-element-name" className={linkClass}>SSS_INVALID_FORM_ELEMENT_NAME</Link>: the custpage field ID is not valid.</li>
        <li><Link href="/blogs/netsuite-sss-invalid-api-usage" className={linkClass}>SSS_INVALID_API_USAGE</Link>: a record method used in the wrong order or mode.</li>
        <li><Link href="/blogs/netsuite-invalid-fld-value" className={linkClass}>INVALID_FLD_VALUE</Link>: the value saved to the real field is not accepted.</li>
        <li><Link href="/blogs/netsuite-error-codes" className={linkClass}>All NetSuite error codes</Link>, with a search box.</li>
      </ul>
    </ArticleLayout>
  );
}
