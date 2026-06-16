import { AtSign, Globe, Mail, Phone, Share2 } from "lucide-react";
import GoldDivider from "@/components/ui/GoldDivider";

const socialLinks = [
  { Icon: Globe, label: "Facebook" },
  { Icon: AtSign, label: "Twitter" },
  { Icon: Share2, label: "Instagram" },
];

export default function ContactBar() {
  return (
    <section className="border-t border-[rgba(201,168,76,0.2)] bg-beige">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 divide-y divide-[rgba(201,168,76,0.25)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <ContactItem
            icon={<Mail className="h-5 w-5" strokeWidth={1.5} />}
            label="Email Us"
            value="premiumcashews@aroha.com"
            href="mailto:premiumcashews@aroha.com"
          />
          <ContactItem
            icon={<Phone className="h-5 w-5" strokeWidth={1.5} />}
            label="Call Us"
            value="+91 9187239434"
            href="tel:+919187239434"
          />
          <div className="flex flex-col items-center gap-3 px-4 py-8 text-center sm:py-10">
            <Share2
              className="h-5 w-5 text-gold"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-rich-dark">
              Follow Us
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(201,168,76,0.35)] text-medium-text transition-all duration-300 hover:border-gold hover:text-gold"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <GoldDivider className="opacity-40" />
    </section>
  );
}

function ContactItem({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="group flex flex-col items-center gap-2 px-4 py-8 text-center transition-colors sm:py-10"
    >
      <span className="text-gold transition-transform duration-300 group-hover:scale-110">
        {icon}
      </span>
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-rich-dark">
        {label}
      </p>
      <p className="text-sm text-medium-text group-hover:text-gold">{value}</p>
    </a>
  );
}
