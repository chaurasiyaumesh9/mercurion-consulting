import Link from "next/link";

const proofItems = [
  {
    metric: "8+ years",
    detail: "of production SuiteCommerce Advanced delivery",
  },
  {
    metric: "10+ stores",
    detail: "live across retail, wholesale, industrial and gifting",
  },
  {
    metric: "US clients",
    detail: "direct collaboration, with replies in 24 to 48 hours",
  },
];

export default function HeroSection() {
  return (
    <>
      <section id="top" className="bg-[#0F3D3E] text-white">
        <div className="max-w-[1120px] mx-auto px-6 py-16 md:py-[88px] flex flex-col gap-6 md:gap-7">
          <p className="text-[#99F6E4] font-bold text-base md:text-[17px]">
            SuiteCommerce Advanced · SuiteScript 2.x · eCommerce integrations
          </p>
          <h1 className="max-w-[900px] font-heading text-3xl sm:text-4xl md:text-[52px] font-bold leading-[1.15] tracking-tight text-white">
            NetSuite SuiteCommerce &amp; SuiteScript Consultant for Growing eCommerce Brands
          </h1>
          <p className="max-w-[680px] text-lg md:text-[20px] leading-relaxed text-[#E2F3F1]">
            Mercurion Consulting is a NetSuite SuiteCommerce consultancy. We build, fix and connect NetSuite storefronts for US merchants and agencies, from requirements to release support.
          </p>
          <div className="flex flex-wrap gap-4 pt-1">
            <Link
              href="/#contact"
              className="bg-[#2DD4BF] text-[#06201F] hover:bg-[#5EEAD4] font-bold px-7 min-h-[52px] inline-flex items-center justify-center rounded-lg transition-colors"
            >
              Book a consultation
            </Link>
            <Link
              href="/#professional-projects"
              className="border border-[#99F6E4] text-white hover:bg-white/10 font-bold px-7 min-h-[52px] inline-flex items-center justify-center rounded-lg transition-colors"
            >
              See case studies
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Experience highlights" className="bg-[#EEF7F6]">
        <div className="max-w-[1120px] mx-auto px-6 py-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {proofItems.map((item) => (
            <div key={item.metric}>
              <div className="font-heading text-[28px] md:text-[32px] font-bold text-[#0F3D3E] leading-tight">
                {item.metric}
              </div>
              <p className="mt-1 text-[#12201F] text-[16px] md:text-[17px]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
