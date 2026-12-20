import { Check } from "lucide-react";
import { ExpandableProjects } from "./ExpandableProjects";

type Project = {
  title: string;
  industry: string;
  problem: string;
  solution: string;
  technologies: string[];
};

const featuredProjects: Project[] = [
  {
    title: "Large Marketplace Order-Splitting Automation",
    industry: "Global Logistics & Freight",
    problem:
      "Break oversized marketplace-channel sales orders into fulfillable child orders at scale.",
    solution:
      "Automated a multi-order workflow that splits large sales orders into child orders for downstream fulfillment.",
    technologies: ["SuiteScript", "Map/Reduce", "Order Management"],
  },
  {
    title: "Real-Time ShipHawk Checkout Rates",
    industry: "High-Volume Specialty Retail",
    problem:
      "Provide accurate carrier rates during checkout for a high-volume storefront.",
    solution:
      "Integrated ShipHawk through a Scriptable Cart implementation and SuiteCommerce extension for real-time shipping calculation.",
    technologies: ["ShipHawk", "Scriptable Cart", "SuiteCommerce Extension"],
  },
  {
    title: "Preorder and Backorder Fulfillment Configuration",
    industry: "Retail eCommerce",
    problem:
      "Ensure mixed carts containing preorder and in-stock products fulfill accurately without manual order intervention.",
    solution:
      "Built configurable preorder and backorder logic that separates preordered items from in-stock items at checkout.",
    technologies: [
      "SuiteCommerce Advanced",
      "SuiteScript",
      "Checkout Customization",
    ],
  },
];

export const additionalProjects: Project[] = [
  {
    title: "Inventory Validation for Product, Cart & Checkout",
    industry: "Specialty Retail & B2B Wholesale",
    problem:
      "Prevent overselling by validating inventory consistently across PDP, cart, and checkout journeys.",
    solution:
      "Implemented SuiteCommerce Advanced inventory rules for a specialty retail storefront and its companion wholesale site.",
    technologies: ["SuiteCommerce Advanced", "SuiteScript", "Scriptable Cart"],
  },
  {
    title: "B2B and B2C Storefront Access Segregation",
    industry: "Retail & Wholesale eCommerce",
    problem:
      "Prevent retail customers from entering wholesale storefronts and wholesale users from accessing retail-only experiences.",
    solution:
      "Implemented role-based login and storefront access rules across separate B2B and B2C SuiteCommerce experiences.",
    technologies: ["SuiteCommerce Advanced", "SuiteScript", "Customer Roles"],
  },
  {
    title: "Checkout Address Intelligence",
    industry: "eCommerce Delivery Operations",
    problem:
      "Reduce failed deliveries caused by incomplete or inaccurate customer-entered shipping addresses.",
    solution:
      "Added Google Autocomplete and Google address validation to the SuiteCommerce checkout address flow.",
    technologies: [
      "Google Places API",
      "SuiteCommerce Advanced",
      "JavaScript",
    ],
  },
  {
    title: "Post-Purchase Marketing and One-Click Reorders",
    industry: "Customer Retention eCommerce",
    problem:
      "Turn past purchases into frictionless reorder journeys from lifecycle marketing campaigns.",
    solution:
      "Connected Mailchimp marketing automation and generated reorder links from historical NetSuite sales orders.",
    technologies: ["Mailchimp", "SuiteScript", "NetSuite Sales Orders"],
  },
  {
    title: "Storefront Lazy Loading Optimization",
    industry: "Digital Commerce",
    problem:
      "Improve shopping and category page performance without compromising product discovery.",
    solution:
      "Introduced lazy-loading patterns for SuiteCommerce shopping and category pages to reduce initial page work.",
    technologies: [
      "SuiteCommerce Advanced",
      "Performance Optimization",
      "JavaScript",
    ],
  },
  {
    title: "Matrix Item Storefront Implementation",
    industry: "eCommerce Catalog Management",
    problem:
      "Make complex product variations easier to manage and shop across the eCommerce catalog.",
    solution:
      "Implemented matrix-item support to improve product variation handling and storefront efficiency.",
    technologies: ["SuiteCommerce Advanced", "NetSuite Items", "PDP"],
  },
  {
    title: "Self-Service Order Cancellation",
    industry: "SuiteCommerce Customer Experience",
    problem:
      "Give eligible customers a way to cancel orders without creating unnecessary service-team workload.",
    solution:
      "Added a controlled self-service cancellation option to the SuiteCommerce storefront.",
    technologies: ["SuiteCommerce Advanced", "SuiteScript", "Sales Orders"],
  },
  {
    title: "Checkout Financing and Payment Gateway Integration",
    industry: "eCommerce Payments",
    problem:
      "Support financing and alternative payment options within the checkout journey.",
    solution:
      "Integrated financing and payment-gateway workflows into the SuiteCommerce checkout flow.",
    technologies: ["SuiteCommerce Advanced", "Payment Gateway", "Checkout"],
  },
  {
    title: "Affiliate Marketing Program Implementation",
    industry: "eCommerce Growth",
    problem:
      "Enable attribution and operational support for an affiliate marketing program.",
    solution:
      "Implemented affiliate-program capabilities aligned to the storefront and NetSuite business workflow.",
    technologies: [
      "SuiteCommerce Advanced",
      "NetSuite",
      "Marketing Automation",
    ],
  },
  {
    title: "reCAPTCHA v3 Login Protection",
    industry: "eCommerce Security",
    problem:
      "Reduce bot activity and fraudulent login attempts without adding high-friction user challenges.",
    solution:
      "Integrated Google reCAPTCHA v3 into the storefront login experience for bot and fraud protection.",
    technologies: ["Google reCAPTCHA v3", "SuiteCommerce Advanced", "Login"],
  },
  {
    title: "Rules-Based Free Shipping",
    industry: "Checkout Promotions",
    problem:
      "Apply free-shipping eligibility accurately for different customers, locations, order values, and products.",
    solution:
      "Configured shipping rules based on customer address, cart subtotal, and specific cart items.",
    technologies: [
      "SuiteCommerce Advanced",
      "Scriptable Cart",
      "Shipping Rules",
    ],
  },
  {
    title: "Configurable Product Accessories",
    industry: "Product Detail Page Experience",
    problem:
      "Help shoppers select compatible optional accessories while viewing a primary product.",
    solution:
      "Added configurable optional accessory selection to product detail pages.",
    technologies: ["SuiteCommerce Advanced", "PDP", "Product Configuration"],
  },
  {
    title: "Deal of the Day Header Promotion",
    industry: "eCommerce Merchandising",
    problem:
      "Create a visible, reusable way to surface time-sensitive promotions across the storefront.",
    solution:
      "Implemented a Deal of the Day promotional ribbon in the site header.",
    technologies: [
      "SuiteCommerce Advanced",
      "Theme Development",
      "Merchandising",
    ],
  },
  {
    title: "Back-in-Stock Email Subscription",
    industry: "eCommerce Customer Retention",
    problem:
      "Capture demand and re-engage customers when unavailable products return to inventory.",
    solution:
      "Added back-in-stock email subscription functionality for out-of-stock products.",
    technologies: ["SuiteCommerce Advanced", "Email Automation", "Inventory"],
  },
  {
    title: "Gift-With-Purchase Promotion Logic",
    industry: "eCommerce Promotions",
    problem:
      "Automate promotional free-item eligibility for customers who meet order thresholds.",
    solution:
      "Built gift-with-purchase logic that adds a promotional item when qualifying cart conditions are met.",
    technologies: ["SuiteScript", "SuiteCommerce Advanced", "Promotions"],
  },
  {
    title: "Customer and Project Address Synchronization",
    industry: "NetSuite Record Automation",
    problem:
      "Keep customer address books aligned with the addresses stored on linked project records.",
    solution:
      "Automated address synchronization between customer and project records in NetSuite.",
    technologies: ["SuiteScript", "NetSuite Records", "Automation"],
  },
  {
    title: "WooCommerce–NetSuite Data Synchronization",
    industry: "eCommerce Systems Integration",
    problem:
      "Keep WooCommerce and NetSuite data dependable across connected commerce operations.",
    solution:
      "Implemented WooCommerce–NetSuite data synchronization through Celigo iPaaS.",
    technologies: ["Celigo", "WooCommerce", "NetSuite"],
  },
];

