import Image from "next/image";
import Link from "next/link";
import logo from "@/app/assets/logo.jpg";
import GoldDivider from "@/components/ui/GoldDivider";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About Us" },
  { href: "/shop", label: "Shop" },
  { href: "/#benefits", label: "Benefits" },
  { href: "/contact", label: "Contact Us" },
];

export default function Footer() {
  return (
    <footer className="bg-warm-dark text-footer-text">
      <GoldDivider className="opacity-60" />
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="flex flex-col items-center gap-6 text-center sm:gap-8">
          <Image
            src={logo}
            alt="Arohas Premium Cashews"
            width={100}
            height={40}
            className="h-12 w-auto brightness-110 contrast-90"
          />

          <nav
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-6"
            aria-label="Footer navigation"
          >
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs uppercase tracking-[0.1em] text-footer-text/80 transition-colors hover:text-gold-light sm:text-[13px]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <p className="text-xs text-footer-text/60 sm:text-sm">
            © 2024 Arohas Premium Cashews. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
