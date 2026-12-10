const steps = [
  {
    title: "1. Understand",
    description: "Your workflow, store and NetSuite setup.",
  },
  {
    title: "2. Plan",
    description: "Scope, estimate and timeline, agreed before work starts.",
  },
  {
    title: "3. Build",
    description: "Development and testing, with regular updates.",
  },
  {
    title: "4. Release",
    description: "Go-live and production support.",
  },
];

const whyMercurionPoints = [
  {
    title: "NetSuite Ownership + Frontend Leadership",
    description:
      "We combine hands-on SuiteCommerce and SuiteScript delivery with Angular frontend engineering leadership led by Umesh, covering both ERP-side and storefront-side work from architecture through production support.",
  },
  {
    title: "Proven Production Storefront Delivery",
    description:
      "We bring a track record across 10+ live storefronts in retail, wholesale, industrial, gifting, and logistics—focused on revenue-critical checkout, fulfillment, and integration workflows.",
  },
  {
    title: "Direct Client Collaboration",
    description:
      "We work directly with US clients across requirements, development, releases, and production support, with Umesh leading teams of 3–4 developers and keeping stakeholder communication clear.",
  },
];

export function ConsultingApproach() {
  return (
    <section
      id="approach"
      className="bg-white py-16 md:py-20 scroll-mt-24"
    >
      <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-14">
        <div className="flex flex-col gap-8">
          <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
            How we work
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step) => (
              <li
                key={step.title}
                className="border-t-[3px] border-[#0D9488] pt-4"
              >
                <strong className="block font-heading text-lg text-[#12201F] mb-1">
                  {step.title}
                </strong>
                <p className="text-[#12201F] text-[16px] md:text-[17px] leading-relaxed">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col gap-6 pt-2">
          <h3 className="font-heading text-2xl md:text-[28px] font-bold leading-[1.2] text-[#12201F]">
            Why Mercurion
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {whyMercurionPoints.map((point) => (
              <article
                key={point.title}
                className="border border-[#D5E5E3] rounded-xl p-6 bg-[#F5F8F8]"
              >
                <h4 className="font-heading text-lg font-bold text-[#12201F] mb-2">
                  {point.title}
                </h4>
                <p className="text-[#12201F] text-[15px] md:text-[16px] leading-relaxed">
                  {point.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
