"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RCubeLogo } from "@/components/branding/RCubeLogo";
import { ArrowRight, PlusCircle, ArrowUpRight } from "lucide-react";

export const Navigation: React.FC = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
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
    { label: "Materials", href: "/materials" },
    { label: "How it works", href: "/how-it-works" },
    { label: "For businesses", href: "/suppliers" },
  ];

  const extendedMobileLinks = [
    { label: "Marketplace", href: "/marketplace" },
    { label: "Materials", href: "/materials" },
    { label: "How it works", href: "/how-it-works" },
    { label: "For businesses", href: "/suppliers" },
    { label: "Buyer Procurement", href: "/buyers" },
    { label: "Categories Index", href: "/categories" },
    { label: "AI Vision Grading", href: "/ai-intelligence" },
    { label: "Material Passport Ledger", href: "/traceability" },
    { label: "About R³", href: "/about" },
    { label: "Contact Enterprise", href: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 select-none ${
          scrolled || mobileMenuOpen
            ? "bg-obsidian-950/90 backdrop-blur-md border-b border-white/[0.08] shadow-lg py-3"
            : "bg-transparent py-4 border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Left: Brand Identity */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-1 focus-visible:ring-copper-400 rounded"
            aria-label="R³ — R Cube Home"
          >
            <RCubeLogo size="sm" />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 font-sans text-xs tracking-wide">
            {primaryNavLinks.map((link) => {
              const isActive = pathname === link.href || (link.href === "/materials" && pathname.startsWith("/materials"));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`transition-all duration-200 py-1 relative ${
                    isActive
                      ? "text-white font-semibold"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-copper-400 rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Side Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/login"
              className="font-mono text-xs text-white/70 hover:text-white px-3.5 py-1.5 rounded-full transition-colors"
            >
              Sign in
            </Link>

            <Link
              href="/register"
              className="font-mono text-xs font-semibold bg-white/10 hover:bg-copper-500 hover:text-white border border-white/20 hover:border-copper-400 text-white px-4 py-1.5 rounded-full transition-all duration-200 flex items-center gap-1.5 shadow-sm"
            >
              <PlusCircle className="w-3.5 h-3.5 text-copper-400 group-hover:text-white" />
              <span>List Materials</span>
            </Link>
          </div>

          {/* Mobile Animated Hamburger Button */}
          <div className="md:hidden flex items-center gap-2">
            <Link
              href="/marketplace"
              className="font-mono text-[11px] bg-white/10 border border-white/15 text-white px-2.5 py-1 rounded-full font-medium"
            >
              Explore
            </Link>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="relative w-9 h-9 flex items-center justify-center text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-copper-400 rounded-full border border-white/10 bg-obsidian-900/60"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              <div className="w-4 h-3.5 flex flex-col justify-between">
                <span
                  className={`w-full h-[1.5px] bg-white rounded-full transition-all duration-300 origin-center ${
                    mobileMenuOpen ? "rotate-45 translate-y-[6px]" : ""
                  }`}
                />
                <span
                  className={`w-full h-[1.5px] bg-white rounded-full transition-all duration-200 ${
                    mobileMenuOpen ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`w-full h-[1.5px] bg-white rounded-full transition-all duration-300 origin-center ${
                    mobileMenuOpen ? "-rotate-45 -translate-y-[6px]" : ""
                  }`}
                />
              </div>
            </button>
          </div>

        </div>
      </header>

      {/* Full-Screen Dark Mobile Navigation Layer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-obsidian-950/98 backdrop-blur-2xl flex flex-col justify-between pt-24 pb-8 px-6 overflow-y-auto animate-in fade-in duration-200"
          style={{ paddingTop: "calc(5.5rem + env(safe-area-inset-top, 0px))" }}
        >
          {/* Navigation Links with Generous Spacing */}
          <div className="flex flex-col gap-5 max-w-sm mx-auto w-full">
            <div className="font-mono text-[10px] text-copper-400 uppercase tracking-widest pb-1 border-b border-white/10">
              NAVIGATION
            </div>
            
            <div className="flex flex-col gap-3.5">
              {extendedMobileLinks.map((link, idx) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-sans text-xl font-medium text-white/80 hover:text-white flex items-center justify-between py-1 transition-colors"
                  style={{ animationDelay: `${idx * 40}ms` }}
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 text-white/30" />
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom Primary Actions */}
          <div className="max-w-sm mx-auto w-full pt-8 border-t border-white/10 flex flex-col gap-3 font-mono text-xs">
            <Link
              href="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3.5 bg-copper-500 hover:bg-copper-400 text-white font-semibold rounded-full text-center flex items-center justify-center gap-2 shadow-lg"
            >
              <PlusCircle className="w-4 h-4" />
              <span>List Materials</span>
            </Link>

            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 bg-obsidian-900 border border-white/15 text-white/90 hover:text-white rounded-full text-center"
            >
              Sign in
            </Link>

            <div className="text-center font-mono text-[10px] text-white/30 pt-2">
              R³ CUBE · REDUCE · REUSE · RECYCLE
            </div>
          </div>
        </div>
      )}
    </>
  );
};
