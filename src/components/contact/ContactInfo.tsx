import { Leaf, Mail, Phone } from "lucide-react";

export default function ContactInfo() {
  return (
    <aside className="rounded-[12px] border border-[rgba(201,168,76,0.2)] border-l-[3px] border-l-gold bg-beige p-6 sm:p-8">
      <div className="space-y-8">
        <div>
          <div className="mb-3 flex items-center gap-2 text-gold">
            <Mail className="h-5 w-5" strokeWidth={1.5} />
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-rich-dark">
              Email Us
            </p>
          </div>
          <a
            href="mailto:premiumcashews@aroha.com"
            className="text-sm text-medium-text transition-colors hover:text-gold sm:text-base"
          >
            premiumcashews@aroha.com
          </a>
        </div>

        <div>
          <div className="mb-3 flex items-center gap-2 text-gold">
            <Phone className="h-5 w-5" strokeWidth={1.5} />
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-rich-dark">
              Orders & Enquiries
            </p>
          </div>
          <a
            href="tel:+919187239434"
            className="text-sm text-medium-text transition-colors hover:text-gold sm:text-base"
          >
            +91 9187239434
          </a>
        </div>
      </div>

      <Leaf
        className="mt-10 h-8 w-8 text-gold opacity-60"
        strokeWidth={1.25}
        aria-hidden="true"
      />
    </aside>
  );
}
