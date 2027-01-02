import Link from "next/link";

const services = [
  {
    title: "SuiteCommerce Advanced Development",
    description:
      "Storefront customization across checkout, cart, PLP, and PDP; SCA theme and extension development; and controlled version upgrades for production eCommerce sites.",
    href: "/services/suitecommerce-development",
    linkLabel: "Explore SuiteCommerce development",
    extraHref: "/services/suitecommerce-consultant",
    extraLabel: "SuiteCommerce consultant",
  },
  {
    title: "SuiteScript Development",
    description:
      "SuiteScript 2.x development including Map/Reduce, Scheduled, Suitelet, User Event, Client Scripts, and Scriptable Cart automation.",
    href: "/services/suitescript-development",
    linkLabel: "Explore SuiteScript development",
  },
  {
    title: "NetSuite System Integrations",
    description:
      "Celigo iPaaS, ShipHawk, Mailchimp, WooCommerce–NetSuite sync, and REST/SOAP API integrations designed around reliable business workflows.",
    href: "/services/netsuite-integrations",
    linkLabel: "Explore NetSuite integrations",
  },
  {
    title: "Angular Frontend Engineering",
    description:
      "A complementary capability for teams modernizing storefront or internal-tool frontends alongside NetSuite, backed by enterprise tax-compliance application delivery using ngRx, RxJS, and ag-grid.",
    href: "/services/angular-consultant",
    linkLabel: "Explore Angular consulting",
  },
];

export function ConsultingServices() {
  return (
    <section
      id="services"
      className="bg-white py-16 md:py-20 scroll-mt-24"
    >
      <div className="max-w-[1120px] mx-auto px-6 flex flex-col gap-8">
        <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-[#12201F]">
          What we do
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((service) => (
            <article
              key={service.title}
              className="border border-[#D5E5E3] rounded-xl p-7 bg-white flex flex-col justify-between gap-4"
            >
              <div>
                <h3 className="font-heading text-[21px] font-bold text-[#12201F] mb-2">
                  {service.title}
                </h3>
                <p className="text-[#12201F] text-[16px] md:text-[17px] leading-relaxed">
                  {service.description}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-6">
                <Link
                  href={service.href}
                  className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                >
                  {service.linkLabel}
                </Link>
                {"extraHref" in service && service.extraHref && (
                  <Link
                    href={service.extraHref}
                    className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] transition-colors"
                  >
                    {service.extraLabel}
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="bg-[#FFF7E6] rounded-xl p-7 flex flex-wrap gap-4 items-center justify-between">
          <div className="max-w-2xl">
            <h3 className="font-heading text-[21px] font-bold text-[#12201F] mb-2">
              SuiteScript 2.1 migration
            </h3>
            <p className="text-[#12201F] text-[16px] md:text-[17px] leading-relaxed">
              Scripts on 1.0, 2.0 or 2.x stop working in NetSuite 2028.2. We audit, convert and test them.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/services/suitescript-2-1-migration"
              className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] underline-offset-4 hover:underline"
            >
              SuiteScript 2.1 migration services
            </Link>
            <Link
              href="/#contact"
              className="min-h-11 inline-flex items-center font-bold text-[#0F766E] hover:text-[#0F3D3E] underline-offset-4 hover:underline"
            >
              Ask for a script audit
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
