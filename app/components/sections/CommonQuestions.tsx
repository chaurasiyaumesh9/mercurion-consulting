import Link from "next/link";

const faqs = [
  {
    question: "Do you work with US clients?",
    answer:
      "Yes. We work remotely and have direct experience with US clients.",
  },
  {
    question: "Do you take on SuiteCommerce Advanced upgrades?",
    answer:
      "Yes. We handle controlled version upgrades for live eCommerce sites.",
  },
  {
    question: "Can NetSuite agencies work with you?",
    answer:
      "Yes. We can add SuiteCommerce and SuiteScript capacity to your delivery team.",
    href: "/netsuite-agency-partner",
    linkLabel: "White-label NetSuite development for agencies",
  },
  {
    question: "How soon will we hear back?",
    answer: "Usually within 24 to 48 hours.",
  },
];

export function CommonQuestions() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="max-w-[800px] mx-auto px-6 flex flex-col gap-6">
        <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
          Common questions
        </h2>
        <div className="flex flex-col gap-6">
          {faqs.map((faq) => (
            <div key={faq.question}>
              <h3 className="font-heading text-[19px] font-bold text-[#12201F] mb-1">
                {faq.question}
              </h3>
              <p className="text-[17px] text-[#12201F] leading-relaxed">
                {faq.answer}
              </p>
              {faq.href && (
                <Link
                  href={faq.href}
                  className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                >
                  {faq.linkLabel}
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
