import Image from "next/image";
import { TrackedLink } from "../analytics/TrackedLink";

export function FounderSection() {
  return (
    <section id="about" className="bg-[#EEF7F6] scroll-mt-24">
      <div className="max-w-[1120px] mx-auto px-6 py-16 md:py-[72px] flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-10">
        <div className="flex items-center gap-6 md:flex-col md:items-start md:w-[280px] shrink-0">
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-36 md:h-36 rounded-2xl border-4 border-white shadow-sm overflow-hidden shrink-0">
            <Image
              src="/umesh-profile.webp"
              alt="Umesh Chaurasiya, NetSuite SuiteCommerce and SuiteScript Consultant"
              fill
              sizes="(max-width: 768px) 112px, 144px"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-[#0F766E] mb-1">
              About Us
            </p>
            <h2 className="font-heading text-2xl sm:text-[28px] md:text-[32px] font-bold leading-[1.2] text-[#12201F]">
              Led by the person who builds
            </h2>
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-3">
          <p className="text-[17px] text-[#12201F]">
            <strong>Umesh Chaurasiya</strong>, Founder and Lead Consultant
          </p>
          <p className="text-[17px] text-[#12201F] leading-relaxed">
            Mercurion Consulting is an India-based NetSuite consultancy working directly with US merchants, NetSuite agencies, and growing eCommerce brands worldwide. We take hands-on technical ownership of SuiteCommerce Advanced storefronts, SuiteScript 2.x automation, and ERP integrations—from requirements and architecture through releases and production support.
          </p>
          <p className="text-[17px] text-[#12201F] leading-relaxed">
            With 15 years in web development, including 8+ years leading SuiteCommerce Advanced delivery across 10+ live storefronts in retail, wholesale, industrial, and gifting, Umesh stays close to your project from the first call to release—bringing both ERP-side depth and Angular frontend leadership when both systems need to move together.
          </p>
          <div className="flex flex-wrap items-center gap-6 pt-1">
            <a
              href="https://www.linkedin.com/in/uc1990/"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
            >
              View LinkedIn profile
            </a>
            <a
              href="https://github.com/chaurasiyaumesh9"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 inline-flex items-center font-medium text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
            >
              GitHub
            </a>
            <TrackedLink
              href="mailto:contact@mercurionconsulting.com"
              eventName="email_click"
              eventParams={{ link_location: "founder_section" }}
              className="min-h-11 inline-flex items-center font-medium text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
            >
              Email Umesh
            </TrackedLink>
          </div>
        </div>
      </div>
    </section>
  );
}
