"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { type MouseEvent, useState } from "react";

const navItems = [
  { label: "Services", href: "/#services" },
  { label: "Case studies", href: "/#professional-projects" },
  { label: "How we work", href: "/#approach" },
  { label: "Blog", href: "/blogs" },
];

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const handleLogoClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== "/") return;
    e.preventDefault();
    setIsMenuOpen(false);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#D5E5E3]">
      <div className="max-w-[1120px] mx-auto px-6 py-4">
        <div className="flex justify-between items-center gap-4">
          <Link
            href="/"
            onClick={handleLogoClick}
            className="inline-flex items-center min-h-11 shrink-0"
            aria-label="Mercurion Consulting home"
          >
            <Image
              src="/mercurion-logo.svg"
              alt="Mercurion Consulting"
              width={165}
              height={44}
              priority
              unoptimized
              className="h-11 w-auto"
            />
          </Link>

          <nav
            aria-label="Main"
            className="hidden lg:flex items-center gap-6 font-medium text-[16px]"
          >
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[#12201F] hover:text-[#0F766E] transition-colors min-h-11 inline-flex items-center"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/#contact"
              className="bg-[#0F3D3E] text-white hover:bg-[#0F766E] px-5 min-h-11 inline-flex items-center rounded-lg transition-colors"
            >
              Book a consultation
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="lg:hidden text-[#0F3D3E] hover:text-[#0F766E] min-w-11 min-h-11 inline-flex items-center justify-center -mr-2"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>

        {isMenuOpen && (
          <nav
            aria-label="Mobile"
            className="lg:hidden pt-4 pb-2 mt-4 border-t border-[#D5E5E3]"
          >
            <div className="flex flex-col gap-1 font-medium">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-[#12201F] hover:text-[#0F766E] transition-colors min-h-11 inline-flex items-center"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/#contact"
                onClick={() => setIsMenuOpen(false)}
                className="mt-2 bg-[#0F3D3E] text-white hover:bg-[#0F766E] px-5 min-h-11 inline-flex items-center justify-center rounded-lg transition-colors"
              >
                Book a consultation
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
