import React, { useState, useEffect } from 'react';
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  Mail,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  QrCode,
  Layers,
  Building2,
  Recycle,
  Users,
  Landmark,
  Sparkles,
  Award,
  Globe2,
  FileCheck
} from 'lucide-react';
import { RecykalLogo } from './RecykalLogo';

interface NavbarProps {
  onOpenDemo: (role?: string) => void;
  onOpenLogin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDemo, onOpenLogin }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Banner Bar */}
      <div className="bg-recykal-forest text-slate-200 text-xs py-1.5 px-4 sm:px-8 border-b border-recykal-800/60 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 bg-recykal-500/20 text-recykal-300 border border-recykal-500/30 px-2 py-0.5 rounded-full text-[11px] font-medium">
              <Award className="w-3 h-3 text-recykal-400" />
              WEF Technology Pioneer
            </span>
            <span className="text-slate-300">
              Transforming Waste into Value with Cloud Circular Technology across Asia
            </span>
          </div>

          <div className="flex items-center gap-5 text-slate-300">
            <a
              href="tel:+917337334999"
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-recykal-400" />
              +91 73373 34999
            </a>
            <span className="text-recykal-800">|</span>
            <a
              href="mailto:contact@recykal.com"
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3 h-3 text-recykal-400" />
              contact@recykal.com
            </a>
            <span className="text-recykal-800">|</span>
            <a
              href="#epr-calculator"
              className="text-recykal-300 hover:text-white font-medium flex items-center gap-1"
            >
              <FileCheck className="w-3 h-3" />
              EPR Portal
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-slate-100'
            : 'bg-white py-4 border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center">
            <RecykalLogo />
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {/* Solutions Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('solutions')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-slate-700 hover:text-recykal-600 rounded-lg transition-colors group"
                aria-expanded={activeDropdown === 'solutions'}
              >
                Solutions
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>

              {activeDropdown === 'solutions' && (
                <div className="absolute top-full left-0 w-[580px] bg-white rounded-2xl shadow-xl border border-slate-100 p-6 grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
                  <a
                    href="#marketplace"
                    className="p-3.5 rounded-xl hover:bg-recykal-50/70 border border-transparent hover:border-recykal-100 transition-all flex gap-3 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-emerald-100 text-recykal-600 flex items-center justify-center flex-shrink-0 group-hover:bg-recykal-500 group-hover:text-white transition-colors">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 group-hover:text-recykal-600 flex items-center gap-1.5">
                        Recykal Marketplace
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 font-semibold px-1.5 py-0.5 rounded">
                          B2B
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        Digitally buy and sell verified scrap and secondary raw materials with transparent pan-India pricing.
                      </p>
                    </div>
                  </a>

                  <a
                    href="#sustainability-suite"
                    className="p-3.5 rounded-xl hover:bg-recykal-50/70 border border-transparent hover:border-recykal-100 transition-all flex gap-3 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-emerald-100 text-recykal-600 flex items-center justify-center flex-shrink-0 group-hover:bg-recykal-500 group-hover:text-white transition-colors">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 group-hover:text-recykal-600 flex items-center gap-1.5">
                        Sustainability Suite
                        <span className="text-[10px] bg-blue-100 text-blue-800 font-semibold px-1.5 py-0.5 rounded">
                          EPR
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        End-to-end CPCB compliant EPR fulfilment for plastic, e-waste, tyre, and battery regulations.
                      </p>
                    </div>
                  </a>

                  <a
                    href="#drs"
                    className="p-3.5 rounded-xl hover:bg-recykal-50/70 border border-transparent hover:border-recykal-100 transition-all flex gap-3 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-emerald-100 text-recykal-600 flex items-center justify-center flex-shrink-0 group-hover:bg-recykal-500 group-hover:text-white transition-colors">
                      <QrCode className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 group-hover:text-recykal-600 flex items-center gap-1.5">
                        Deposit Refund System
                        <span className="text-[10px] bg-amber-100 text-amber-800 font-semibold px-1.5 py-0.5 rounded">
                          DRS
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        Next-gen QR deposit schemes driving consumer return rates up to 98% in tourist & urban regions.
                      </p>
                    </div>
                  </a>

                  <a
                    href="#retrace"
                    className="p-3.5 rounded-xl hover:bg-recykal-50/70 border border-transparent hover:border-recykal-100 transition-all flex gap-3 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-emerald-100 text-recykal-600 flex items-center justify-center flex-shrink-0 group-hover:bg-recykal-500 group-hover:text-white transition-colors">
                      <Layers className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 group-hover:text-recykal-600">
                        ReTrace™
                      </div>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        SKU-level packaging serialization and cradle-to-cradle digital material passports.
                      </p>
                    </div>
                  </a>

                  <div className="col-span-2 bg-slate-50 p-3 rounded-xl flex items-center justify-between border border-slate-100">
                    <span className="text-xs text-slate-600 font-medium flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-recykal-500" />
                      Explore Secondary Raw Materials (rPET, rHDPE, rPP, Metals)
                    </span>
                    <a
                      href="#marketplace"
                      className="text-xs font-bold text-recykal-600 hover:text-recykal-700 flex items-center gap-1"
                    >
                      Browse Catalog <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Who We Serve Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('stakeholders')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-slate-700 hover:text-recykal-600 rounded-lg transition-colors group"
                aria-expanded={activeDropdown === 'stakeholders'}
              >
                Who We Serve
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>

              {activeDropdown === 'stakeholders' && (
                <div className="absolute top-full left-0 w-[420px] bg-white rounded-2xl shadow-xl border border-slate-100 p-4 space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  <a
                    href="#stakeholders-brands"
                    className="p-3 rounded-xl hover:bg-recykal-50/70 border border-transparent hover:border-recykal-100 transition-all flex gap-3 group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-emerald-50 text-recykal-600 flex items-center justify-center flex-shrink-0 group-hover:bg-recykal-500 group-hover:text-white transition-colors">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 group-hover:text-recykal-600">
                        Brands & PIBOs
                      </div>
                      <p className="text-xs text-slate-500">
                        CPCB compliance, audit-proof credits, and PCR material procurement.
                      </p>
                    </div>
                  </a>

                  <a
                    href="#stakeholders-recyclers"
                    className="p-3 rounded-xl hover:bg-recykal-50/70 border border-transparent hover:border-recykal-100 transition-all flex gap-3 group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-emerald-50 text-recykal-600 flex items-center justify-center flex-shrink-0 group-hover:bg-recykal-500 group-hover:text-white transition-colors">
                      <Recycle className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 group-hover:text-recykal-600">
                        Certified Recyclers
                      </div>
                      <p className="text-xs text-slate-500">
                        Consistent feedstock supply, digital invoices, and direct enterprise buyers.
                      </p>
                    </div>
                  </a>

                  <a
                    href="#stakeholders-aggregators"
                    className="p-3 rounded-xl hover:bg-recykal-50/70 border border-transparent hover:border-recykal-100 transition-all flex gap-3 group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-emerald-50 text-recykal-600 flex items-center justify-center flex-shrink-0 group-hover:bg-recykal-500 group-hover:text-white transition-colors">
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 group-hover:text-recykal-600">
                        Aggregators & Safai Mitras
                      </div>
                      <p className="text-xs text-slate-500">
                        Fair digital weighing, instant UPI payments, and informal sector formalization.
                      </p>
                    </div>
                  </a>

                  <a
                    href="#stakeholders-governments"
                    className="p-3 rounded-xl hover:bg-recykal-50/70 border border-transparent hover:border-recykal-100 transition-all flex gap-3 group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-emerald-50 text-recykal-600 flex items-center justify-center flex-shrink-0 group-hover:bg-recykal-500 group-hover:text-white transition-colors">
                      <Landmark className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 group-hover:text-recykal-600">
                        Governments & Smart Cities
                      </div>
                      <p className="text-xs text-slate-500">
                        Zero-waste pilgrimages, Swachh Bharat integration, and digital MRF management.
                      </p>
                    </div>
                  </a>
                </div>
              )}
            </div>

            {/* Impact Link */}
            <a
              href="#impact"
              className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-recykal-600 rounded-lg transition-colors"
            >
              Impact
            </a>

            {/* Char Dham Project Link */}
            <a
              href="#char-dham"
              className="px-3 py-2 text-sm font-semibold text-emerald-700 hover:text-recykal-600 bg-emerald-50/70 hover:bg-emerald-100/60 rounded-full transition-colors flex items-center gap-1.5"
            >
              <Globe2 className="w-3.5 h-3.5 text-recykal-600" />
              Char Dham Initiative
            </a>

            {/* Resources / About */}
            <a
              href="#knowledge-hub"
              className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-recykal-600 rounded-lg transition-colors"
            >
              Insights
            </a>

            <a
              href="#about-recykal"
              className="px-3 py-2 text-sm font-semibold text-slate-700 hover:text-recykal-600 rounded-lg transition-colors"
            >
              About
            </a>
          </div>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={onOpenLogin}
              className="px-4 py-2 text-sm font-bold text-slate-700 hover:text-recykal-600 border border-slate-200 hover:border-recykal-300 rounded-full transition-all"
            >
              Marketplace Login
            </button>

            <button
              onClick={() => onOpenDemo()}
              className="px-5 py-2.5 text-sm font-bold text-white bg-recykal-500 hover:bg-recykal-600 rounded-full shadow-md shadow-recykal-500/20 hover:shadow-recykal-500/40 hover:-translate-y-0.5 transition-all flex items-center gap-2"
            >
              Book a Demo
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-recykal-600 focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-5 pt-3 pb-6 space-y-4 animate-in slide-in-from-top-4 duration-200">
            <div className="space-y-1">
              <a
                href="#marketplace"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-base font-semibold text-slate-900 hover:bg-emerald-50 rounded-lg"
              >
                Recykal Marketplace
              </a>
              <a
                href="#sustainability-suite"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-base font-semibold text-slate-900 hover:bg-emerald-50 rounded-lg"
              >
                Sustainability Suite (EPR)
              </a>
              <a
                href="#drs"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-base font-semibold text-slate-900 hover:bg-emerald-50 rounded-lg"
              >
                Deposit Refund System (DRS)
              </a>
              <a
                href="#retrace"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-base font-semibold text-slate-900 hover:bg-emerald-50 rounded-lg"
              >
                ReTrace™ Traceability
              </a>
              <a
                href="#char-dham"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-base font-semibold text-emerald-700 hover:bg-emerald-50 rounded-lg"
              >
                Char Dham Pilgrimage Clean Up
              </a>
              <a
                href="#stakeholders-brands"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-base font-semibold text-slate-900 hover:bg-emerald-50 rounded-lg"
              >
                Who We Serve
              </a>
              <a
                href="#knowledge-hub"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-base font-semibold text-slate-900 hover:bg-emerald-50 rounded-lg"
              >
                Insights & Blog
              </a>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenLogin();
                }}
                className="w-full py-2.5 text-center text-sm font-bold text-slate-700 border border-slate-300 rounded-xl"
              >
                Marketplace Login
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDemo();
                }}
                className="w-full py-2.5 text-center text-sm font-bold text-white bg-recykal-500 rounded-xl shadow-md"
              >
                Book a Demo
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
