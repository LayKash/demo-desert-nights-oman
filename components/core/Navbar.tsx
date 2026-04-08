"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { content } from "@/lib/content";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileExpanded(null);
  }, [pathname]);

  const isHome = pathname === "/";
  const showSolid = scrolled || !isHome;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        showSolid
          ? "bg-neutral-900/95 backdrop-blur-sm shadow-luxury"
          : "bg-neutral-900/60 backdrop-blur-xl"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        <Link href="/" className="flex flex-col">
          <span className="text-xl font-serif text-secondary-300 uppercase tracking-widest">
            {content.business.name}
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-10">
          {content.navLinks.map((link) => (
            <div
              key={link.label}
              className="relative"
              onMouseEnter={() => link.children && setDropdown(link.label)}
              onMouseLeave={() => setDropdown(null)}
            >
              <Link
                href={link.href}
                className="flex items-center gap-1 font-serif text-sm tracking-wide text-neutral-300 hover:text-secondary-300 transition-colors duration-500"
              >
                {link.label}
                {link.children && <ChevronDown className="w-3.5 h-3.5" />}
              </Link>

              {link.children && dropdown === link.label && (
                <div className="absolute top-full left-0 pt-2">
                  <div className="bg-neutral-900 border border-neutral-700 shadow-luxury-lg py-2 min-w-[220px]">
                    {link.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block px-5 py-3 hover:bg-neutral-800 transition-colors"
                      >
                        <span className="text-sm font-medium text-neutral-200">{child.label}</span>
                        {child.sub && (
                          <span className="block text-xs text-neutral-500 mt-0.5">{child.sub}</span>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}

          <Link
            href="/contact"
            className="px-8 py-3 bg-primary-700 text-white text-sm font-semibold tracking-widest uppercase hover:opacity-90 transition-opacity"
          >
            Book Now
          </Link>
        </div>

        <button
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <Menu className="w-6 h-6 text-white" />
          )}
        </button>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden bg-neutral-900 border-t border-neutral-800 shadow-luxury-lg">
          <div className="px-6 py-4 space-y-1">
            {content.navLinks.map((link) => (
              <div key={link.label}>
                <div className="flex items-center justify-between">
                  <Link
                    href={link.href}
                    className="block py-3 text-sm font-medium text-neutral-200"
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <button
                      onClick={() =>
                        setMobileExpanded(mobileExpanded === link.label ? null : link.label)
                      }
                      className="p-2"
                    >
                      <ChevronDown
                        className={`w-4 h-4 text-neutral-400 transition-transform ${
                          mobileExpanded === link.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>
                {link.children && mobileExpanded === link.label && (
                  <div className="pl-4 pb-2 space-y-1">
                    {link.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block py-2 text-sm text-neutral-400"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              href="/contact"
              className="block w-full text-center py-3 mt-4 bg-primary-700 text-white text-sm font-medium tracking-wider uppercase"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
