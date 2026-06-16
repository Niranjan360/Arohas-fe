"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, ShoppingCart, X } from "lucide-react";
import logo from "@/app/assets/logo.jpg";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About Us" },
  { href: "/shop", label: "Shop" },
  { href: "/#benefits", label: "Benefits" },
  { href: "/contact", label: "Contact Us" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { itemCount } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return pathname === "/";
    return pathname === href;
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-cream transition-shadow duration-300",
        scrolled
          ? "border-b border-[rgba(201,168,76,0.35)] shadow-[0_2px_16px_rgba(180,140,60,0.08)]"
          : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="relative z-10 shrink-0" aria-label="Arohas home">
          <Image
            src={logo}
            alt="Arohas Premium Cashews"
            width={120}
            height={48}
            className="h-10 w-auto object-contain sm:h-11"
            priority
          />
        </Link>

        <nav
          className="hidden items-center gap-6 lg:flex lg:gap-8"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "border-b-2 border-transparent pb-1 text-[13px] font-medium uppercase tracking-[0.08em] text-rich-dark transition-colors duration-300 hover:border-gold",
                isActive(link.href) && "border-gold text-gold"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="relative z-10 flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center text-rich-dark transition-colors hover:text-gold"
            aria-label="Search"
          >
            <Search className="h-5 w-5" strokeWidth={1.5} />
          </button>

          <Link
            href="/cart"
            className="relative flex h-11 w-11 items-center justify-center text-rich-dark transition-colors hover:text-gold"
            aria-label={`Cart, ${itemCount} items`}
          >
            <ShoppingCart className="h-5 w-5" strokeWidth={1.5} />
            {itemCount > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-rich-dark">
                {itemCount > 9 ? "9+" : itemCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center text-rich-dark transition-colors hover:text-gold lg:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? (
              <X className="h-6 w-6" strokeWidth={1.5} />
            ) : (
              <Menu className="h-6 w-6" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      <AnimateMobileNav open={menuOpen} isActive={isActive} />
    </header>
  );
}

function AnimateMobileNav({
  open,
  isActive,
}: {
  open: boolean;
  isActive: (href: string) => boolean;
}) {
  if (!open) return null;

  return (
    <nav
      id="mobile-nav"
      className="border-t border-[rgba(201,168,76,0.25)] bg-cream px-4 py-4 lg:hidden"
      aria-label="Mobile navigation"
    >
      <ul className="flex flex-col gap-1">
        {navLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={cn(
                "flex min-h-11 items-center border-b border-[rgba(201,168,76,0.15)] py-3 text-sm font-medium uppercase tracking-[0.08em] text-rich-dark transition-colors last:border-b-0 hover:text-gold",
                isActive(link.href) && "text-gold"
              )}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
