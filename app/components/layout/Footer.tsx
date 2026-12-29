import { Github, Linkedin, Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { TrackedLink } from "../analytics/TrackedLink";

export function Footer() {
  return (
    <footer className="bg-white border-t border-[#D5E5E3] text-[#12201F] py-12">
      <div className="max-w-[1120px] mx-auto px-6">
        <h2 className="sr-only">Footer navigation</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-3">
            <Link
              href="/"
              className="inline-flex items-center min-h-11"
              aria-label="Mercurion Consulting home"
            >
              <Image
                src="/mercurion-logo.svg"
                alt="Mercurion Consulting"
                width={150}
                height={40}
                unoptimized
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-sm text-[#4B5F5D] leading-relaxed">
              NetSuite SuiteCommerce Advanced, SuiteScript 2.x, and eCommerce integration consulting.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-[#12201F] text-sm font-bold mb-2">
              Services
            </h3>
            <ul className="space-y-0 text-sm">
              <li>
                <Link
                  href="/netsuite-consultant"
                  className="text-[#4B5F5D] hover:text-[#0F3D3E] transition-colors inline-flex items-center min-h-11 py-1"
                >
                  NetSuite Consultant
                </Link>
              </li>
              <li>
                <Link
                  href="/services/suitecommerce-development"
                  className="text-[#4B5F5D] hover:text-[#0F3D3E] transition-colors inline-flex items-center min-h-11 py-1"
                >
                  SuiteCommerce Advanced Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/suitecommerce-consultant"
                  className="text-[#4B5F5D] hover:text-[#0F3D3E] transition-colors inline-flex items-center min-h-11 py-1"
                >
                  SuiteCommerce Consultant
                </Link>
              </li>
              <li>
                <Link
                  href="/services/suitecommerce-support"
                  className="text-[#4B5F5D] hover:text-[#0F3D3E] transition-colors inline-flex items-center min-h-11 py-1"
                >
                  SuiteCommerce Support
                </Link>
              </li>
              <li>
                <Link
                  href="/services/suitescript-2-1-migration"
                  className="text-[#4B5F5D] hover:text-[#0F3D3E] transition-colors inline-flex items-center min-h-11 py-1"
                >
                  SuiteScript 2.1 Migration
                </Link>
              </li>
              <li>
                <Link
                  href="/netsuite-agency-partner"
                  className="text-[#4B5F5D] hover:text-[#0F3D3E] transition-colors inline-flex items-center min-h-11 py-1"
                >
                  White-Label for NetSuite Agencies
                </Link>
              </li>
              <li>
                <Link
                  href="/services/suitescript-development"
                  className="text-[#4B5F5D] hover:text-[#0F3D3E] transition-colors inline-flex items-center min-h-11 py-1"
                >
                  SuiteScript Development
                </Link>
              </li>
              <li>
                <Link
                  href="/services/netsuite-integrations"
                  className="text-[#4B5F5D] hover:text-[#0F3D3E] transition-colors inline-flex items-center min-h-11 py-1"
                >
                  NetSuite System Integrations
                </Link>
              </li>
              <li>
                <Link
                  href="/services/celigo-netsuite-integration"
                  className="text-[#4B5F5D] hover:text-[#0F3D3E] transition-colors inline-flex items-center min-h-11 py-1"
                >
                  Celigo NetSuite Integration
                </Link>
              </li>
              <li>
                <Link
                  href="/services/shopify-netsuite-integration"
                  className="text-[#4B5F5D] hover:text-[#0F3D3E] transition-colors inline-flex items-center min-h-11 py-1"
                >
                  Shopify NetSuite Integration
                </Link>
              </li>
              <li>
                <Link
                  href="/services/woocommerce-netsuite-integration"
                  className="text-[#4B5F5D] hover:text-[#0F3D3E] transition-colors inline-flex items-center min-h-11 py-1"
                >
                  WooCommerce NetSuite Integration
                </Link>
              </li>
              <li>
                <Link
                  href="/services/angular-consultant"
                  className="text-[#4B5F5D] hover:text-[#0F3D3E] transition-colors inline-flex items-center min-h-11 py-1"
                >
                  Angular Frontend Engineering
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-[#12201F] text-sm font-bold mb-2">
              Company
            </h3>
            <ul className="space-y-0 text-sm">
              <li>
                <Link
                  href="/case-studies"
                  className="text-[#4B5F5D] hover:text-[#0F3D3E] transition-colors inline-flex items-center min-h-11 py-1"
                >
                  NetSuite Case Studies
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="text-[#4B5F5D] hover:text-[#0F3D3E] transition-colors inline-flex items-center min-h-11 py-1"
                >
                  About Mercurion Consulting
                </Link>
              </li>
              <li>
                <Link
                  href="/#approach"
                  className="text-[#4B5F5D] hover:text-[#0F3D3E] transition-colors inline-flex items-center min-h-11 py-1"
                >
                  How We Work
                </Link>
              </li>
              <li>
                <Link
                  href="/blogs"
                  className="text-[#4B5F5D] hover:text-[#0F3D3E] transition-colors inline-flex items-center min-h-11 py-1"
                >
                  NetSuite Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[#4B5F5D] hover:text-[#0F3D3E] transition-colors inline-flex items-center min-h-11 py-1"
                >
                  Contact &amp; Consultation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-[#12201F] text-sm font-bold mb-2">
              Connect
            </h3>
            <div className="flex items-center gap-2">
              <TrackedLink
                href="mailto:contact@mercurionconsulting.com"
                eventName="email_click"
                eventParams={{ link_location: "footer_social" }}
                className="text-[#4B5F5D] hover:text-[#0F3D3E] transition-colors min-w-11 min-h-11 inline-flex items-center justify-center rounded-lg border border-[#D5E5E3]"
                aria-label="Email"
              >
                <Mail size={20} aria-hidden="true" />
              </TrackedLink>
              <a
                href="https://www.linkedin.com/in/uc1990/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4B5F5D] hover:text-[#0F3D3E] transition-colors min-w-11 min-h-11 inline-flex items-center justify-center rounded-lg border border-[#D5E5E3]"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} aria-hidden="true" />
              </a>
              <a
                href="https://github.com/chaurasiyaumesh9"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4B5F5D] hover:text-[#0F3D3E] transition-colors min-w-11 min-h-11 inline-flex items-center justify-center rounded-lg border border-[#D5E5E3]"
                aria-label="GitHub"
              >
                <Github size={20} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#D5E5E3] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#4B5F5D]">
          <p>© 2026 Mercurion Consulting Private Limited. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="text-[#4B5F5D] hover:text-[#0F3D3E] transition-colors inline-flex items-center min-h-11 px-1"
            >
              Contact
            </Link>
            <Link
              href="/sitemap.xml"
              className="text-[#4B5F5D] hover:text-[#0F3D3E] transition-colors inline-flex items-center min-h-11 px-1"
            >
              Sitemap
            </Link>
            <TrackedLink
              href="mailto:contact@mercurionconsulting.com"
              eventName="email_click"
              eventParams={{ link_location: "footer_bottom" }}
              className="text-[#4B5F5D] hover:text-[#0F3D3E] transition-colors inline-flex items-center min-h-11 px-1"
            >
              contact@mercurionconsulting.com
            </TrackedLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
