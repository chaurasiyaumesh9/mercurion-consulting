import { Navigation } from "@/app/components/layout/Navigation";
import { Breadcrumbs } from "@/app/components/ui/Breadcrumbs";
import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function BlogsPage() {
  const breadcrumbItems = [{ label: "Insights", href: "/blogs" }];
  return <main className="min-h-screen bg-gray-50"><Navigation /><section className="py-14 md:py-20 scroll-mt-24"><div className="max-w-7xl mx-auto px-6 md:px-8 mb-8 mt-8"><Breadcrumbs items={breadcrumbItems} /></div><div className="bg-white border-y border-gray-200"><div className="max-w-4xl mx-auto px-6 md:px-8 py-20 text-center"><h1 className="text-3xl sm:text-4xl text-slate-900 mb-4">NetSuite & SuiteCommerce Insights</h1><p className="text-lg text-slate-600">Practical articles on SuiteCommerce Advanced, SuiteScript, NetSuite integrations, and eCommerce operations are coming soon.</p></div></div></section></main>;
}
