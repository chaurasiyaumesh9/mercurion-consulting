import { Mail, MapPin, Phone } from "lucide-react";
import { TrackedLink } from "../analytics/TrackedLink";
import ContactForm from "../forms/ContactForm";

export function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#0F3D3E] text-white py-16 md:py-20 scroll-mt-24"
    >
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h2 className="font-heading text-3xl md:text-[36px] font-bold leading-[1.2] text-white">
              Tell us what your store needs
            </h2>
            <p className="text-[#E2F3F1] text-lg leading-relaxed">
              Share the workflow, integration or storefront problem. A job description or RFP helps.
            </p>

            <div className="flex flex-col gap-2 pt-2">
              <TrackedLink
                href="mailto:contact@mercurionconsulting.com"
                eventName="email_click"
                eventParams={{ link_location: "contact_section" }}
                className="text-[#99F6E4] hover:text-white transition-colors inline-flex items-center gap-3 min-h-11 py-2 font-medium"
              >
                <Mail className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>contact@mercurionconsulting.com</span>
              </TrackedLink>

              <TrackedLink
                href="tel:+918407907092"
                eventName="phone_click"
                eventParams={{ link_location: "contact_section" }}
                className="text-[#99F6E4] hover:text-white transition-colors inline-flex items-center gap-3 min-h-11 py-2 font-medium"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>+91-8407907092</span>
              </TrackedLink>

              <div className="text-[#E2F3F1] inline-flex items-center gap-3 min-h-11 py-2">
                <MapPin className="w-5 h-5 shrink-0 text-[#99F6E4]" aria-hidden="true" />
                <span>Available for remote work worldwide</span>
              </div>
            </div>

            <div className="border-t border-white/15 pt-5 text-sm text-[#E2F3F1] leading-relaxed">
              We typically respond to all inquiries within 24–48 hours. For urgent matters, mention it in your message.
            </div>
          </div>

          <div className="lg:col-span-7 text-[#12201F]">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
