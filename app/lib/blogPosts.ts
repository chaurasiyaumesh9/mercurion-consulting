export type BlogPost = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  /** ISO date, YYYY-MM-DD */
  publishedAt: string;
  /** ISO date of the last real content update, if any */
  updatedAt?: string;
  /** Share image path in /public, 1200x630. Falls back to the site image. */
  shareImage?: string;
};

// Newest first. Adding a post here puts it on /blogs, the homepage and the sitemap.
export const blogPosts: BlogPost[] = [
  {
    slug: "netsuite-suiteql-pagination",
    title: "NetSuite SuiteQL Pagination: Row Limits and How to Page",
    metaTitle: "NetSuite SuiteQL Pagination and Limits | Mercurion",
    description:
      "NetSuite SuiteQL pagination: the 5,000 and 100,000 row limits, runSuiteQLPaged in SuiteScript, REST limit and offset, and larger result sets.",
    publishedAt: "2027-01-02",
    shareImage: "/blog/netsuite-suiteql-pagination-share.webp",
  },
  {
    slug: "netsuite-next-customizations",
    title: "NetSuite Next and Your Customizations: What to Test First",
    metaTitle: "NetSuite Next: Will Customizations Work? | Mercurion",
    description:
      "Oracle expects scripts to keep working in NetSuite Next, with exceptions. Which ones to review, where to test and how to control access.",
    publishedAt: "2027-01-02",
    shareImage: "/blog/netsuite-next-customizations-share.webp",
  },
  {
    slug: "shopify-2027-deadlines-netsuite",
    title: "Shopify 2027 Deadlines: What NetSuite Integrations Must Check",
    metaTitle: "Shopify 2027 Deadlines for NetSuite Users | Mercurion",
    description:
      "Shopify changes token, API version, ID and script tag rules in early 2027. The dates, and what to check in your NetSuite integration.",
    publishedAt: "2027-01-02",
    shareImage: "/blog/shopify-2027-deadlines-netsuite-share.webp",
  },
  {
    slug: "suitescript-1-0-upgrade-same-file",
    title: "Upgrade a SuiteScript 1.0 Script to 2.1 in the Same File",
    metaTitle: "Upgrade SuiteScript 1.0 to 2.1 in the Same File | Mercurion",
    description:
      "NetSuite now lets you upgrade a SuiteScript 1.0 script to 2.1 by replacing the code in its existing file. Options, limits and safe steps.",
    publishedAt: "2027-01-02",
    shareImage: "/blog/suitescript-same-file-upgrade-share.webp",
  },
  {
    slug: "angular-karma-to-vitest-migration",
    title: "Angular Karma to Vitest Migration: Steps and Pitfalls",
    metaTitle: "Angular Karma to Vitest Migration Guide | Mercurion",
    description:
      "Move an Angular app from Karma and Jasmine to Vitest: build system, angular.json changes, the refactor schematic, spies, fakeAsync and CI.",
    publishedAt: "2027-01-02",
    shareImage: "/blog/angular-karma-to-vitest-share.webp",
  },
  {
    slug: "suitecommerce-cookie-consent",
    title: "SuiteCommerce Cookie Consent: Banner and Setup Guide",
    metaTitle: "SuiteCommerce Cookie Consent Setup Guide | Mercurion",
    description:
      "SuiteCommerce has two cookie tools: the standard banner and the SC Cookie Consent extension. How to choose, set up and test each one.",
    publishedAt: "2027-01-02",
    shareImage: "/blog/suitecommerce-cookie-consent-share.webp",
  },
  {
    slug: "netsuite-failed-to-submit-job-request-1",
    title: "FAILED_TO_SUBMIT_JOB_REQUEST_1 in NetSuite: Causes and Fixes",
    metaTitle: "FAILED_TO_SUBMIT_JOB_REQUEST_1: Failed to Submit Job Request",
    description:
      "FAILED_TO_SUBMIT_JOB_REQUEST_1 means NetSuite rejected a script's scheduled or map/reduce submit. Check deployments, status and roles.",
    publishedAt: "2027-01-02",
    shareImage: "/blog/netsuite-failed-to-submit-job-request-1-share.webp",
  },
  {
    slug: "netsuite-sss-author-must-be-employee",
    title: "SSS_AUTHOR_MUST_BE_EMPLOYEE in NetSuite: Causes and Fixes",
    metaTitle: "SSS_AUTHOR_MUST_BE_EMPLOYEE: NetSuite Fix | Mercurion",
    description:
      "SSS_AUTHOR_MUST_BE_EMPLOYEE means the email author in your NetSuite script is not an employee. Causes, fixes and safer email.send code.",
    publishedAt: "2027-01-01",
    shareImage: "/blog/netsuite-sss-author-must-be-employee-share.webp",
  },
  {
    slug: "netsuite-workflow-vs-suitescript",
    title: "NetSuite Workflow vs SuiteScript: When to Use Each",
    metaTitle: "NetSuite Workflow vs SuiteScript: Which to Use | Mercurion",
    description:
      "NetSuite workflow or SuiteScript? Compare what each can do, governance, sublists and integrations, and when to combine them with a workflow action script.",
    publishedAt: "2026-12-31",
    shareImage: "/blog/netsuite-workflow-vs-suitescript-share.webp",
  },
  {
    slug: "netsuite-closed-tran-prd",
    title: "CLOSED_TRAN_PRD in NetSuite: Closed Period Errors and Fixes",
    metaTitle: "CLOSED_TRAN_PRD: NetSuite Closed Period Fix | Mercurion",
    description:
      "CLOSED_TRAN_PRD means a NetSuite save would change a closed period. See locked vs closed periods, the related codes and fixes for scripts and imports.",
    publishedAt: "2026-12-31",
    shareImage: "/blog/netsuite-closed-tran-prd-share.webp",
  },
  {
    slug: "netsuite-sss-memory-usage-exceeded",
    title: "SSS_MEMORY_USAGE_EXCEEDED in NetSuite: Causes and Fixes",
    metaTitle: "SSS_MEMORY_USAGE_EXCEEDED: NetSuite Fix | Mercurion",
    description:
      "SSS_MEMORY_USAGE_EXCEEDED means a NetSuite script held too much data in memory. See the limits Oracle publishes and how to fix searches, files and map/reduce.",
    publishedAt: "2026-12-31",
    shareImage: "/blog/netsuite-sss-memory-usage-exceeded-share.webp",
  },
  {
    slug: "hire-netsuite-integration-developer",
    title: "How to Hire a NetSuite Integration Developer",
    metaTitle: "Hire a NetSuite Integration Developer | Mercurion",
    description:
      "How to hire a NetSuite integration developer: skills each integration needs, connector team or consultancy, 10 questions to ask and the warning signs.",
    publishedAt: "2026-12-31",
  },
  {
    slug: "hire-suitescript-developer",
    title: "How to Hire a SuiteScript Developer: 10 Questions to Ask",
    metaTitle: "Hire a SuiteScript Developer: 10 Questions | Mercurion",
    description:
      "How to hire a SuiteScript developer: which skills each job needs, freelancer or consultancy, 10 questions to ask, warning signs and a small first task.",
    publishedAt: "2026-12-31",
  },
  {
    slug: "netsuite-saved-search-vs-suiteql",
    title: "Saved Search vs SuiteQL in NetSuite: Which to Use",
    metaTitle: "Saved Search vs SuiteQL in NetSuite | Mercurion",
    description:
      "Saved search or SuiteQL in SuiteScript? Oracle's result limits, data sources and governance side by side, the same query both ways, and when to use each.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-saved-search-vs-suiteql-share.webp",
  },
  {
    slug: "suitescript-client-vs-user-event-script",
    title: "Client Script vs User Event Script in NetSuite",
    metaTitle: "Client Script vs User Event Script in NetSuite | Mercurion",
    description:
      "Client script or user event script in SuiteScript 2.1? Where each runs, Oracle's entry points and limits side by side, and when to use both for one rule.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/suitescript-client-vs-user-event-script-share.webp",
  },
  {
    slug: "suitescript-map-reduce-vs-scheduled-script",
    title: "Map/Reduce vs Scheduled Script in NetSuite: Which to Use",
    metaTitle: "Map/Reduce vs Scheduled Script in NetSuite | Mercurion",
    description:
      "Map/reduce or scheduled script in SuiteScript 2.1? Oracle's limits side by side, how yielding and stages work, and a simple rule for choosing.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/suitescript-map-reduce-vs-scheduled-script-share.webp",
  },
  {
    slug: "netsuite-session-timed-out",
    title: "SESSION_TIMED_OUT in NetSuite: Why the Session Ended",
    metaTitle: "SESSION_TIMED_OUT in NetSuite: Session Fixes | Mercurion",
    description:
      "Fix NetSuite SESSION_TIMED_OUT: SOAP session timeouts from Oracle (20 idle, 60 total), session cookies, safe retries, and moving to sessionless auth.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-session-timed-out-share.webp",
  },
  {
    slug: "netsuite-feature-disabled",
    title: "FEATURE_DISABLED in NetSuite: Feature Not Enabled",
    metaTitle: "FEATURE_DISABLED in NetSuite: What to Do | Mercurion",
    description:
      "Fix NetSuite FEATURE_DISABLED: enable the feature in Setup > Company > Enable Features, compare accounts, or check runtime.isFeatureInEffect in scripts.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-feature-disabled-share.webp",
  },
  {
    slug: "netsuite-invalid-acct-typ",
    title: "INVALID_ACCT_TYP in NetSuite: Account Type Errors",
    metaTitle: "INVALID_ACCT_TYP in NetSuite: Account Types | Mercurion",
    description:
      "Fix NetSuite INVALID_ACCT_TYP: invalid account type, no account of type, parent with a different type, and why A/R or A/P types can't be changed.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-invalid-acct-typ-share.webp",
  },
  {
    slug: "netsuite-dup-rcrd",
    title: "DUP_RCRD in NetSuite: Record Already Exists or Matched Twice",
    metaTitle: "DUP_RCRD in NetSuite: Duplicate Record Fixes | Mercurion",
    description:
      "Fix NetSuite DUP_RCRD: \"already exists with that name\" and \"Matched more than one record\". Match on internal ID, external ID or entity ID, and upsert.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-dup-rcrd-share.webp",
  },
  {
    slug: "netsuite-exceeded-max-field-length",
    title: "EXCEEDED_MAX_FIELD_LENGTH in NetSuite: Value Too Long",
    metaTitle: "EXCEEDED_MAX_FIELD_LENGTH in NetSuite | Mercurion",
    description:
      "Fix NetSuite EXCEEDED_MAX_FIELD_LENGTH: the 35-character address line limit for labels, custom field limits from Oracle, and truncating in imports.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-exceeded-max-field-length-share.webp",
  },
  {
    slug: "netsuite-bin-item-unavailbl",
    title: "BIN_ITEM_UNAVAILBL: Bin Not Available for the Item",
    metaTitle: "BIN_ITEM_UNAVAILBL in NetSuite: Bin Errors | Mercurion",
    description:
      "Fix NetSuite BIN_ITEM_UNAVAILBL, \"bins are not available for the specified item\": associate the bin, check the location, and send the right bin ID.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-bin-item-unavailbl-share.webp",
  },
  {
    slug: "netsuite-trans-unbalncd",
    title: "TRANS_UNBALNCD in NetSuite: Transaction Not in Balance",
    metaTitle: "TRANS_UNBALNCD in NetSuite: Not in Balance | Mercurion",
    description:
      "Fix NetSuite TRANS_UNBALNCD: round line amounts to the currency precision, balance journal entry debits and credits, and check tax lines from connectors.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-trans-unbalncd-share.webp",
  },
  {
    slug: "netsuite-invalid-amt",
    title: "INVALID_AMT: Amount Applied Greater Than Total Payments",
    metaTitle: "INVALID_AMT in NetSuite: Amount Applied Error | Mercurion",
    description:
      "Fix NetSuite INVALID_AMT, \"Amount applied greater than total payments and credits\": apply payments only up to the amount due, and read the card messages.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-invalid-amt-share.webp",
  },
  {
    slug: "netsuite-cant-create-ship-label",
    title: "CANT_CREATE_SHIP_LABEL in NetSuite: Shipping Label Errors",
    metaTitle: "CANT_CREATE_SHIP_LABEL in NetSuite: Fixes | Mercurion",
    description:
      "Fix NetSuite CANT_CREATE_SHIP_LABEL: the 28 Oracle messages grouped by missing Ship To or Ship From field, package weight, carrier registration and setup.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-cant-create-ship-label-share.webp",
  },
  {
    slug: "netsuite-transaction-subsidiary-not-valid",
    title: "Transaction Subsidiary Is Not Valid for Item in NetSuite",
    metaTitle: "NetSuite: Transaction Subsidiary Not Valid | Mercurion",
    description:
      "Fix \"Transaction subsidiary is not valid for item\" and the INVALID_TRANS_SUB_ITEM, LOC, ACCT, DEPT, CLASS and ENTITY codes: share the record or pick another.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-transaction-subsidiary-not-valid-share.webp",
  },
  {
    slug: "netsuite-invalid-sub",
    title: "INVALID_SUB in NetSuite: Subsidiary Restriction Errors",
    metaTitle: "INVALID_SUB in NetSuite: Subsidiary Errors | Mercurion",
    description:
      "Fix NetSuite INVALID_SUB: subsidiary restrictions incompatible with the account, bank account mismatch, single subsidiary only, and kit member subsidiaries.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-invalid-sub-share.webp",
  },
  {
    slug: "netsuite-user-error",
    title: "USER_ERROR in NetSuite: What It Means and How to Fix It",
    metaTitle: "USER_ERROR in NetSuite: What It Means | Mercurion",
    description:
      "USER_ERROR in NetSuite is a general code: how to read the real message in REST, SOAP and scripts, the 429 concurrency case, and errors from workflows.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-user-error-share.webp",
  },
  {
    slug: "netsuite-unique-cust-id-reqd",
    title: "UNIQUE_CUST_ID_REQD in NetSuite: Stop Duplicate Customers",
    metaTitle: "UNIQUE_CUST_ID_REQD in NetSuite: Fix | Mercurion",
    description:
      "Fix UNIQUE_CUST_ID_REQD (a customer record with this ID already exists) in NetSuite integrations and imports: match on external ID and auto-numbering.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-unique-cust-id-reqd-share.webp",
  },
  {
    slug: "netsuite-record-cannot-be-deleted",
    title: "NetSuite Record Cannot Be Deleted: CANT_DELETE Errors",
    metaTitle: "NetSuite Record Cannot Be Deleted: Fixes | Mercurion",
    description:
      "Why a NetSuite record cannot be deleted: the common CANT_DELETE error codes and Oracle's messages, how to find what depends on it, and when to go inactive.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-record-cannot-be-deleted-share.webp",
  },
  {
    slug: "netsuite-invalid-script-deployment-id",
    title: "INVALID_SCRIPT_DEPLOYMENT_ID_1 in NetSuite: Fixes",
    metaTitle: "INVALID_SCRIPT_DEPLOYMENT_ID_1 in NetSuite | Mercurion",
    description:
      "Fix INVALID_SCRIPT_DEPLOYMENT_ID_1 and SSS_INVALID_SCRIPT_ID_1 in https.requestRestlet and requestSuitelet: pass the right script and deployment IDs.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-invalid-script-deployment-id-share.webp",
  },
  {
    slug: "netsuite-sss-authorization-header-not-allowed",
    title: "SSS_AUTHORIZATION_HEADER_NOT_ALLOWED in NetSuite: Fixes",
    metaTitle: "SSS_AUTHORIZATION_HEADER_NOT_ALLOWED: Fix | Mercurion",
    description:
      "Fix SSS_AUTHORIZATION_HEADER_NOT_ALLOWED in https.requestRestlet and requestSuitelet: NetSuite adds the auth itself. When to use https.request instead.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-sss-authorization-header-not-allowed-share.webp",
  },
  {
    slug: "netsuite-sss-unknown-host",
    title: "SSS_UNKNOWN_HOST in NetSuite: Causes and Fixes",
    metaTitle: "SSS_UNKNOWN_HOST in NetSuite: Causes and Fixes | Mercurion",
    description:
      "Fix SSS_UNKNOWN_HOST in SuiteScript https calls: typos in the host, localhost and internal servers, URLs built from settings, and domains that do not resolve.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-sss-unknown-host-share.webp",
  },
  {
    slug: "netsuite-sss-request-loop-detected",
    title: "SSS_REQUEST_LOOP_DETECTED in NetSuite: Causes and Fixes",
    metaTitle: "SSS_REQUEST_LOOP_DETECTED in NetSuite: Fixes | Mercurion",
    description:
      "Fix SSS_REQUEST_LOOP_DETECTED in SuiteScript: find the user event and RESTlet calling each other over HTTPS, and break the loop with a context check.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-sss-request-loop-detected-share.webp",
  },
  {
    slug: "netsuite-sss-invalid-ui-object-type",
    title: "SSS_INVALID_UI_OBJECT_TYPE in NetSuite: Causes and Fixes",
    metaTitle: "SSS_INVALID_UI_OBJECT_TYPE in NetSuite: Fixes | Mercurion",
    description:
      "Fix SSS_INVALID_UI_OBJECT_TYPE in SuiteScript: why insertSelectOption fails on standard fields, and how to use a custpage select field instead.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-sss-invalid-ui-object-type-share.webp",
  },
  {
    slug: "netsuite-sss-invalid-srch-filter-join",
    title: "SSS_INVALID_SRCH_FILTER_JOIN in NetSuite: Causes and Fixes",
    metaTitle: "SSS_INVALID_SRCH_FILTER_JOIN: Fixes | Mercurion",
    description:
      "Fix SSS_INVALID_SRCH_FILTER_JOIN in SuiteScript: find valid join IDs in the Records Browser, set join and name correctly, and use filter expressions.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-sss-invalid-srch-filter-join-share.webp",
  },
  {
    slug: "netsuite-sss-request-time-exceeded",
    title: "SSS_REQUEST_TIME_EXCEEDED in NetSuite: Causes and Fixes",
    metaTitle: "SSS_REQUEST_TIME_EXCEEDED in NetSuite: Fixes | Mercurion",
    description:
      "Fix SSS_REQUEST_TIME_EXCEEDED in SuiteScript: Oracle's 5-second connect and 45-second request limits, slow APIs, big payloads and safe retries.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-sss-request-time-exceeded-share.webp",
  },
  {
    slug: "netsuite-sss-invalid-srch-operator",
    title: "SSS_INVALID_SRCH_OPERATOR in NetSuite: Causes and Fixes",
    metaTitle: "SSS_INVALID_SRCH_OPERATOR in NetSuite: Fixes | Mercurion",
    description:
      "Fix SSS_INVALID_SRCH_OPERATOR in SuiteScript: which search operators each field type supports, from Oracle's table, and the usual anyof mistakes.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-sss-invalid-srch-operator-share.webp",
  },
  {
    slug: "netsuite-sss-file-content-size-exceeded",
    title: "SSS_FILE_CONTENT_SIZE_EXCEEDED in NetSuite: Fixes",
    metaTitle: "SSS_FILE_CONTENT_SIZE_EXCEEDED: 10 MB Fix | Mercurion",
    description:
      "Fix SSS_FILE_CONTENT_SIZE_EXCEEDED in SuiteScript: the 10 MB N/file limit, reading big CSVs with lines.iterator and writing them with appendLine.",
    publishedAt: "2026-12-30",
    shareImage: "/blog/netsuite-sss-file-content-size-exceeded-share.webp",
  },
  {
    slug: "suitescript-governance-calculator",
    title: "SuiteScript Governance Calculator: Usage Units by API and Script Type",
    metaTitle: "SuiteScript Governance Calculator | Mercurion",
    description:
      "Free SuiteScript governance calculator: add up usage units for your API calls with Oracle's costs, check the script type limit and see how many records fit.",
    publishedAt: "2026-12-29",
    shareImage: "/blog/suitescript-governance-calculator-share.webp",
  },
  {
    slug: "suitescript-1-0-to-2-1-api-map",
    title: "SuiteScript 1.0 to 2.1 API Map: Search Every nlapi and nlobj Call",
    metaTitle: "SuiteScript 1.0 to 2.1 API Map: Search Tool | Mercurion",
    description:
      "Search Oracle's SuiteScript 1.0 to 2.1 API map: find the 2.1 equivalent and module for any nlapi function or nlobj method, and what to use where none exists.",
    publishedAt: "2026-12-29",
    shareImage: "/blog/suitescript-1-0-to-2-1-api-map-share.webp",
  },
  {
    slug: "netsuite-sss-invalid-header",
    title: "SSS_INVALID_HEADER in NetSuite: Causes and Fixes",
    metaTitle: "SSS_INVALID_HEADER in NetSuite: Fixes | Mercurion",
    description:
      "Fix SSS_INVALID_HEADER in SuiteScript: the headers Suitelets cannot set, sendRedirect instead of Location, and header names without underscores.",
    publishedAt: "2026-12-29",
    shareImage: "/blog/netsuite-sss-invalid-header-share.webp",
  },
  {
    slug: "netsuite-invalid-fld-range",
    title: "INVALID_FLD_RANGE in NetSuite: Causes and Fixes",
    metaTitle: "INVALID_FLD_RANGE in NetSuite: Fixes | Mercurion",
    description:
      "Fix INVALID_FLD_RANGE (Value outside of valid min/max range) in NetSuite: find the field's Minimum and Maximum Value, percent field defaults and bad data.",
    publishedAt: "2026-12-29",
    shareImage: "/blog/netsuite-invalid-fld-range-share.webp",
  },
  {
    slug: "netsuite-sss-invalid-srch-column-sum",
    title: "SSS_INVALID_SRCH_COLUMN_SUM in NetSuite: Fixes",
    metaTitle: "SSS_INVALID_SRCH_COLUMN_SUM: Fixes | Mercurion",
    description:
      "Fix SSS_INVALID_SRCH_COLUMN_SUM in SuiteScript: the six search.Summary types, Sum on text fields, grouped searches and reading summary values.",
    publishedAt: "2026-12-29",
    shareImage: "/blog/netsuite-sss-invalid-srch-column-sum-share.webp",
  },
  {
    slug: "netsuite-restlet-vs-rest-web-services",
    title: "RESTlet vs REST Web Services in NetSuite: When to Use Each",
    metaTitle: "NetSuite RESTlet vs REST Web Services | Mercurion",
    description:
      "RESTlet or SuiteTalk REST web services? Compare code, login, SuiteQL, limits and calls per flow, with Oracle's advice on which to use for integrations.",
    publishedAt: "2026-12-29",
    shareImage: "/blog/netsuite-restlet-vs-rest-web-services-share.webp",
  },
  {
    slug: "suitecommerce-vs-shopify-netsuite",
    title: "SuiteCommerce vs Shopify for NetSuite Brands",
    metaTitle: "SuiteCommerce vs Shopify for NetSuite | Mercurion",
    description:
      "SuiteCommerce or Shopify for a NetSuite business? Compare data sync, B2B, customization and stores, and when fixing the sync beats replatforming.",
    publishedAt: "2026-12-29",
    shareImage: "/blog/suitecommerce-vs-shopify-netsuite-share.webp",
  },
  {
    slug: "suitecommerce-angular-hybrid-frontend",
    title: "SuiteCommerce with Angular: A Hybrid Frontend Guide",
    metaTitle: "SuiteCommerce Angular Hybrid Frontend Guide | Mercurion",
    description:
      "Modernize SuiteCommerce Advanced with Angular, React or Vue without replatforming: an SSP shell, NetSuite APIs, routing, trade-offs and SEO.",
    publishedAt: "2026-12-29",
    shareImage: "/blog/suitecommerce-angular-hybrid-frontend-share.webp",
  },
  {
    slug: "netsuite-invalid-initialize-ref",
    title: "INVALID_INITIALIZE_REF in NetSuite: Causes and Fixes",
    metaTitle: "INVALID_INITIALIZE_REF in NetSuite: How to Fix It",
    description:
      "INVALID_INITIALIZE_REF means NetSuite would not create a record from its source, such as an invoice from a billed or closed order. See the checks and fixes.",
    publishedAt: "2026-12-29",
    shareImage: "/blog/netsuite-invalid-initialize-ref-share.webp",
  },
  {
    slug: "netsuite-invalid-rcrd-transfrm",
    title: "INVALID_RCRD_TRANSFRM in NetSuite: Causes and Fixes",
    metaTitle: "INVALID_RCRD_TRANSFRM in NetSuite: How to Fix It",
    description:
      "INVALID_RCRD_TRANSFRM means a NetSuite record.transform is not allowed or has a bad default value. Check the supported pairs and set fields after the transform.",
    publishedAt: "2026-12-29",
    shareImage: "/blog/netsuite-invalid-rcrd-transfrm-share.webp",
  },
  {
    slug: "netsuite-sss-invalid-api-usage",
    title: "SSS_INVALID_API_USAGE in NetSuite: Causes and Fixes",
    metaTitle: "SSS_INVALID_API_USAGE in NetSuite: How to Fix It",
    description:
      "SSS_INVALID_API_USAGE means a record method ran in an order standard mode does not allow, often getText in a user event. Fix the order or use dynamic mode.",
    publishedAt: "2026-12-29",
    shareImage: "/blog/netsuite-sss-invalid-api-usage-share.webp",
  },
  {
    slug: "netsuite-wrong-parameter-type",
    title: "WRONG_PARAMETER_TYPE in NetSuite: Causes and Fixes",
    metaTitle: "WRONG_PARAMETER_TYPE in NetSuite: Causes and Fixes",
    description:
      "WRONG_PARAMETER_TYPE means a SuiteScript call got a value of the wrong type. Fix response.write, getParameter and error.create with the types Oracle expects.",
    publishedAt: "2026-12-29",
    shareImage: "/blog/netsuite-wrong-parameter-type-share.webp",
  },
  {
    slug: "netsuite-sss-invalid-scriptlet-id",
    title: "SSS_INVALID_SCRIPTLET_ID in NetSuite: Causes and Fixes",
    metaTitle: "SSS_INVALID_SCRIPTLET_ID in NetSuite: How to Fix It",
    description:
      "SSS_INVALID_SCRIPTLET_ID means a Suitelet URL points to a script NetSuite cannot run. Check the IDs, the Deployed box, and build URLs with url.resolveScript.",
    publishedAt: "2026-12-29",
    shareImage: "/blog/netsuite-sss-invalid-scriptlet-id-share.webp",
  },
  {
    slug: "celigo-vs-netsuite-connector-shopify",
    title: "Celigo vs NetSuite Connector for Shopify: How to Choose",
    metaTitle: "Celigo vs NetSuite Connector for Shopify | Mercurion",
    description:
      "Celigo or NetSuite Connector for Shopify and NetSuite? Compare flows, refunds, stores and custom logic, with Oracle's documented limits and how to switch.",
    publishedAt: "2026-12-29",
    shareImage: "/blog/celigo-vs-netsuite-connector-shopify-share.webp",
  },
  {
    slug: "netsuite-invalid-search",
    title: "INVALID_SEARCH in NetSuite: Causes and Fixes",
    metaTitle: "INVALID_SEARCH: That Search Does Not Exist in NetSuite",
    description:
      "INVALID_SEARCH means NetSuite could not find the saved search a script asked for. Check the customsearch ID, the account, and options.type for standalone types.",
    publishedAt: "2026-12-28",
    shareImage: "/blog/netsuite-invalid-search-share.webp",
  },
  {
    slug: "netsuite-sss-invalid-type-arg",
    title: "SSS_INVALID_TYPE_ARG in NetSuite: Causes and Fixes",
    metaTitle: "SSS_INVALID_TYPE_ARG in NetSuite: Causes and Fixes",
    description:
      "SSS_INVALID_TYPE_ARG means a SuiteScript call got a value of the wrong type. Fix file.create with file.Type, and send runSuiteQL params as strings or numbers.",
    publishedAt: "2026-12-28",
    shareImage: "/blog/netsuite-sss-invalid-type-arg-share.webp",
  },
  {
    slug: "netsuite-missing-reqd-fld",
    title: "MISSING_REQD_FLD in NetSuite: Causes and Fixes",
    metaTitle: "MISSING_REQD_FLD in NetSuite: Causes and Fixes | Mercurion",
    description:
      "MISSING_REQD_FLD means a NetSuite SOAP request left a mandatory field empty. Check the record, the custom form, mandatory custom fields and failed batch rows.",
    publishedAt: "2026-12-28",
    shareImage: "/blog/netsuite-missing-reqd-fld-share.webp",
  },
  {
    slug: "netsuite-error-codes",
    title: "NetSuite Error Codes: Common Errors and How to Fix Them",
    metaTitle: "NetSuite Error Codes: Searchable List and Fixes | Mercurion",
    description:
      "Search 1,300 NetSuite and SuiteScript error codes, see what each common one means and what to check first, and open the full fix for every error.",
    publishedAt: "2026-12-26",
    updatedAt: "2026-12-30",
    shareImage: "/blog/netsuite-error-codes-share.webp",
  },
  {
    slug: "netsuite-cant-modify-sub",
    title: "CANT_MODIFY_SUB in NetSuite: Why You Cannot Change It",
    metaTitle: "CANT_MODIFY_SUB in NetSuite: What to Do | Mercurion",
    description:
      "CANT_MODIFY_SUB means a NetSuite customer or vendor with transactions cannot change subsidiary. What you can do instead, and how to fix imports.",
    publishedAt: "2026-12-28",
    shareImage: "/blog/netsuite-cant-modify-sub-share.webp",
  },
  {
    slug: "netsuite-sss-invalid-url",
    title: "SSS_INVALID_URL in NetSuite: Causes and Fixes",
    metaTitle: "SSS_INVALID_URL in NetSuite: Causes and Fixes | Mercurion",
    description:
      "SSS_INVALID_URL means a NetSuite https call got an incomplete URL. Use the full address, url.resolveScript for Suitelets, and encode special characters.",
    publishedAt: "2026-12-28",
    shareImage: "/blog/netsuite-sss-invalid-url-share.webp",
  },
  {
    slug: "netsuite-invalid-rcrd-initialize",
    title: "INVALID_RCRD_INITIALIZE in NetSuite: How to Fix It",
    metaTitle: "INVALID_RCRD_INITIALIZE in NetSuite: Fix | Mercurion",
    description:
      "INVALID_RCRD_INITIALIZE means a default value in record.create, copy or transform was not accepted. What defaultValues takes and how to find the bad one.",
    publishedAt: "2026-12-28",
    shareImage: "/blog/netsuite-invalid-rcrd-initialize-share.webp",
  },
  {
    slug: "netsuite-ws-concur-session-disallwd",
    title: "WS_CONCUR_SESSION_DISALLWD in NetSuite: Causes and Fixes",
    metaTitle: "WS_CONCUR_SESSION_DISALLWD in NetSuite: Fixes | Mercurion",
    description:
      "WS_CONCUR_SESSION_DISALLWD means NetSuite rejected a SOAP request because the login was busy. Why it happens, how to retry, and the lasting fix.",
    publishedAt: "2026-12-28",
    shareImage: "/blog/netsuite-ws-concur-session-disallwd-share.webp",
  },
  {
    slug: "netsuite-sss-invalid-form-element-name",
    title: "SSS_INVALID_FORM_ELEMENT_NAME in NetSuite: How to Fix It",
    metaTitle: "SSS_INVALID_FORM_ELEMENT_NAME: How to Fix It | Mercurion",
    description:
      "SSS_INVALID_FORM_ELEMENT_NAME means a field or sublist ID is not valid. The custpage rules, IDs that work and fail, and how to fix the script.",
    publishedAt: "2026-12-28",
    shareImage: "/blog/netsuite-sss-invalid-form-element-name-share.webp",
  },
  {
    slug: "netsuite-sss-stack-frame-depth-exceeded",
    title: "SSS_STACK_FRAME_DEPTH_EXCEEDED in NetSuite: Causes and Fixes",
    metaTitle: "SSS_STACK_FRAME_DEPTH_EXCEEDED: Fixes | Mercurion",
    description:
      "SSS_STACK_FRAME_DEPTH_EXCEEDED means a NetSuite script hit the call stack limit. Find the recursive loop, fix fieldChanged loops and deep recursion.",
    publishedAt: "2026-12-28",
    shareImage: "/blog/netsuite-sss-stack-frame-depth-exceeded-share.webp",
  },
  {
    slug: "common-suitecommerce-mistakes",
    title: "10 Common SuiteCommerce Mistakes and How to Fix Them",
    metaTitle: "10 Common SuiteCommerce Mistakes (and Fixes) | Mercurion",
    description:
      "Ten common SuiteCommerce mistakes, from editing SCA core files to installing GA4 twice, what each one causes and how to fix it, based on Oracle's docs.",
    publishedAt: "2026-12-28",
    shareImage: "/blog/suitecommerce-common-mistakes-share.webp",
  },
  {
    slug: "suitecommerce-theme-development",
    title: "SuiteCommerce Theme Development: How to Build a Theme",
    metaTitle: "SuiteCommerce Theme Development Guide | Mercurion",
    description:
      "How SuiteCommerce theme development works: what a theme can change, theme:create vs theme:fetch, the Base Theme, deploy steps and best practices.",
    publishedAt: "2026-12-27",
    shareImage: "/blog/suitecommerce-theme-development-share.webp",
  },
  {
    slug: "suitecommerce-extensions",
    title: "SuiteCommerce Extensions: How to Build and Deploy",
    metaTitle: "SuiteCommerce Extensions: Build and Deploy | Mercurion",
    description:
      "What a SuiteCommerce extension is, when to use one instead of a theme, what is inside it, and how to build, deploy and activate it, from Oracle's docs.",
    publishedAt: "2026-12-27",
    shareImage: "/blog/suitecommerce-extensions-share.webp",
  },
  {
    slug: "suitecommerce-item-not-showing",
    title: "SuiteCommerce Item Not Showing on the Website: What to Check",
    metaTitle: "SuiteCommerce Item Not Showing on Website? | Mercurion",
    description:
      "Fix a SuiteCommerce item not showing on your website: check Display in Web Site, category, stock, subsidiary and catalog views, then the search index.",
    publishedAt: "2026-12-26",
    shareImage: "/blog/suitecommerce-item-not-showing-share.webp",
  },
  {
    slug: "netsuite-rcrd-has-been-changed",
    title: "RCRD_HAS_BEEN_CHANGED in SuiteScript: Causes and Fixes",
    metaTitle: "RCRD_HAS_BEEN_CHANGED in SuiteScript: Fixes | Mercurion",
    description:
      "Fix RCRD_HAS_BEEN_CHANGED (Record has been changed) in SuiteScript: use submitFields, move afterSubmit saves to beforeSubmit, and reload and retry safely.",
    publishedAt: "2026-12-26",
    shareImage: "/blog/netsuite-rcrd-has-been-changed-share.webp",
  },
  {
    slug: "netsuite-csv-import-errors",
    title: "NetSuite CSV Import Errors: Common Messages and Fixes",
    metaTitle: "NetSuite CSV Import Errors: Common Fixes | Mercurion",
    description:
      "Fix common NetSuite CSV import errors: file encoding, extra commas, reference keys, dates, amounts, duplicates and script errors, using Oracle's error pages.",
    publishedAt: "2026-12-26",
    shareImage: "/blog/netsuite-csv-import-errors-share.webp",
  },
  {
    slug: "netsuite-unexpected-error",
    title: "UNEXPECTED_ERROR in NetSuite: How to Find the Cause",
    metaTitle: "NetSuite \"An Unexpected Error Occurred\": What to Do",
    description:
      "Fix UNEXPECTED_ERROR in NetSuite: save the Error ID, check scripts on the record and the data, and know when to contact Customer Support. Based on Oracle.",
    publishedAt: "2026-12-26",
    shareImage: "/blog/netsuite-unexpected-error-share.webp",
  },
  {
    slug: "netsuite-invalid-login-attempt",
    title: "INVALID_LOGIN_ATTEMPT in NetSuite: Causes and Fixes",
    metaTitle: "Invalid Login Attempt in NetSuite (INVALID_LOGIN_ATTEMPT)",
    description:
      "Fix INVALID_LOGIN_ATTEMPT in NetSuite RESTlets, REST and SOAP: read the Login Audit Trail, then fix InvalidSignature, NonceUsed, timestamps and tokens.",
    publishedAt: "2026-12-26",
    shareImage: "/blog/netsuite-invalid-login-attempt-share.webp",
  },
  {
    slug: "netsuite-dup-entity",
    title: "DUP_ENTITY in NetSuite: “This entity already exists” Fixes",
    metaTitle: "DUP_ENTITY: This Entity Already Exists Fix | Mercurion",
    description:
      "Fix DUP_ENTITY, “This entity already exists”, in NetSuite imports and integrations: find the external ID clash, match before create, stop duplicates.",
    publishedAt: "2026-12-26",
    shareImage: "/blog/netsuite-dup-entity-share.webp",
  },
  {
    slug: "netsuite-please-enter-values-for",
    title: "“Please enter value(s) for” in NetSuite: Causes and Fixes",
    metaTitle: "Please enter value(s) for: NetSuite Fix | Mercurion",
    description:
      "Fix “Please enter value(s) for” (USER_ERROR) in NetSuite scripts, CSV imports and integrations: required fields, sourcing, custom forms, ignoreMandatoryFields.",
    publishedAt: "2026-12-26",
    shareImage: "/blog/netsuite-please-enter-values-for-share.webp",
  },
  {
    slug: "netsuite-sss-connection-time-out",
    title: "SSS_CONNECTION_TIME_OUT in NetSuite: Causes and Fixes",
    metaTitle: "SSS_CONNECTION_TIME_OUT in NetSuite: Fixes | Mercurion",
    description:
      "Fix SSS_CONNECTION_TIME_OUT in SuiteScript: Oracle's 5-second connect and 45-second send limits, slow APIs, large requests and safe retries from the background.",
    publishedAt: "2026-12-26",
    shareImage: "/blog/netsuite-sss-connection-time-out-share.webp",
  },
  {
    slug: "netsuite-sss-invalid-host-cert",
    title: "SSS_INVALID_HOST_CERT in NetSuite: Causes and Fixes",
    metaTitle: "SSS_INVALID_HOST_CERT in NetSuite: Fixes | Mercurion",
    description:
      "Fix SSS_INVALID_HOST_CERT in SuiteScript: check the URL and domain name rules first, then the server's certificate and security settings. Plus SSS_UNKNOWN_HOST.",
    publishedAt: "2026-12-26",
    shareImage: "/blog/netsuite-sss-invalid-host-cert-share.webp",
  },
  {
    slug: "netsuite-invalid-fld-value",
    title: "INVALID_FLD_VALUE in NetSuite: Causes and Fixes",
    metaTitle: "INVALID_FLD_VALUE: You Have Entered an Invalid Field Value",
    description:
      "Fix INVALID_FLD_VALUE (You have entered an Invalid Field Value) in SuiteScript and CSV imports: date objects, number formats, setText and date preferences.",
    publishedAt: "2026-12-25",
    shareImage: "/blog/netsuite-invalid-fld-value-share.webp",
  },
  {
    slug: "netsuite-invalid-rcrd-type",
    title: "INVALID_RCRD_TYPE in NetSuite: Causes and Fixes",
    metaTitle: "INVALID_RCRD_TYPE in NetSuite: Fixes | Mercurion",
    description:
      "Fix INVALID_RCRD_TYPE in SuiteScript: wrong type strings, custom records missing from production, disabled features and records that are not scriptable.",
    publishedAt: "2026-12-25",
    shareImage: "/blog/netsuite-invalid-rcrd-type-share.webp",
  },
  {
    slug: "netsuite-invalid-key-or-ref",
    title: "INVALID_KEY_OR_REF in NetSuite: Causes and Fixes",
    metaTitle: "INVALID_KEY_OR_REF: Invalid Reference Key in NetSuite",
    description:
      "Fix INVALID_KEY_OR_REF (Invalid reference key) in SuiteScript, CSV imports and integrations: wrong IDs, names sent as IDs, and values a field will not accept.",
    publishedAt: "2026-12-25",
    shareImage: "/blog/netsuite-invalid-key-or-ref-share.webp",
  },
  {
    slug: "netsuite-sss-record-type-mismatch",
    title: "SSS_RECORD_TYPE_MISMATCH in NetSuite: Fixes",
    metaTitle: "SSS_RECORD_TYPE_MISMATCH in NetSuite | Mercurion",
    description:
      "Fix SSS_RECORD_TYPE_MISMATCH in SuiteScript: read the two types in the message, load with the search result's recordType, or skip types you do not handle.",
    publishedAt: "2026-12-25",
    shareImage: "/blog/netsuite-sss-record-type-mismatch-share.webp",
  },
  {
    slug: "netsuite-rcrd-dsnt-exist",
    title: "RCRD_DSNT_EXIST in NetSuite: Causes and Fixes",
    metaTitle: "RCRD_DSNT_EXIST in NetSuite: Fixes | Mercurion",
    description:
      "Fix RCRD_DSNT_EXIST (That record does not exist) in SuiteScript and integrations: wrong record type, IDs from another account, deleted records and file paths.",
    publishedAt: "2026-12-25",
    shareImage: "/blog/netsuite-rcrd-dsnt-exist-share.webp",
  },
  {
    slug: "netsuite-rcrd-locked-by-wf",
    title: "RCRD_LOCKED_BY_WF in NetSuite: Causes and Fixes",
    metaTitle: "RCRD_LOCKED_BY_WF: Record Locked by a Workflow in NetSuite",
    description:
      "Fix RCRD_LOCKED_BY_WF when a workflow Lock Record action blocks SuiteScript or SOAP: find the workflow, limit the lock by context, or skip locked records.",
    publishedAt: "2026-12-25",
    shareImage: "/blog/netsuite-rcrd-locked-by-wf-share.webp",
  },
  {
    slug: "suitecommerce-secure-domain-https",
    title: "SuiteCommerce Secure Domain (HTTPS): Setup and Known Issues",
    metaTitle: "SuiteCommerce HTTPS and Secure Domains | Mercurion",
    description:
      "Secure a NetSuite web store domain with a free automatic certificate, choose a single or separate checkout domain, and fix known issues after the switch.",
    publishedAt: "2026-12-25",
    shareImage: "/blog/suitecommerce-secure-domain-https-share.webp",
  },
  {
    slug: "suitecommerce-pages-not-indexed",
    title: "SuiteCommerce Pages Not Indexed by Google: Causes and Fixes",
    metaTitle: "SuiteCommerce Pages Not Indexed by Google | Mercurion",
    description:
      "Why SuiteCommerce pages are missing from Google: read Search Console's reason, check what Google renders, and fix seven known SCA indexing bugs.",
    publishedAt: "2026-12-25",
    shareImage: "/blog/suitecommerce-pages-not-indexed-share.webp",
  },
  {
    slug: "suitecommerce-google-analytics-4",
    title: "SuiteCommerce Google Analytics 4 and GTM: Tracking Fixes",
    metaTitle: "SuiteCommerce GA4 and Google Tag Manager Fixes | Mercurion",
    description:
      "Set up Google Analytics 4 on SuiteCommerce by release, avoid double counting with GTM, and fix wrong ecommerce events on SCA 2018.2 to 2022.2.",
    publishedAt: "2026-12-25",
    shareImage: "/blog/suitecommerce-google-analytics-4-share.webp",
  },
  {
    slug: "suitecommerce-login-to-see-prices",
    title: "SuiteCommerce Require Login for Pricing: Setup and Fixes",
    metaTitle: "SuiteCommerce Login to See Prices: Fixes | Mercurion",
    description:
      "Hide prices until customers log in on SuiteCommerce, compare it with Personalized Catalog Views, and fix three known login-to-see-prices bugs.",
    publishedAt: "2026-12-25",
    shareImage: "/blog/suitecommerce-login-to-see-prices-share.webp",
  },
  {
    slug: "suitecommerce-guest-checkout-not-allowed",
    title: "SuiteCommerce Guest Checkout and the NOT ALLOWED Error",
    metaTitle: "SuiteCommerce Guest Checkout: NOT ALLOWED Error | Mercurion",
    description:
      "Why guests see NOT ALLOWED at SuiteCommerce checkout: the Customer Registration setting, password-protected sites, and the bug fixed in 2021.1.4.1.",
    publishedAt: "2026-12-25",
    shareImage: "/blog/suitecommerce-guest-checkout-not-allowed-share.webp",
  },
  {
    slug: "suitecommerce-checkout-errors",
    title: "SuiteCommerce Checkout Errors: Known Issues and Fixes",
    metaTitle: "SuiteCommerce Checkout Errors and Fixes | Mercurion",
    description:
      "Known SuiteCommerce Advanced checkout errors by release: PayPal and external payment issues, missing delivery methods, wrong totals, and Oracle's patches.",
    publishedAt: "2026-12-25",
    shareImage: "/blog/suitecommerce-checkout-errors-share.webp",
  },
  {
    slug: "suitecommerce-structured-data",
    title: "SuiteCommerce Structured Data: JSON-LD for Products",
    metaTitle: "SuiteCommerce Structured Data (JSON-LD) | Mercurion",
    description:
      "How to turn on JSON-LD product structured data in SuiteCommerce, what it includes, the Out of Stock Behavior setting, and how to test it in Google.",
    publishedAt: "2026-12-25",
    shareImage: "/blog/suitecommerce-structured-data-share.webp",
  },
  {
    slug: "suitecommerce-item-urls",
    title: "SuiteCommerce Item URLs: URL Components and Aliases",
    metaTitle: "SuiteCommerce Item URLs and URL Aliases | Mercurion",
    description:
      "Set readable product URLs in SuiteCommerce with URL Components, change them safely with URL Component Aliases, and pick one canonical domain.",
    publishedAt: "2026-12-25",
    shareImage: "/blog/suitecommerce-item-urls-share.webp",
  },
  {
    slug: "suitecommerce-robots-txt",
    title: "SuiteCommerce robots.txt, Facets and Redirects",
    metaTitle: "SuiteCommerce robots.txt, Facets and Redirects | Mercurion",
    description:
      "Where robots.txt lives in SuiteCommerce, how to stop facet pages creating duplicate URLs, Oracle's examples, and how to set up 301 redirects in NetSuite.",
    publishedAt: "2026-12-25",
    shareImage: "/blog/suitecommerce-robots-txt-share.webp",
  },
  {
    slug: "suitecommerce-sitemap-generator",
    title: "SuiteCommerce Sitemap Generator: Fix Missing Pages",
    metaTitle: "SuiteCommerce Sitemap Generator: Missing Pages | Mercurion",
    description:
      "How the SuiteCommerce Sitemap Generator works, why items, categories or blog posts are missing from it, and how to schedule it and add it to robots.txt.",
    publishedAt: "2026-12-25",
    shareImage: "/blog/suitecommerce-sitemap-generator-share.webp",
  },
  {
    slug: "suitecommerce-seo-page-generator",
    title: "SuiteCommerce SEO Page Generator: Fix What Google Sees",
    metaTitle: "SuiteCommerce SEO Page Generator: Fixes | Mercurion",
    description:
      "How the SuiteCommerce SEO page generator renders your store for Google, how to read the seodebug log, and how to fix partial pages and Version 2 errors.",
    publishedAt: "2026-12-24",
    shareImage: "/blog/suitecommerce-seo-page-generator-share.webp",
  },
  {
    slug: "suitecommerce-gulp-deploy-errors",
    title: "SuiteCommerce Gulp Deploy Errors: Causes and Fixes",
    metaTitle: "SuiteCommerce Gulp Deploy Errors: Fixes | Mercurion",
    description:
      "Fix SuiteCommerce gulp deploy errors: the right Node.js version for each release, login and permission errors, chunk_size, Sass errors and more.",
    publishedAt: "2026-12-24",
    shareImage: "/blog/suitecommerce-gulp-deploy-errors-share.webp",
  },
  {
    slug: "netsuite-sss-invalid-srch-column-join",
    title: "SSS_INVALID_SRCH_COLUMN_JOIN in NetSuite: Causes and Fixes",
    metaTitle: "SSS_INVALID_SRCH_COLUMN_JOIN: NetSuite Fix | Mercurion",
    description:
      "SSS_INVALID_SRCH_COLUMN_JOIN means a NetSuite search column has a join that is not valid. See how joins work, where to find join IDs, and the fixes.",
    publishedAt: "2026-12-24",
    shareImage: "/blog/netsuite-sss-invalid-srch-column-join-share.webp",
  },
  {
    slug: "netsuite-sss-invalid-srch-filter",
    title: "SSS_INVALID_SRCH_FILTER in NetSuite: Causes and Fixes",
    metaTitle: "SSS_INVALID_SRCH_FILTER in NetSuite: Fixes | Mercurion",
    description:
      "SSS_INVALID_SRCH_FILTER means a NetSuite search filter is not valid. See which operator fits each field type, the five causes, and how to fix them.",
    publishedAt: "2026-12-24",
    shareImage: "/blog/netsuite-sss-invalid-srch-filter-share.webp",
  },
  {
    slug: "netsuite-sss-invalid-sublist-operation",
    title: "SSS_INVALID_SUBLIST_OPERATION in NetSuite: Causes and Fixes",
    metaTitle: "SSS_INVALID_SUBLIST_OPERATION: NetSuite Fix | Mercurion",
    description:
      "SSS_INVALID_SUBLIST_OPERATION means a script used a sublist line that does not exist or a static sublist. See the five causes and how to fix them.",
    publishedAt: "2026-12-24",
    shareImage: "/blog/netsuite-sss-invalid-sublist-operation-share.webp",
  },
  {
    slug: "netsuite-insufficient-permission",
    title: "INSUFFICIENT_PERMISSION in NetSuite Scripts: How to Fix It",
    metaTitle: "INSUFFICIENT_PERMISSION in NetSuite Scripts | Mercurion",
    description:
      "INSUFFICIENT_PERMISSION in a NetSuite script means its role is not allowed to act. Find which role the script runs as, and fix it without using Admin.",
    publishedAt: "2026-12-24",
    shareImage: "/blog/netsuite-insufficient-permission-share.webp",
  },
  {
    slug: "netsuite-sss-instruction-count-exceeded",
    title: "SSS_INSTRUCTION_COUNT_EXCEEDED in NetSuite: Causes and Fixes",
    metaTitle: "SSS_INSTRUCTION_COUNT_EXCEEDED: NetSuite Fix | Mercurion",
    description:
      "SSS_INSTRUCTION_COUNT_EXCEEDED means a NetSuite script did too much work. See the 2.1 version of the error, common causes in loops, and how to fix them.",
    publishedAt: "2026-12-24",
    shareImage: "/blog/netsuite-sss-instruction-count-exceeded-share.webp",
  },
  {
    slug: "netsuite-sss-search-timeout",
    title: "SSS_SEARCH_TIMEOUT in NetSuite: Causes and Fixes",
    metaTitle: "SSS_SEARCH_TIMEOUT in NetSuite: Fixes | Mercurion",
    description:
      "SSS_SEARCH_TIMEOUT means a NetSuite search in your script took too long. See what causes it, how to make the search faster, and how to page large results.",
    publishedAt: "2026-12-24",
    shareImage: "/blog/netsuite-sss-search-timeout-share.webp",
  },
  {
    slug: "netsuite-sss-invalid-srch-col",
    title: "SSS_INVALID_SRCH_COL in NetSuite: Causes and Fixes",
    metaTitle: "SSS_INVALID_SRCH_COL in NetSuite: Fixes | Mercurion",
    description:
      "SSS_INVALID_SRCH_COL means a NetSuite search column is not valid. See the five common causes, how to find the right column ID, and how to fix it.",
    publishedAt: "2026-12-24",
    shareImage: "/blog/netsuite-sss-invalid-srch-col-share.webp",
  },
  {
    slug: "netsuite-sss-time-limit-exceeded",
    title: "SSS_TIME_LIMIT_EXCEEDED in NetSuite: Causes and Fixes",
    metaTitle: "SSS_TIME_LIMIT_EXCEEDED in NetSuite: Fixes | Mercurion",
    description:
      "SSS_TIME_LIMIT_EXCEEDED means a NetSuite script ran too long. See the time limit for each script type, how to find the slow step, and how to fix it.",
    publishedAt: "2026-12-24",
    shareImage: "/blog/netsuite-sss-time-limit-exceeded-share.webp",
  },
  {
    slug: "suitecommerce-site-slow",
    title: "Why Is My SuiteCommerce Site Slow? 9 Checks to Run",
    metaTitle: "SuiteCommerce Site Slow? 9 Performance Checks | Mercurion",
    description:
      "Why is your SuiteCommerce site slow? Find the slow moment, then run 9 checks: CDN caching, images, tags, item search fields, categories and checkout scripts.",
    publishedAt: "2026-12-24",
    shareImage: "/blog/suitecommerce-site-slow-share.webp",
  },
  {
    slug: "suitecommerce-advanced-to-suitecommerce",
    title: "SuiteCommerce Migration: SCA to SuiteCommerce and Back",
    metaTitle: "SuiteCommerce Migration Guide: SCA to SuiteCommerce",
    description:
      "SuiteCommerce migration explained: SCA to SuiteCommerce, SuiteCommerce to SCA, old SCA releases and other platforms, and what happens to customizations.",
    publishedAt: "2026-12-24",
    updatedAt: "2026-12-27",
    shareImage: "/blog/suitecommerce-migration-share.webp",
  },
  {
    slug: "suitecommerce-customization",
    title: "SuiteCommerce Customization: What You Can Change and How",
    metaTitle: "SuiteCommerce Advanced Customization: What You Can Change",
    description:
      "SuiteCommerce and SuiteCommerce Advanced customization: settings, themes, extensions, and how to extend SCA JavaScript, templates and Sass safely.",
    publishedAt: "2026-12-24",
    updatedAt: "2026-12-30",
    shareImage: "/blog/suitecommerce-customization-share.webp",
  },
  {
    slug: "suitescript-2-0-vs-2-1",
    title: "SuiteScript 2.0 vs 2.1: What Changes and What Breaks",
    metaTitle: "SuiteScript 2.0 vs 2.1: What Changes and What Breaks",
    description:
      "SuiteScript 2.0 vs 2.1: what the engine change adds, and the behaviours Oracle lists that fail with an error or change results silently. How to test the move.",
    publishedAt: "2026-12-24",
    shareImage: "/blog/suitescript-2-0-vs-2-1-share.webp",
  },
  {
    slug: "netsuite-2027-1-changes",
    title: "NetSuite 2027.1: What Will Break and How to Check",
    metaTitle: "NetSuite 2027.1: Release Date, Changes and What Breaks",
    description:
      "What breaks in NetSuite 2027.1: NLAuth stops, new TBA and SOAP integrations end, PKCE and 2FA become required. How to check your account and what to fix first.",
    publishedAt: "2026-12-24",
    updatedAt: "2027-01-02",
    shareImage: "/blog/netsuite-2027-1-changes-share.webp",
  },
  {
    slug: "netsuite-oauth-2-invalid-grant",
    title: "NetSuite OAuth 2.0 invalid_grant: Causes and Fixes",
    metaTitle: "NetSuite OAuth 2.0 invalid_grant Error: How to Fix It",
    description:
      "Fix NetSuite OAuth 2.0 invalid_grant errors: why refresh tokens expire after 7 days, what the Login Audit Trail shows, and the checks for client credentials.",
    publishedAt: "2026-12-23",
    shareImage: "/blog/netsuite-oauth-2-invalid-grant-share.webp",
  },
  {
    slug: "shopify-refund-not-syncing-netsuite",
    title: "Shopify Refunds Not Syncing to NetSuite: Causes and Fixes",
    metaTitle: "Shopify Refund Not Syncing to NetSuite: How to Fix It",
    description:
      "Shopify refund missing in NetSuite, or synced with the wrong amount? See what each Celigo error means, how to fix it, and how to clear refunds that are stuck.",
    publishedAt: "2026-12-21",
    shareImage: "/blog/shopify-refund-not-syncing-netsuite-share.webp",
  },
  {
    slug: "suitecommerce-advanced-upgrade",
    title: "SuiteCommerce Advanced Upgrade and Migration: What Breaks",
    metaTitle: "SuiteCommerce Advanced Upgrade and Migration: What Breaks",
    description:
      "Upgrading or migrating SuiteCommerce Advanced? See every SCA version, which customizations carry over, what to rebuild, and what to test before go-live.",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-26",
    shareImage: "/blog/suitecommerce-advanced-upgrade-share.webp",
  },
  {
    slug: "suitecommerce-extension-not-showing",
    title: "SuiteCommerce Extension Not Showing After Activation: How to Fix It",
    metaTitle: "SuiteCommerce Extension Not Showing: How to Fix It",
    description:
      "SuiteCommerce extension activated but not on your site? Check the status, domain, version, cache, manifest and browser console in the right order.",
    publishedAt: "2026-12-21",
    shareImage: "/blog/suitecommerce-extension-not-showing-share.webp",
  },
  {
    slug: "netsuite-item-group-wrong-prices",
    title: "NetSuite Item Group Prices Wrong on Shopify Orders: How to Fix It",
    metaTitle: "NetSuite Item Group Prices Wrong on Shopify Orders",
    description:
      "Shopify orders with item groups showing base prices or wrong totals in NetSuite? See why it happens, how to check your account, and how to fix your flows.",
    publishedAt: "2026-12-21",
    shareImage: "/blog/netsuite-item-group-wrong-prices-share.webp",
  },
  {
    slug: "hire-suitecommerce-developer",
    title: "How to Hire for SuiteCommerce Work: 10 Questions to Ask",
    metaTitle: "Hiring for SuiteCommerce Work: 10 Questions to Ask",
    description:
      "Before you hire for SuiteCommerce work: the skills each job needs, freelancer or agency, 10 questions to ask, warning signs and a small first task to try.",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-26",
  },
  {
    slug: "suitecommerce-suitescript-2-1",
    title: "Does SuiteCommerce Need to Move to SuiteScript 2.1?",
    metaTitle: "SuiteCommerce and SuiteScript 2.1: Migrate or Wait?",
    description:
      "Oracle has exempted SuiteCommerce scripts from the SuiteScript 2.1 deadline for now. See which scripts can wait, which still need to move, and how to sort them.",
    publishedAt: "2026-12-20",
  },
  {
    slug: "netsuite-tba-to-oauth-2",
    title: "NetSuite TBA to OAuth 2.0: Key Dates and Migration Steps",
    metaTitle: "NetSuite TBA to OAuth 2.0: Dates and Steps | Mercurion",
    description:
      "NetSuite stops new token-based authentication integrations in 2027.1. See how to find what uses TBA, choose an OAuth 2.0 flow, set it up and test safely.",
    publishedAt: "2026-12-20",
  },
  {
    slug: "angular-20-to-22-upgrade",
    title: "How to Upgrade from Angular 20 to Angular 22",
    metaTitle: "Angular 20 to 22 Upgrade Guide: Steps | Mercurion",
    description:
      "Angular 20 is no longer supported. Upgrade to 21, then 22: Node.js and TypeScript versions, the breaking changes that matter, and what to test before release.",
    publishedAt: "2026-12-20",
  },
  {
    slug: "netsuite-sss-usage-limit-exceeded",
    title: "SSS_USAGE_LIMIT_EXCEEDED in NetSuite: What It Means and How to Fix It",
    metaTitle: "SSS_USAGE_LIMIT_EXCEEDED in NetSuite: Fixes | Mercurion",
    description:
      "Why a NetSuite script stops with SSS_USAGE_LIMIT_EXCEEDED, the unit limit for each script type, and how to use fewer units or move the work to map/reduce.",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-24",
    shareImage: "/blog/netsuite-sss-usage-limit-exceeded-share.webp",
  },
  {
    slug: "netsuite-sss-request-limit-exceeded",
    title: "SSS_REQUEST_LIMIT_EXCEEDED in NetSuite: How to Fix Concurrency Errors",
    metaTitle: "SSS_REQUEST_LIMIT_EXCEEDED in NetSuite: Fixes | Mercurion",
    description:
      "SSS_REQUEST_LIMIT_EXCEEDED means too many requests hit NetSuite at once. See the limit for your account, how to retry safely and how to spread the load.",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-24",
    shareImage: "/blog/netsuite-sss-request-limit-exceeded-share.webp",
  },
  {
    slug: "netsuite-sss-missing-reqd-argument",
    title: "SSS_MISSING_REQD_ARGUMENT in SuiteScript: Causes and Fixes",
    metaTitle: "SSS_MISSING_REQD_ARGUMENT in SuiteScript | Mercurion",
    description:
      "Fix SSS_MISSING_REQD_ARGUMENT in SuiteScript: required options for common calls, how to find the empty value in one run, and five causes with fixes.",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    shareImage: "/blog/netsuite-sss-missing-reqd-argument-share.webp",
  },
  {
    slug: "stripe-netsuite-integration",
    title: "Stripe NetSuite Integration and Payout Reconciliation",
    metaTitle: "Stripe NetSuite Integration and Reconciliation | Mercurion",
    description:
      "Connect Stripe to NetSuite and reconcile payouts: compare the connector, iPaaS and custom options, see where fees and disputes post, and fix payout mismatches.",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-24",
    shareImage: "/blog/stripe-netsuite-integration-share.webp",
  },
  {
    slug: "netsuite-ai-connector-permissions",
    title: "NetSuite AI Connector Permissions: How to Set Up a Safe Role",
    metaTitle: "NetSuite AI Connector Permissions and Role | Mercurion",
    description:
      "Which permissions a role needs for the NetSuite AI Connector, why Administrator does not work, how to limit what an AI assistant can see, and common errors.",
    publishedAt: "2026-12-20",
  },
  {
    slug: "suitecommerce-gift-with-purchase",
    title: "SuiteCommerce Gift With Purchase: How to Set Up Free Gift Promotions",
    metaTitle: "SuiteCommerce Gift With Purchase Promotions | Mercurion",
    description:
      "How to set up gift with purchase in SuiteCommerce with NetSuite free gift promotions, the rules that stop the gift being added, and when you need custom work.",
    publishedAt: "2026-12-16",
  },
  {
    slug: "suitecommerce-back-in-stock-notifications",
    title: "SuiteCommerce Back-in-Stock Notifications: How to Set Them Up",
    metaTitle: "SuiteCommerce Back-in-Stock Notifications | Mercurion",
    description:
      "How to set up back-in-stock emails in SuiteCommerce with the Stock Notifications extension, why the sign-up may not appear, and what the waitlist shows.",
    publishedAt: "2026-12-15",
  },
  {
    slug: "suitecommerce-out-of-stock-overselling",
    title: "SuiteCommerce Out-of-Stock Settings: How to Stop Overselling",
    metaTitle: "SuiteCommerce Out of Stock: Stop Overselling | Mercurion",
    description:
      "How SuiteCommerce handles out-of-stock items, where its stock checks happen, and how to stop overselling on the product page, in the cart and at checkout.",
    publishedAt: "2026-12-15",
  },
  {
    slug: "celigo-permission-violation",
    title: 'Celigo "Permission Violation" Error in NetSuite: How to Fix It',
    metaTitle: "Celigo Permission Violation Error in NetSuite | Mercurion",
    description:
      "How to fix the Celigo \"Permission Violation: You need the permission\" error in NetSuite: find the token's role, add the permission, and check scripts.",
    publishedAt: "2026-12-15",
  },
  {
    slug: "celigo-invalid-field-value",
    title: 'Celigo "Invalid Field Value" Error in NetSuite: How to Fix It',
    metaTitle: "Celigo Invalid Field Value Error in NetSuite | Mercurion",
    description:
      'How to fix the Celigo "You have entered an Invalid Field Value" error in NetSuite: internal ID fields, date formats, bad values and the "because null" message.',
    publishedAt: "2026-12-15",
  },
  {
    slug: "celigo-invalid-login-attempt",
    title: 'Celigo "Invalid login attempt" Error in NetSuite: How to Fix It',
    metaTitle: "Celigo Invalid Login Attempt in NetSuite: Fix | Mercurion",
    description:
      'How to fix the Celigo "Invalid login attempt" error in NetSuite: read the Login Audit Trail, then check the token, sandbox refresh, integration record and role.',
    publishedAt: "2026-12-15",
  },
  {
    slug: "celigo-record-has-been-changed",
    title: 'Celigo "Record has been changed" Error in NetSuite: How to Fix It',
    metaTitle: "Celigo Record Has Been Changed Error: How to Fix | Mercurion",
    description:
      'Why Celigo shows the NetSuite error "Record has been changed" (RCRD_HAS_BEEN_CHANGED), and how to fix it: concurrency, flow timing, retries and scripts.',
    publishedAt: "2026-12-15",
  },
  {
    slug: "celigo-woocommerce-netsuite-integration",
    title: "WooCommerce NetSuite Integration: 4 Options and Setup",
    metaTitle: "WooCommerce NetSuite Integration: 4 Options | Mercurion",
    description:
      "Compare 4 ways to connect WooCommerce and NetSuite: Oracle's NetSuite Connector, Celigo, a plugin or a custom build. See the SKU mappings, setup and tests.",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-26",
    shareImage: "/blog/celigo-woocommerce-netsuite-integration-share.webp",
  },
  {
    slug: "celigo-netsuite-errors",
    title: "Common Celigo NetSuite Errors and How to Fix Them",
    metaTitle: "Celigo NetSuite Errors: Causes and Fixes | Mercurion",
    description:
      "How to read and fix common Celigo NetSuite errors: time limits, request limits, duplicate orders, customer ID and item errors, and NetSuite scripts.",
    publishedAt: "2026-12-15",
  },
  {
    slug: "netsuite-split-sales-order",
    title: "How to Split a NetSuite Sales Order into Multiple Orders",
    metaTitle: "NetSuite Split Sales Order: A Practical Guide | Mercurion",
    description:
      "When to split a NetSuite sales order and when to split only the fulfillment, how a map/reduce script does it, and how to avoid duplicate orders.",
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-25",
    shareImage: "/blog/netsuite-split-sales-order-share.webp",
  },
  {
    slug: "suitecommerce-free-shipping-rules",
    title: "SuiteCommerce Free Shipping Rules: How to Set Them Up",
    metaTitle: "SuiteCommerce Free Shipping Rules: Setup Guide | Mercurion",
    description:
      "How to set up free shipping in SuiteCommerce by order value, item, state or customer group, which rules need no code, and when to use Scriptable Cart.",
    publishedAt: "2026-12-14",
  },
  {
    slug: "suitecommerce-cancel-order",
    title: "How to Let Customers Cancel Orders in SuiteCommerce",
    metaTitle: "SuiteCommerce Cancel Order: Self-Service Guide | Mercurion",
    description:
      "Why the Cancel Purchase button is missing in SuiteCommerce, which order statuses allow it, what happens to the payment, and how to add your own rules.",
    publishedAt: "2026-12-14",
  },
  {
    slug: "find-scripts-not-on-suitescript-2-1",
    title: "How to Find NetSuite Scripts That Are Not on SuiteScript 2.1",
    metaTitle: "How to Find Scripts Not on SuiteScript 2.1 | Mercurion",
    description:
      "From NetSuite 2028.2, all scripts must use SuiteScript 2.1. See three ways to find older scripts, what to record, and which ones to fix first.",
    publishedAt: "2026-12-14",
  },
  {
    slug: "netsuite-soap-to-rest-migration",
    title: "NetSuite SOAP to REST Migration: Key Dates and Steps",
    metaTitle: "NetSuite SOAP to REST Migration: Dates and Steps | Mercurion",
    description:
      "NetSuite removes SOAP in 2028.2 and older versions stop sooner. Dates per version, the SOAP to REST operation map and a plan to move legacy integrations.",
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-22",
    shareImage: "/blog/netsuite-soap-to-rest-migration-share.webp",
  },
  {
    slug: "shiphawk-live-rates-suitecommerce-checkout",
    title: "ShipHawk and NetSuite: Live Rates in SuiteCommerce Checkout",
    metaTitle: "ShipHawk NetSuite Integration and SuiteCommerce Rates",
    description:
      "How ShipHawk works with NetSuite and how to show live ShipHawk rates in SuiteCommerce checkout: setup, what to prepare, common problems and what to test.",
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-26",
  },
  {
    slug: "suitecommerce-preorders-backorders",
    title: "How to Handle Preorders and Backorders in SuiteCommerce",
    metaTitle: "SuiteCommerce Preorders and Backorders: A Guide | Mercurion",
    description:
      "How preorders and backorders work in SuiteCommerce: NetSuite's out-of-stock settings, mixed carts, what to customize, and what to test before launch.",
    publishedAt: "2026-12-13",
  },
];

export function getBlogPost(slug: string): BlogPost {
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) throw new Error(`Unknown blog post: ${slug}`);
  return post;
}

export function formatPostDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
