import Image from "next/image";
import Link from "next/link";

const services = [
  { title: "SuiteCommerce Advanced Development", description: "Storefront customization across checkout, cart, PLP, and PDP; SCA theme and extension development; and controlled version upgrades for production eCommerce sites.", image: "/services_1.webp" },
  { title: "SuiteScript Development", description: "SuiteScript 2.x development including Map/Reduce, Scheduled, Suitelet, User Event, Client Scripts, and Scriptable Cart automation.", image: "/services_2.webp" },
  { title: "NetSuite System Integrations", description: "Celigo iPaaS, ShipHawk, Mailchimp, WooCommerce–NetSuite sync, and REST/SOAP API integrations designed around reliable business workflows.", image: "/services_3.webp" },
  { title: "Angular Frontend Engineering", description: "A complementary capability for teams modernizing storefront or internal-tool frontends alongside NetSuite, backed by enterprise tax-compliance application delivery using ngRx, RxJS, and ag-grid.", image: "/services_4.webp" },
];

export function ConsultingServices() {
  return <section id="services" className="bg-white py-14 md:py-20 scroll-mt-24"><div className="max-w-7xl mx-auto px-6 md:px-8"><div className="text-center mb-12"><h2 className="text-3xl sm:text-4xl text-slate-900 mb-4">NetSuite Consulting Services</h2><p className="text-lg text-slate-600">Technical ownership for SuiteCommerce storefronts, NetSuite automation, and connected eCommerce operations.</p></div><div className="space-y-8">{services.map((service, index) => { const isReversed = index % 2 !== 0; return <div key={service.title} className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"><div className={isReversed ? "md:order-2" : "md:order-1"}><div className="rounded-2xl overflow-hidden shadow-sm"><Image src={service.image} alt={service.title} width={1200} height={720} sizes="(max-width: 768px) 100vw, 50vw" className="w-full h-80 object-cover" /></div></div><div className={isReversed ? "md:order-1" : "md:order-2"}><h3 className="text-xl text-slate-900">{service.title}</h3><p className="mt-2 text-slate-700 text-[1rem] leading-relaxed">{service.description}</p><div className="mt-6"><Link href="/contact" aria-label={`Discuss This Service: ${service.title}`} className="inline-block bg-slate-800 text-white px-8 py-3 rounded-md text-base font-medium">Discuss This Service</Link></div></div></div>; })}</div></div></section>;
}
