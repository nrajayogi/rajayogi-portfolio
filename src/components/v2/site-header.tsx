"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { label: "Work", href: "/#work", matchPrefix: "/work" },
  { label: "AI Workspace", href: "/ai-workspace", matchPrefix: "/ai-workspace" },
  { label: "About", href: "/about", matchPrefix: "/about" },
  {
    label: "Résumé",
    href: "/Rajayogi_Nandina_Resume.pdf",
    external: true,
    trackAction: "RESUME_VIEW",
    trackTitle: "Header Résumé PDF",
  },
  { label: "Contact", href: "/#contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isHome) {
      setScrolled(false);
      return;
    }

    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    firstMenuLinkRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const isActive = (matchPrefix?: string) => {
    if (!matchPrefix || !pathname) return false;
    return pathname === matchPrefix || pathname.startsWith(`${matchPrefix}/`);
  };

  const isIntegratedTop = isHome && !scrolled && !menuOpen;

  return (
    <header
      className={`${
        isHome ? "fixed top-0 inset-x-0" : "sticky top-0"
      } z-40 w-full transition-[background-color,border-color,backdrop-filter] duration-200 ${
        isIntegratedTop
          ? "bg-transparent border-b border-transparent"
          : "bg-[#F5F4EF]/95 backdrop-blur-sm border-b border-[#D8D7D1]"
      }`}
    >
      <div className="editorial-container">
        <div className="h-[72px] flex items-center justify-between gap-6">
          <Link
            href="/"
            className="inline-flex items-center min-h-[44px] text-[16px] font-medium tracking-[-0.01em] text-[#171717] hover:text-[#244BFF] transition-colors duration-150"
          >
            Rajayogi Nandina
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.matchPrefix);
              const linkClasses = `inline-flex items-center min-h-[44px] text-[16px] transition-colors duration-150 ${
                active
                  ? "text-[#171717] font-medium underline decoration-[#244BFF] decoration-2 underline-offset-[6px]"
                  : "text-[#555555] hover:text-[#171717]"
              }`;

              if (item.external) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-action={item.trackAction}
                    data-track-title={item.trackTitle}
                    className={linkClasses}
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <Link key={item.label} href={item.href} className={linkClasses}>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            ref={toggleBtnRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-primary-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-3.5 text-[16px] font-medium text-[#171717] border border-[#D8D7D1] rounded-[4px] bg-[#F5F4EF] hover:border-[#171717] transition-colors duration-150 cursor-pointer"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-primary-nav"
          role="dialog"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#D8D7D1] bg-[#F5F4EF]"
        >
          <nav aria-label="Mobile primary navigation" className="editorial-container py-4 flex flex-col">
            {NAV_ITEMS.map((item, idx) => {
              const active = isActive(item.matchPrefix);
              const linkClasses = `flex items-center min-h-[48px] text-[18px] border-b border-[#D8D7D1]/70 last:border-b-0 transition-colors duration-150 ${
                active ? "text-[#244BFF] font-medium" : "text-[#171717] hover:text-[#244BFF]"
              }`;

              if (item.external) {
                return (
                  <a
                    key={item.label}
                    ref={idx === 0 ? firstMenuLinkRef : undefined}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-action={item.trackAction}
                    data-track-title={item.trackTitle}
                    onClick={() => setMenuOpen(false)}
                    className={linkClasses}
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <Link
                  key={item.label}
                  ref={idx === 0 ? firstMenuLinkRef : undefined}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={linkClasses}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
