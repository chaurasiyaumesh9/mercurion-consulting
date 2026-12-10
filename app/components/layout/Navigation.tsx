"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { type MouseEvent, useState } from "react";

const menuItems = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },  
  { label: "Case Studies", href: "/#professional-projects" },
  { label: "Why Work With Me", href: "/#approach" },
  { label: "Contact", href: "/#contact" },
];

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const handleLogoClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== "/") return;
    e.preventDefault();
    setIsMenuOpen(false);

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-linear-to-r from-slate-900 via-blue-950 to-slate-900 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex justify-between items-center h-20">
          <Link
            href="/"
            onClick={handleLogoClick}
            className="text-slate-300 text-lg tracking-tight inline-flex items-center min-h-11"
          >
            <span className="block md:hidden">Mercurion Consulting</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-slate-300 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden text-slate-300 hover:text-white min-w-11 min-h-11 inline-flex items-center justify-center -mr-2"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-6 border-t border-slate-700">
            <div className="flex flex-col gap-4">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-slate-300 hover:text-white transition-colors min-h-11 inline-flex items-center"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