const stack = [
  "SuiteScript 2.x",
  "SuiteFlow",
  "SuiteBuilder",
  "SuiteTalk",
  "SuiteQL",
  "SuiteCommerce Advanced",
  "Celigo",
  "ShipHawk",
  "Mailchimp",
  "Angular",
  "TypeScript",
  "RxJS",
  "NgRx",
  "Git",
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      itemScope
      itemType="https://schema.org/CreativeWork"
      className="bg-white rounded-xl border border-[#D5E5E3] p-7 flex flex-col justify-between gap-4"
    >
      <div>
        <p itemProp="about" className="text-sm font-medium text-[#4B5F5D]">
          {project.industry}
        </p>
        <h3
          itemProp="name"
          className="font-heading text-[21px] font-bold text-[#12201F] mt-2 mb-4 leading-snug"
        >
          {project.title}
        </h3>

        <div className="space-y-3 text-[15px] md:text-[16px]">
          <div>
            <h4 className="font-bold text-[#12201F] mb-1">Problem</h4>
            <p itemProp="abstract" className="text-[#12201F] leading-relaxed">
              {project.problem}
            </p>
          </div>
          <div>
            <h4 className="font-bold text-[#12201F] mb-1">Solution</h4>
            <p className="flex items-start gap-2 text-[#12201F] leading-relaxed">
              <Check
                className="w-4 h-4 shrink-0 mt-1 text-[#0F766E]"
                aria-hidden="true"
              />
              <span>{project.solution}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="pt-2 border-t border-[#EEF7F6]">
        <h4 className="text-sm font-bold text-[#12201F] mb-2">Technology</h4>
        <ul className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              itemProp="keywords"
              className="px-3 py-1 bg-[#F5F8F8] border border-[#D5E5E3] rounded-full text-xs font-medium text-[#12201F]"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function ProfessionalProjects() {
  const totalCount = featuredProjects.length + additionalProjects.length;

  return (
    <section
      id="professional-projects"
      aria-labelledby="professional-projects-heading"
      className="bg-[#F5F8F8] py-16 md:py-20 scroll-mt-24"
    >
      <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
        <div>
          <h2
            id="professional-projects-heading"
            className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]"
          >
            Selected work
          </h2>
          <p className="mt-2 text-[#4B5F5D] text-[17px]">
            Production SuiteCommerce and SuiteScript delivery across retail, wholesale, logistics, and customer-retention workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <ExpandableProjects
          totalCount={totalCount}
          extraCount={additionalProjects.length}
        >
          {additionalProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </ExpandableProjects>

        <div className="pt-4">
          <h3 className="font-heading text-2xl font-bold text-[#12201F] mb-4">
            NetSuite Technical Stack
          </h3>
          <ul className="flex flex-wrap gap-2">
            {stack.map((tech) => (
              <li
                key={tech}
                className="px-3.5 py-1.5 bg-white border border-[#D5E5E3] rounded-full text-sm font-medium text-[#12201F]"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-sm text-[#4B5F5D]">
          Case studies describe production contributions while protecting client confidentiality and proprietary implementation details.
        </p>
      </div>
    </section>
  );
}
