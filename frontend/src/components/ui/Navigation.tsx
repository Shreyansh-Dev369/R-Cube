"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RCubeLogo } from "@/components/branding/RCubeLogo";
import { ArrowRight, PlusCircle, ShieldCheck } from "lucide-react";

export const Navigation: React.FC = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Passive scroll listener for Apple-style header transformation
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer when route changes or ESC key pressed
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const primaryNavLinks = [
    { label: "Marketplace", href: "/marketplace" },
    { label: "Categories", href: "/categories" },
    { label: "Materials", href: "/materials" },
    { label: "How it works", href: "/how-it-works" },
    { label: "For businesses", href: "/suppliers" },
  ];

  const extendedMobileLinks = [
    { label: "Marketplace", href: "/marketplace" },
    { label: "Categories Index", href: "/categories" },
    { label: "Materials Catalog", href: "/materials" },
    { label: "How it works", href: "/how-it-works" },
    { label: "For businesses", href: "/suppliers" },
    { label: "Buyer Procurement", href: "/buyers" },
    { label: "Quality Standards", href: "/quality" },
    { label: "Traceability Ledger", href: "/traceability" },
    { label: "Logistics Fleet", href: "/logistics" },
    { label: "AI Vision Grading", href: "/ai-intelligence" },
    { label: "About R³", href: "/about" },
    { label: "Contact Enterprise", href: "/contact" },
  ];

  // Header appearance: on home hero before scroll, use dark overlay; everywhere else use warm mineral ivory
  const isDarkHero = pathname === "/" && !isScrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] flex items-center transition-all duration-300 select-none ${
          isDarkHero
            ? "bg-[#131715]/85 backdrop-blur-md border-b border-white/10 text-white"
            : "bg-[#F3F0E8]/92 backdrop-blur-md border-b border-[#E2DDD1] text-[#181B19] shadow-[0_2px_16px_rgba(24,27,25,0.03)]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between">
          
          {/* Left: Brand Identity */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D47C5C] rounded"
            aria-label="R³ — R Cube Home"
          >
            <RCubeLogo size="sm" variant={isDarkHero ? "dark" : "light"} />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 font-sans text-xs tracking-wider uppercase font-semibold">
            {primaryNavLinks.map((link) => {
              const isActive = pathname === link.href || (link.href === "/materials" && pathname.startsWith("/materials"));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`transition-all duration-200 py-1.5 relative ${
                    isDarkHero
                      ? isActive
                        ? "text-white font-bold"
                        : "text-white/70 hover:text-white"
                      : isActive
                        ? "text-[#181B19] font-bold"
                        : "text-[#181B19]/70 hover:text-[#181B19]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#D47C5C] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Side Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/login"
              className={`font-mono text-xs px-3.5 py-1.5 rounded-full transition-colors font-semibold ${
                isDarkHero
                  ? "text-white/75 hover:text-white"
                  : "text-[#181B19]/75 hover:text-[#181B19]"
              }`}
            >
              Sign in
            </Link>

            <Link
              href="/register"
              className="font-mono text-xs font-semibold bg-[#183D30] hover:bg-[#235242] text-white px-4 py-2 rounded-full transition-all duration-200 flex items-center gap-1.5 shadow-sm hover:shadow active:scale-[0.98] border border-[#183D30]"
            >
              <PlusCircle className="w-3.5 h-3.5 text-[#D47C5C]" />
              <span>List Materials</span>
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="md:hidden flex items-center gap-2">
            <Link
              href="/marketplace"
              className={`font-mono text-[11px] px-3 py-1 rounded-full font-semibold border ${
                isDarkHero
                  ? "bg-white/10 border-white/20 text-white"
                  : "bg-[#FBFAF6] border-[#E2DDD1] text-[#181B19]"
              }`}
            >
              Explore
            </Link>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`relative w-9 h-9 flex items-center justify-center focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D47C5C] rounded-full border transition-colors ${
                isDarkHero
                  ? "border-white/20 bg-white/10 text-white"
                  : "border-[#E2DDD1] bg-[#FBFAF6] text-[#181B19]"
              }`}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              <div className="w-4 h-3.5 flex flex-col justify-between">
                <span
                  className={`w-full h-[1.5px] rounded-full transition-all duration-300 origin-center ${
                    isDarkHero ? "bg-white" : "bg-[#181B19]"
                  } ${mobileMenuOpen ? "rotate-45 translate-y-[6px]" : ""}`}
                />
                <span
                  className={`w-full h-[1.5px] rounded-full transition-all duration-200 ${
                    isDarkHero ? "bg-white" : "bg-[#181B19]"
                  } ${mobileMenuOpen ? "opacity-0" : "opacity-100"}`}
                />
                <span
                  className={`w-full h-[1.5px] rounded-full transition-all duration-300 origin-center ${
                    isDarkHero ? "bg-white" : "bg-[#181B19]"
                  } ${mobileMenuOpen ? "-rotate-45 -translate-y-[6px]" : ""}`}
                />
              </div>
            </button>
          </div>

        </div>
      </header>

      {/* Full-Screen Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#F3F0E8]/98 backdrop-blur-2xl flex flex-col justify-between pt-24 pb-8 px-6 overflow-y-auto animate-in fade-in duration-200"
          style={{ paddingTop: "calc(5.5rem + env(safe-area-inset-top, 0px))" }}
        >
          {/* Navigation Links */}
          <div className="flex flex-col gap-1">
            <div className="font-mono text-[10px] tracking-widest uppercase text-[#6E706A] mb-3 pb-2 border-b border-[#E2DDD1] flex items-center justify-between">
              <span>R³ Directory Index</span>
              <span>2026/V1</span>
            </div>

            {extendedMobileLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xl font-display font-medium py-2.5 flex items-center justify-between border-b border-[#E2DDD1]/60 transition-colors ${
                    isActive ? "text-[#D47C5C] font-semibold" : "text-[#181B19] hover:text-[#183D30]"
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowRight className={`w-4 h-4 ${isActive ? "text-[#D47C5C]" : "text-[#A9AAA3]"}`} />
                </Link>
              );
            })}
          </div>

          {/* Mobile Bottom Conversion Block */}
          <div className="pt-6 border-t border-[#E2DDD1] flex flex-col gap-3">
            <Link
              href="/register"
              className="w-full py-3.5 bg-[#183D30] text-white rounded-xl font-mono text-xs font-semibold uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-sm"
            >
              <PlusCircle className="w-4 h-4 text-[#D47C5C]" />
              <span>List Industrial Surplus</span>
            </Link>

            <div className="flex items-center justify-between gap-3 pt-1">
              <Link
                href="/login"
                className="flex-1 py-2.5 bg-[#FBFAF6] border border-[#E2DDD1] rounded-lg font-mono text-xs text-[#181B19] text-center font-medium"
              >
                Sign In
              </Link>
              <Link
                href="/contact"
                className="flex-1 py-2.5 bg-[#FBFAF6] border border-[#E2DDD1] rounded-lg font-mono text-xs text-[#181B19] text-center font-medium"
              >
                Enterprise Support
              </Link>
            </div>

            <div className="text-center font-mono text-[10px] text-[#6E706A] pt-2 flex items-center justify-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#183D30]" />
              <span>Accredited Assays · 100% Escrow Custody</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
