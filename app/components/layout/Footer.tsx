import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { TrackedLink } from "../analytics/TrackedLink";

export function Footer() {
  return (
    <footer className="bg-linear-to-r from-slate-900 via-blue-950 to-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-10">
          <div>
            <h4 className="text-slate-200 text-sm font-semibold mb-4">Services</h4>
            <ul className="space-y-0 text-sm">
              <li>
                <Link href="/#services" className="text-slate-400 hover:text-slate-200 transition-colors inline-flex items-center min-h-11 py-2">
                  SuiteCommerce Advanced Development
                </Link>
              </li>
              <li>
                <Link href="/#services" className="text-slate-400 hover:text-slate-200 transition-colors inline-flex items-center min-h-11 py-2">
                  SuiteScript Development
                </Link>
              </li>
              <li>
                <Link href="/#services" className="text-slate-400 hover:text-slate-200 transition-colors inline-flex items-center min-h-11 py-2">
                  NetSuite System Integrations
                </Link>
              </li>
              <li>
                <Link href="/#services" className="text-slate-400 hover:text-slate-200 transition-colors inline-flex items-center min-h-11 py-2">
                  Angular Frontend Engineering
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-200 text-sm font-semibold mb-4">Resources</h4>
            <ul className="space-y-0 text-sm">
              <li>
                <Link href="/#professional-projects" className="text-slate-400 hover:text-slate-200 transition-colors inline-flex items-center min-h-11 py-2">
                  NetSuite Case Studies
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="text-slate-400 hover:text-slate-200 transition-colors inline-flex items-center min-h-11 py-2">
                  Hire a NetSuite Consultant
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-200 text-sm font-semibold mb-4">Company</h4>
            <ul className="space-y-0 text-sm">
              <li>
                <Link href="/#about" className="text-slate-400 hover:text-slate-200 transition-colors inline-flex items-center min-h-11 py-2">
                  About Mercurion Consulting
                </Link>
              </li>
              <li>
                <Link href="/#approach" className="text-slate-400 hover:text-slate-200 transition-colors inline-flex items-center min-h-11 py-2">
                  Technical Delivery Approach
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-slate-200 transition-colors inline-flex items-center min-h-11 py-2">
                  Contact & Consultation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-slate-200 text-sm font-semibold mb-4">Connect</h4>
            <div className="flex items-center gap-2">
              <TrackedLink
                href="mailto:contact@mercurionconsulting.com"
                eventName="email_click"
                eventParams={{ link_location: "footer_social" }}
                className="text-gray-400 hover:text-blue-400 transition-colors min-w-11 min-h-11 inline-flex items-center justify-center"
                aria-label="Email"
              >
                <Mail size={20} />
              </TrackedLink>
              <a
                href="https://www.linkedin.com/in/uc1990/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-colors min-w-11 min-h-11 inline-flex items-center justify-center"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com/chaurasiyaumesh9"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-colors min-w-11 min-h-11 inline-flex items-center justify-center"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">© 2026 Mercurion Consulting. All rights reserved.</p>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/sitemap.xml" className="text-slate-400 hover:text-slate-200 transition-colors inline-flex items-center min-h-11 px-1">
              Sitemap
            </Link>
            <TrackedLink
              href="mailto:contact@mercurionconsulting.com"
              eventName="email_click"
              eventParams={{ link_location: "footer_bottom" }}
              className="text-slate-400 hover:text-slate-200 transition-colors inline-flex items-center min-h-11 px-1"
            >
              contact@mercurionconsulting.com
            </TrackedLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
