"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { COMPANY } from "@/data/company";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

export function Navbar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/services", label: t.nav.services },
    { href: "/projects", label: t.nav.projects },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/videos", label: t.nav.videos },
    { href: "/testimonials", label: t.nav.reviews },
    { href: "/contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary Navigation"
          className={cn(
            "flex items-center justify-between gap-3 rounded-full px-4 sm:px-5 py-2.5 transition-all duration-500",
            scrolled
              ? "bg-white/90 backdrop-blur-xl border border-[#0a192f]/10 shadow-[0_14px_40px_rgba(10,25,47,0.1)]"
              : "bg-white/75 backdrop-blur-md border border-[#0a192f]/10 shadow-sm"
          )}
        >
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <Image
              src="/brand/alyasin-logo-mark.png"
              alt="ALYASIN CONSTRUCTION LTD Logo"
              width={44}
              height={38}
              priority
              className="h-9 w-10 rounded-xl object-cover border border-[#e5a93c]/50 shadow-md shrink-0"
            />
            <div className="leading-none whitespace-nowrap">
              <span className="block font-display text-sm font-bold tracking-[0.14em] text-[#0a192f] group-hover:text-[#c98a1e] transition-colors">
                {COMPANY.brandName}
              </span>
              <span className="block font-mono text-[8.5px] tracking-[0.16em] text-[#475569] uppercase">
                Construction Ltd
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {navLinks.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative whitespace-nowrap shrink-0 px-2.5 xl:px-3 py-2 text-[11px] xl:text-xs font-semibold tracking-wide uppercase transition-colors",
                    active ? "text-[#c98a1e]" : "text-[#0a192f]/75 hover:text-[#0a192f]"
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-x-2.5 -bottom-0.5 h-[2px] rounded-full bg-[#e5a93c]"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <LanguageSwitcher className="hidden sm:inline-flex shrink-0" />

            <a
              href={COMPANY.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="hidden xl:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full border border-[#0a192f]/15 bg-[#0a192f]/[0.04] px-3 py-2 text-xs font-mono text-[#0a192f] hover:border-[#25D366] hover:text-[#15803d] transition-colors"
            >
              <FaWhatsapp className="h-4 w-4 text-[#25D366] shrink-0" />
              <span className="hidden 2xl:inline">WhatsApp</span>
            </a>

            <Link
              href="/contact"
              className="hidden md:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full bg-[#0a192f] px-4 py-2 text-xs font-semibold text-[#e5a93c] hover:bg-[#13294b] transition-all shadow-sm"
            >
              {t.nav.getQuote}
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-[#0a192f]/15 bg-[#0a192f]/5 text-[#0a192f]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden mx-4 mt-2 rounded-3xl bg-white/95 backdrop-blur-xl border border-[#0a192f]/10 p-6 shadow-2xl"
          >
            <div className="flex flex-col gap-2">
              <div className="mb-2 flex justify-center sm:hidden">
                <LanguageSwitcher />
              </div>

              {navLinks.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                      active
                        ? "bg-[#e5a93c]/15 text-[#c98a1e]"
                        : "text-[#0a192f]/80 hover:bg-[#0a192f]/5 hover:text-[#0a192f]"
                    )}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-50" />
                  </Link>
                );
              })}
              <div className="mt-3 pt-4 border-t border-[#0a192f]/10 flex flex-col gap-3">
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 py-3 text-sm font-mono text-[#15803d]"
                >
                  <FaWhatsapp className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
