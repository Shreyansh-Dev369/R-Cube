"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { 
  CinematicHeroCanvas, 
  ContainerSpecimenKey, 
  CONTAINER_SPECIMENS 
} from "@/components/3d/CinematicHeroCanvas";
import { MaterialCard } from "@/components/ui/MaterialCard";
import { RFQModal } from "@/components/ui/RFQModal";
import { LiveTicker } from "@/components/ui/LiveTicker";
import { fetchListings, fetchAnalyticsSummary, Listing } from "@/lib/api";
import { formatNumber } from "@/lib/utils";
import { INDUSTRIAL_MATERIAL_CATALOG } from "@/lib/materialImages";
import { 
  ArrowRight, 
  ShieldCheck, 
  Sparkles, 
  Scale, 
  RefreshCw, 
  FileCheck2, 
  CheckCircle2, 
  Building2, 
  Layers, 
  Search, 
  Compass, 
  PlusCircle, 
  Copy, 
  Check, 
  ChevronRight, 
  Lock, 
  ArrowDown, 
  ExternalLink,
  ChevronDown,
  Coins,
  Hammer,
  Boxes,
  Cpu,
  Truck,
  ArrowUpRight,
  TrendingUp,
  Award,
  Globe2,
  FileText,
  Flame,
  Zap,
  RotateCcw,
  Factory
} from "lucide-react";

export default function HomePage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [stats, setStats] = useState<any>({
    active_listings_count: 48,
    verified_enterprises_count: 126,
    total_material_traded_mt: 14820.0,
    total_gmv_usd: 8425000.0,
    total_co2_abated_mt: 31122.0
  });
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [isRFQModalOpen, setIsRFQModalOpen] = useState(false);
  const [activeHeroSpecimen, setActiveHeroSpecimen] = useState<ContainerSpecimenKey>("copper");
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [activeTrustTab, setActiveTrustTab] = useState<"assay" | "weighbridge" | "escrow" | "passport">("assay");
  const [contactCopied, setContactCopied] = useState(false);

  useEffect(() => {
    fetchListings({ limit: 8 }).then(setListings);
    fetchAnalyticsSummary().then(setStats);
  }, []);

  const handleCopyContact = () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        navigator.clipboard.writeText("enterprise@rcube.market").catch(() => {});
      }
    } catch {}
    setContactCopied(true);
    setTimeout(() => setContactCopied(false), 2500);
  };

  const handleOpenRFQ = (item: Listing) => {
    setSelectedListing(item);
    setIsRFQModalOpen(true);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Filter listings based on category & search
  const filteredListings = listings.filter((l) => {
    const matchesSearch = searchQuery === "" || 
      l.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.grade.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.origin_city.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (activeCategoryFilter === "all") return true;
    if (activeCategoryFilter === "non-ferrous") {
      return l.title.toLowerCase().includes("copper") || 
             l.title.toLowerCase().includes("aluminium") || 
             l.grade.toLowerCase().includes("cu") ||
             l.grade.toLowerCase().includes("taste");
    }
    if (activeCategoryFilter === "ferrous") {
      return l.title.toLowerCase().includes("steel") || 
             l.title.toLowerCase().includes("iron") || 
             l.grade.toLowerCase().includes("hms");
    }
    if (activeCategoryFilter === "polymers") {
      return l.title.toLowerCase().includes("pet") || 
             l.title.toLowerCase().includes("hdpe") || 
             l.title.toLowerCase().includes("polymer");
    }
    if (activeCategoryFilter === "ewaste") {
      return l.title.toLowerCase().includes("server") || 
             l.title.toLowerCase().includes("circuit") || 
             l.title.toLowerCase().includes("battery");
    }
    if (activeCategoryFilter === "surplus") {
      return l.title.toLowerCase().includes("valves") || 
             l.title.toLowerCase().includes("tubing") || 
             l.title.toLowerCase().includes("titanium");
    }
    if (activeCategoryFilter === "minerals") {
      return l.title.toLowerCase().includes("glass") || 
             l.title.toLowerCase().includes("cullet") || 
             l.title.toLowerCase().includes("slag");
    }
    return true;
  });

  // 7 Choreographed Stages for How It Works
  const exchangeSteps = [
    {
      num: "01",
      title: "Discover or list materials",
      tag: "ORIGIN VERIFICATION",
      desc: "Explore verified certified lots with third-party laboratory spectrometry certificates or list surplus industrial feedstocks with on-device AI computer vision grading."
    },
    {
      num: "02",
      title: "Review material information",
      tag: "ASSAY PROVENANCE",
      desc: "Audit accredited third-party assay certificates (SGS, Bureau Veritas) detailing chemical purity %, moisture thresholds, physical form, and contaminant tolerances."
    },
    {
      num: "03",
      title: "Connect with verified businesses",
      tag: "LEGAL CLEARANCE",
      desc: "Direct corporate counterpart communication backed by sovereign GSTIN/tax validation and corporate KYC authentication across both buyer and seller organizations."
    },
    {
      num: "04",
      title: "Request or respond to quotations",
      tag: "COMMERCIAL TERMS",
      desc: "Bilateral binding RFQ negotiations covering metric tonnage, unit price/MT, Incoterms (CIF, FOB, Ex-Works), packaging types, and calibrated dispatch schedules."
    },
    {
      num: "05",
      title: "Negotiate commercial terms & lock escrow",
      tag: "FINANCIAL SAFETY",
      desc: "Buyer settlement funds are deposited securely into audited escrow custody, removing financial default and non-performance risk before transit commences."
    },
    {
      num: "06",
      title: "Coordinate inspection and logistics",
      tag: "NET DISPATCH",
      desc: "Calibrated digital weighbridge tickets establish net delivered weight and tamper-evident container seals at origin and destination facilities prior to sign-off."
    },
    {
      num: "07",
      title: "Complete exchange & digital passport",
      tag: "CHAIN OF CUSTODY",
      desc: "Upon destination weighbridge verification, escrow releases funds, tax invoices remit, and an immutable Digital Material Passport issues with net Scope 3 CO₂ abatement."
    }
  ];

  return (
    <div className="w-full flex flex-col bg-[#090A0D] text-[#F2F4F8] selection:bg-copper-500 selection:text-white">

      {/* =========================================================================
          SECTION 01 — THE OPENING (Full-Screen Cinematic Industrial Hero)
          Monumental 3D Open Material Shipping Container Experience
          ========================================================================= */}
      <section className="relative w-full h-screen min-h-[100dvh] flex flex-col justify-between overflow-hidden select-none bg-[#131715]">
        
        {/* Full-Screen 3D Open Container Canvas Background */}
        <div className="absolute inset-0 w-full h-full z-0 pointer-events-auto">
          <CinematicHeroCanvas 
            selectedSpecimen={activeHeroSpecimen}
            onSelectSpecimen={setActiveHeroSpecimen}
          />
        </div>

        {/* Top Architectural Telemetry Coordinates Bar */}
        <div className="relative z-10 w-full pt-24 px-6 sm:px-8 max-w-7xl mx-auto flex items-center justify-between pointer-events-none font-mono text-[10px] text-white/50 uppercase tracking-widest">
          <div className="hidden sm:flex items-center gap-3">
            <span>TERMINAL LAT 19.0760° N</span>
            <span>·</span>
            <span>LON 72.8777° E</span>
            <span>·</span>
            <span className="text-[#D47C5C] font-semibold">SECONDARY RAW COMMODITY INDEX</span>
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF] animate-pulse" />
            <span className="text-white/70">GLOBAL EXCHANGE ACTIVE</span>
          </div>
        </div>

        {/* Main Editorial Hero Typography & Content Column */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 my-auto flex flex-col justify-center">
          <div className="max-w-3xl flex flex-col items-start">
            
            {/* Introductory Pill Tag */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#19211D]/90 border border-[#33403A] rounded-full mb-6 backdrop-blur-md shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D47C5C]" />
              <span className="font-mono text-[10px] sm:text-[11px] text-white/90 font-medium tracking-wider uppercase">
                R³ — REDUCE · REUSE · RECYCLE
              </span>
            </div>

            {/* Monumental Headline — Space Grotesk Bold Display Typeface */}
            <h1 className="font-display font-extrabold uppercase tracking-tight text-5xl sm:text-7xl lg:text-8xl leading-[0.92] text-white drop-shadow-sm">
              VALUE IS <br />
              <span className="text-[#D47C5C]">NEVER WASTE.</span>
            </h1>

            {/* Exact Required Supporting Statement */}
            <p className="mt-6 text-white/85 text-base sm:text-xl font-sans font-normal leading-relaxed max-w-xl">
              The B2B Marketplace for Industrial Materials. Trade secondary feedstocks, surplus alloys and circular commodities with verified assays and escrow custody.
            </p>

            {/* Primary Calls to Action */}
            <div className="flex flex-wrap items-center gap-3.5 pt-6">
              
              <button
                onClick={() => scrollToSection("marketplace-preview")}
                className="px-7 py-3.5 bg-[#D47C5C] hover:bg-[#E08B6D] text-white font-mono text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 flex items-center gap-2 shadow-lg hover:shadow-[#D47C5C]/25 group hover:-translate-y-0.5 cursor-pointer active:scale-95"
              >
                <span>Explore Marketplace</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <Link
                href="/register"
                className="px-7 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/35 text-white font-mono text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 flex items-center gap-2 backdrop-blur-md hover:-translate-y-0.5 shadow-sm"
              >
                <PlusCircle className="w-4 h-4 text-[#D47C5C]" />
                <span>List Materials</span>
              </Link>

              {/* Enterprise Desk Contact Quick Copy */}
              <button
                onClick={handleCopyContact}
                className="inline-flex items-center gap-2 px-4 py-3.5 bg-[#19211D]/90 hover:bg-[#212527] border border-[#33403A] hover:border-[#D47C5C]/50 rounded-full transition-all text-white/80 hover:text-white cursor-pointer shadow-sm font-mono text-xs backdrop-blur-md"
                title="Copy enterprise email address"
              >
                {contactCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#2DD4BF]" />
                    <span className="text-[#2DD4BF] font-medium">Copied enterprise@rcube.market</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#D47C5C]" />
                    <span>Contact: enterprise@rcube.market</span>
                  </>
                )}
              </button>

              <button
                onClick={() => scrollToSection("how-exchange-works")}
                className="px-3 py-3.5 text-white/60 hover:text-white font-mono text-xs transition-colors flex items-center gap-1.5 focus:outline-none cursor-pointer"
              >
                <span>How it works</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#D47C5C]" />
              </button>

            </div>

          </div>
        </div>

        {/* Bottom Proof Metrics Bar & Scroll Down Trigger */}
        <div className="relative z-10 w-full border-t border-[#33403A] bg-[#131715]/85 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 py-3.5 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs">
            
            {/* Grounded Platform Proof Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10 w-full md:w-auto">
              <div className="flex items-baseline gap-1.5">
                <span className="text-white/40 text-[10px] uppercase">Traded:</span>
                <span className="text-sm font-bold text-white tabular-nums">{formatNumber(stats.total_material_traded_mt)}</span>
                <span className="text-[10px] text-white/40">MT</span>
              </div>

              <div className="flex items-baseline gap-1.5">
                <span className="text-white/40 text-[10px] uppercase">CO₂ Abated:</span>
                <span className="text-sm font-bold text-[#2DD4BF] tabular-nums">{formatNumber(stats.total_co2_abated_mt)}</span>
                <span className="text-[10px] text-white/40">MT</span>
              </div>

              <div className="flex items-baseline gap-1.5">
                <span className="text-white/40 text-[10px] uppercase">Enterprises:</span>
                <span className="text-sm font-bold text-white tabular-nums">{stats.verified_enterprises_count}+</span>
              </div>

              <div className="flex items-baseline gap-1.5">
                <span className="text-white/40 text-[10px] uppercase">Assay Pass:</span>
                <span className="text-sm font-bold text-[#D47C5C] tabular-nums">99.4%</span>
              </div>
            </div>

            {/* Scroll Indicator */}
            <button
              onClick={() => scrollToSection("material-world")}
              className="flex items-center gap-2 text-white/60 hover:text-white text-[11px] tracking-wider uppercase transition-colors shrink-0 focus:outline-none cursor-pointer"
            >
              <span>Scroll to explore material world</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#D47C5C] animate-bounce" />
            </button>

          </div>
        </div>

      </section>


      {/* =========================================================================
          COMMODITY SPOT TICKER STREAM
          Bridging Section 01 into Section 02
          ========================================================================= */}
      <div className="w-full">
        <LiveTicker />
      </div>


      {/* =========================================================================
          SECTION 02 — THE MATERIAL WORLD (Warm Mineral Editorial Surface)
          Headline: "EVERY MATERIAL HAS ANOTHER LIFE."
          Architectural arrangement of core secondary raw material categories
          ========================================================================= */}
      <section id="material-world" className="relative w-full py-28 bg-[#F3F0E8] text-[#181B19] border-b border-[#E2DDD1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Introduction */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#E2DDD1] gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E9E5DA] border border-[#E2DDD1] rounded-full text-forest-800 font-mono text-[11px] font-bold uppercase tracking-wider mb-3">
                <Compass className="w-3.5 h-3.5 text-forest-700" />
                <span>SECTION 02 · ARCHIVAL SPECIMEN INDEX</span>
              </div>
              <h2 className="text-4xl sm:text-6xl font-display font-extrabold uppercase tracking-tight text-[#181B19] leading-[0.94]">
                EVERY MATERIAL HAS <br />
                <span className="text-forest-700">ANOTHER LIFE.</span>
              </h2>
              <p className="mt-4 font-sans text-base text-[#6E706A] leading-relaxed">
                From decommissioned aerospace alloys to hot-washed post-consumer polymers, secondary raw materials are the primary feedstocks of tomorrow's industrial economy. Browse verified categories with laboratory assays and real-time spot benchmarks.
              </p>
            </div>

            <Link
              href="/categories"
              className="inline-flex items-center gap-2 font-mono text-xs font-bold text-forest-800 hover:text-forest-900 transition-colors py-2 border-b-2 border-forest-700"
            >
              <span>View all 14 industrial categories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Architectural Category Exhibition Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* 1. Non-Ferrous Metals */}
            <div className="flex flex-col bg-[#FBFAF6] border border-[#E2DDD1] rounded-[22px] p-6 shadow-warm hover:border-forest-700 hover:shadow-warm-md transition-all group overflow-hidden">
              <div className="relative w-full h-48 bg-[#F3F0E8] rounded-[14px] overflow-hidden mb-5">
                <img 
                  src="/images/materials/copper-rod.jpg" 
                  alt="Non-Ferrous Metals"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-[#131715]/85 backdrop-blur-md px-2.5 py-0.5 text-white font-mono text-[10px] font-semibold rounded-[4px]">
                  CAT · NON-FER
                </div>
                <div className="absolute bottom-3 right-3 bg-forest-700 text-white font-mono text-[10px] px-2.5 py-0.5 font-bold rounded-[4px]">
                  99.98% CU SPEC
                </div>
              </div>
              <div className="flex items-center justify-between font-mono text-xs text-forest-800 mb-1">
                <span className="font-bold">COPPER · ALUMINIUM · BRASS</span>
                <span>ISRI BARLEY / BERRY</span>
              </div>
              <h3 className="font-display font-bold text-2xl uppercase text-[#181B19] mb-2">
                Non-Ferrous Metals
              </h3>
              <p className="font-sans text-xs text-[#6E706A] leading-relaxed mb-4">
                Electrolytic copper millberry coils, 6063 clean architectural extrusions, yellow brass cuttings, and refined zinc anodes.
              </p>
              
              {/* Subcategory Pills */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {["Copper Millberry", "Al 6063 Extrusions", "Brass Honey", "Al UBC Cans"].map((sub) => (
                  <span key={sub} className="px-2.5 py-1 bg-[#E9E5DA] text-[#6E706A] font-mono text-[10px] rounded-[6px] border border-[#E2DDD1]">
                    {sub}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E2DDD1] mt-auto flex items-center justify-between font-mono text-[11px]">
                <span className="text-[#6E706A]">Benchmark: <strong className="text-[#181B19] tabular-nums">$8,950 / MT</strong></span>
                <button 
                  onClick={() => { setActiveCategoryFilter("non-ferrous"); scrollToSection("marketplace-preview"); }}
                  className="text-forest-800 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Explore Lots</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 2. Ferrous Metals — Verified Structural Steel Image */}
            <div className="flex flex-col bg-[#FBFAF6] border border-[#E2DDD1] rounded-[22px] p-6 shadow-warm hover:border-forest-700 hover:shadow-warm-md transition-all group overflow-hidden">
              <div className="relative w-full h-48 bg-[#F3F0E8] rounded-[14px] overflow-hidden mb-5">
                <img 
                  src="/images/materials/steel-scrap-compacted.jpg" 
                  alt="Ferrous Metals"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-[#131715]/85 backdrop-blur-md px-2.5 py-0.5 text-white font-mono text-[10px] font-semibold rounded-[4px]">
                  CAT · FERROUS
                </div>
                <div className="absolute bottom-3 right-3 bg-forest-700 text-white font-mono text-[10px] px-2.5 py-0.5 font-bold rounded-[4px]">
                  HEAVY MELTING STEEL
                </div>
              </div>
              <div className="flex items-center justify-between font-mono text-xs text-forest-800 mb-1">
                <span className="font-bold">HMS 1/2 · STAINLESS 304/316</span>
                <span>ISRI 200-206</span>
              </div>
              <h3 className="font-display font-bold text-2xl uppercase text-[#181B19] mb-2">
                Ferrous Metals
              </h3>
              <p className="font-sans text-xs text-[#6E706A] leading-relaxed mb-4">
                Heavy industrial structural shear, laser-cut austenitic stainless plate cutoffs, clean automotive cast iron, and briquetted turnings.
              </p>

              {/* Subcategory Pills */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {["HMS 1 & 2 Scrap", "Stainless 304/316", "Carbon Steel Coils", "Cast Iron Returns"].map((sub) => (
                  <span key={sub} className="px-2.5 py-1 bg-[#E9E5DA] text-[#6E706A] font-mono text-[10px] rounded-[6px] border border-[#E2DDD1]">
                    {sub}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E2DDD1] mt-auto flex items-center justify-between font-mono text-[11px]">
                <span className="text-[#6E706A]">Benchmark: <strong className="text-[#181B19] tabular-nums">$420 / MT</strong></span>
                <button 
                  onClick={() => { setActiveCategoryFilter("ferrous"); scrollToSection("marketplace-preview"); }}
                  className="text-forest-800 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Explore Lots</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 3. Engineering Polymers */}
            <div className="flex flex-col bg-[#FBFAF6] border border-[#E2DDD1] rounded-[22px] p-6 shadow-warm hover:border-forest-700 hover:shadow-warm-md transition-all group overflow-hidden">
              <div className="relative w-full h-48 bg-[#F3F0E8] rounded-[14px] overflow-hidden mb-5">
                <img 
                  src="https://images.unsplash.com/photo-1605600659873-d808a13e4d2a?auto=format&fit=crop&w=800&q=80" 
                  alt="Plastics and Polymers"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-[#131715]/85 backdrop-blur-md px-2.5 py-0.5 text-white font-mono text-[10px] font-semibold rounded-[4px]">
                  CAT · POLYMERS
                </div>
                <div className="absolute bottom-3 right-3 bg-forest-700 text-white font-mono text-[10px] px-2.5 py-0.5 font-bold rounded-[4px]">
                  BOTTLE-TO-BOTTLE
                </div>
              </div>
              <div className="flex items-center justify-between font-mono text-xs text-forest-800 mb-1">
                <span className="font-bold">rPET · HDPE · POLYPROPYLENE</span>
                <span>IV 0.76 dl/g</span>
              </div>
              <h3 className="font-display font-bold text-2xl uppercase text-[#181B19] mb-2">
                Plastics & Polymers
              </h3>
              <p className="font-sans text-xs text-[#6E706A] leading-relaxed mb-4">
                Hot-washed clear rPET bottle flakes (&lt;50ppm PVC), blue HDPE drum regrind, post-industrial LDPE film rolls, and ABS granules.
              </p>

              {/* Subcategory Pills */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {["Clear rPET Flakes", "HDPE Blue Regrind", "LDPE Film Rolls", "PP Granules"].map((sub) => (
                  <span key={sub} className="px-2.5 py-1 bg-[#E9E5DA] text-[#6E706A] font-mono text-[10px] rounded-[6px] border border-[#E2DDD1]">
                    {sub}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E2DDD1] mt-auto flex items-center justify-between font-mono text-[11px]">
                <span className="text-[#6E706A]">Benchmark: <strong className="text-[#181B19] tabular-nums">$1,150 / MT</strong></span>
                <button 
                  onClick={() => { setActiveCategoryFilter("polymers"); scrollToSection("marketplace-preview"); }}
                  className="text-forest-800 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Explore Lots</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 4. E-Waste & IT Assets */}
            <div className="flex flex-col bg-[#FBFAF6] border border-[#E2DDD1] rounded-[22px] p-6 shadow-warm hover:border-forest-700 hover:shadow-warm-md transition-all group overflow-hidden">
              <div className="relative w-full h-48 bg-[#F3F0E8] rounded-[14px] overflow-hidden mb-5">
                <img 
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80" 
                  alt="E-Waste and IT Assets"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-[#131715]/85 backdrop-blur-md px-2.5 py-0.5 text-white font-mono text-[10px] font-semibold rounded-[4px]">
                  CAT · E-WASTE
                </div>
                <div className="absolute bottom-3 right-3 bg-[#D47C5C] text-white font-mono text-[10px] px-2.5 py-0.5 font-bold rounded-[4px]">
                  R2v3 / BASEL COMPLIANT
                </div>
              </div>
              <div className="flex items-center justify-between font-mono text-xs text-forest-800 mb-1">
                <span className="font-bold">SERVER BOARDS · NETWORKING</span>
                <span>GOLD FINGER GRADE</span>
              </div>
              <h3 className="font-display font-bold text-2xl uppercase text-[#181B19] mb-2">
                Electronics & E-Waste
              </h3>
              <p className="font-sans text-xs text-[#6E706A] leading-relaxed mb-4">
                Decommissioned datacenter server mainboards, gold edge connector cards, telecom switching chassis, and high-yield electronic assemblies.
              </p>

              {/* Subcategory Pills */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {["Server Motherboards", "Gold-Finger PCBs", "CPUs & Processors", "Telecom Switching"].map((sub) => (
                  <span key={sub} className="px-2.5 py-1 bg-[#E9E5DA] text-[#6E706A] font-mono text-[10px] rounded-[6px] border border-[#E2DDD1]">
                    {sub}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E2DDD1] mt-auto flex items-center justify-between font-mono text-[11px]">
                <span className="text-[#6E706A]">Benchmark: <strong className="text-[#181B19] tabular-nums">$18,500 / MT</strong></span>
                <button 
                  onClick={() => { setActiveCategoryFilter("ewaste"); scrollToSection("marketplace-preview"); }}
                  className="text-forest-800 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Explore Lots</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 5. Batteries & Energy Equipment — With Required Safety Notice */}
            <div className="flex flex-col bg-[#FBFAF6] border border-[#E2DDD1] rounded-[22px] p-6 shadow-warm hover:border-[#D47C5C] hover:shadow-warm-md transition-all group overflow-hidden">
              <div className="relative w-full h-48 bg-[#F3F0E8] rounded-[14px] overflow-hidden mb-5">
                <img 
                  src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=800&q=80" 
                  alt="Batteries and Energy Equipment"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-[#131715]/85 backdrop-blur-md px-2.5 py-0.5 text-white font-mono text-[10px] font-semibold rounded-[4px]">
                  CAT · BATTERY / ADR
                </div>
                <div className="absolute bottom-3 right-3 bg-[#D47C5C] text-white font-mono text-[10px] px-2.5 py-0.5 font-bold rounded-[4px]">
                  UN 3480 CLASS 9
                </div>
              </div>
              <div className="flex items-center justify-between font-mono text-xs text-[#D47C5C] mb-1">
                <span className="font-bold">EV MODULES · SOLAR PV · ESS</span>
                <span>REGULATED COMMODITY</span>
              </div>
              <h3 className="font-display font-bold text-2xl uppercase text-[#181B19] mb-2">
                Batteries & Energy
              </h3>
              <p className="font-sans text-xs text-[#6E706A] leading-relaxed mb-4">
                Decommissioned electric vehicle battery packs, industrial UPS cells, solar photovoltaic modules, and commercial inverter units.
              </p>

              {/* Subcategory Pills */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {["Lithium-Ion EV Packs", "Solar PV Modules", "Industrial Inverters", "Lead-Acid Traction"].map((sub) => (
                  <span key={sub} className="px-2.5 py-1 bg-[#FDF8F0] text-[#D47C5C] font-mono text-[10px] rounded-[6px] border border-[#D47C5C]/30">
                    {sub}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E2DDD1] mt-auto flex items-center justify-between font-mono text-[11px]">
                <span className="text-[#6E706A]">Benchmark: <strong className="text-[#181B19] tabular-nums">$3,850 / MT</strong></span>
                <Link 
                  href="/categories"
                  className="text-[#D47C5C] font-bold hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Audit Terms</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* 6. Industrial Surplus & MRO */}
            <div className="flex flex-col bg-[#FBFAF6] border border-[#E2DDD1] rounded-[22px] p-6 shadow-warm hover:border-forest-700 hover:shadow-warm-md transition-all group overflow-hidden">
              <div className="relative w-full h-48 bg-[#F3F0E8] rounded-[14px] overflow-hidden mb-5">
                <img 
                  src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80" 
                  alt="Industrial Surplus and MRO"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-3 left-3 bg-[#131715]/85 backdrop-blur-md px-2.5 py-0.5 text-white font-mono text-[10px] font-semibold rounded-[4px]">
                  CAT · SURPLUS MRO
                </div>
                <div className="absolute bottom-3 right-3 bg-forest-700 text-white font-mono text-[10px] px-2.5 py-0.5 font-bold rounded-[4px]">
                  MTR CERTIFIED
                </div>
              </div>
              <div className="flex items-center justify-between font-mono text-xs text-forest-800 mb-1">
                <span className="font-bold">TITANIUM TUBING · VALVES</span>
                <span>ORIGINAL CRATED LOTS</span>
              </div>
              <h3 className="font-display font-bold text-2xl uppercase text-[#181B19] mb-2">
                Surplus MRO & Equipment
              </h3>
              <p className="font-sans text-xs text-[#6E706A] leading-relaxed mb-4">
                Factory surplus seamless titanium heat exchanger tubing, ASME Class 300 flanged valves, and precision spherical roller bearings.
              </p>

              {/* Subcategory Pills */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {["Titanium Tubing", "ASME Flanged Valves", "Roller Bearings", "Pumps & Motors"].map((sub) => (
                  <span key={sub} className="px-2.5 py-1 bg-[#E9E5DA] text-[#6E706A] font-mono text-[10px] rounded-[6px] border border-[#E2DDD1]">
                    {sub}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E2DDD1] mt-auto flex items-center justify-between font-mono text-[11px]">
                <span className="text-[#6E706A]">Benchmark: <strong className="text-[#181B19] tabular-nums">$14,500 / LOT</strong></span>
                <button 
                  onClick={() => { setActiveCategoryFilter("surplus"); scrollToSection("marketplace-preview"); }}
                  className="text-forest-800 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Explore Lots</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

          {/* Additional Categories Horizontal Discovery Strip */}
          <div className="mt-14 pt-8 border-t border-[#E2DDD1]">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs font-bold text-[#6E706A] uppercase tracking-wider">
                EXPLORE COMPLETE 14-COMMODITY CLASSIFICATION
              </span>
              <Link href="/categories" className="font-mono text-xs font-bold text-forest-800 hover:underline flex items-center gap-1">
                <span>View Full Index</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 font-mono text-xs">
              {[
                { name: "OCC Paper", slug: "paper-cardboard-packaging", img: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=300&q=80" },
                { name: "Glass Cullet", slug: "glass-ceramics", img: "https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?auto=format&fit=crop&w=300&q=80" },
                { name: "Rubber Crumb", slug: "rubber-tyres", img: "https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=300&q=80" },
                { name: "Industrial Textiles", slug: "textiles-fibres", img: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=300&q=80" },
                { name: "Reclaimed Wood", slug: "wood-timber", img: "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?auto=format&fit=crop&w=300&q=80" },
                { name: "Heavy Machinery", slug: "industrial-machinery-equipment", img: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=300&q=80" },
                { name: "Structural Rebar", slug: "construction-infrastructure-materials", img: "https://images.unsplash.com/photo-1535813547-99c456a41d4a?auto=format&fit=crop&w=300&q=80" },
                { name: "Silica & Slag", slug: "minerals-raw-materials", img: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=300&q=80" }
              ].map((item) => (
                <Link
                  key={item.slug}
                  href={`/categories#${item.slug}`}
                  className="flex flex-col items-center bg-[#FBFAF6] border border-[#E2DDD1] rounded-[14px] p-2 hover:border-forest-700 hover:shadow-warm transition-all text-center group"
                >
                  <div className="w-full h-16 bg-[#F3F0E8] rounded-[8px] overflow-hidden mb-2">
                    <img 
                      src={item.img} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform" 
                      loading="lazy" 
                    />
                  </div>
                  <span className="font-sans text-[11px] font-bold text-[#181B19] truncate w-full">
                    {item.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </section>


      {/* =========================================================================
          INDUSTRIAL PROCESS COLLAGE — CIRCULAR VALUE CHAIN IN MOTION
          Photographic exhibition showing actual recycling & transformation operations
          ========================================================================= */}
      <section className="relative w-full py-28 bg-[#131715] text-white border-y border-[#33403A] overflow-hidden">
        
        {/* Architectural subtle background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Introduction */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-[#33403A] gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-[#D47C5C] font-mono text-xs font-bold uppercase tracking-wider mb-2">
                <Flame className="w-3.5 h-3.5 text-[#D47C5C]" />
                <span>PROCESS ARCHITECTURE · FROM SURPLUS TO SECONDARY INFEED</span>
              </div>
              <h2 className="text-4xl sm:text-6xl font-display font-extrabold uppercase tracking-tight text-white leading-[0.94]">
                THE CIRCULAR VALUE CHAIN <br />
                <span className="text-[#D47C5C]">IN MOTION.</span>
              </h2>
              <p className="mt-4 font-sans text-sm sm:text-base text-white/70 leading-relaxed">
                Industrial secondary materials undergo rigorous physical and thermal transformation to re-enter primary manufacturing streams without quality compromise. Discover the processing rails powering R Cube transactions.
              </p>
            </div>

            <Link
              href="/quality"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-mono text-xs font-semibold rounded-full transition-all shrink-0"
            >
              <span>Audit Quality Standards</span>
              <ArrowRight className="w-4 h-4 text-[#D47C5C]" />
            </Link>
          </div>

          {/* 4 Monumental Photographic Process Panels */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Process 01: Thermal Refining & Induction Casting */}
            <div className="relative bg-[#19211D] border border-[#33403A] rounded-[22px] overflow-hidden group flex flex-col justify-between shadow-2xl">
              <div className="relative w-full h-64 sm:h-72 overflow-hidden bg-[#131715]">
                <img 
                  src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80" 
                  alt="Induction Smelting and Secondary Ingot Casting" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#19211D] via-transparent to-black/40" />
                <div className="absolute top-4 left-4 bg-[#131715]/90 backdrop-blur-md px-3 py-1 border border-[#33403A] font-mono text-[10px] text-[#D47C5C] font-bold uppercase tracking-wider rounded-[6px]">
                  01 / THERMAL REFINING
                </div>
                <div className="absolute top-4 right-4 bg-[#D47C5C] text-white font-mono text-[10px] px-2.5 py-1 font-bold uppercase rounded-[4px]">
                  95% CO₂ REDUCTION
                </div>
              </div>
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-[#D47C5C] mb-2">
                    <Flame className="w-3.5 h-3.5" />
                    <span className="font-bold">INDUCTION SMELTING & CASTING</span>
                  </div>
                  <h3 className="font-display font-bold text-2xl uppercase text-white mb-3">
                    Secondary Smelting & Ingot Casting
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed mb-6">
                    Continuous induction melting of sorted copper and aluminium scrap into standardized secondary ingots and billets conforming to ASTM and DIN chemical specifications.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#33403A] grid grid-cols-2 gap-4 font-mono text-xs">
                  <div>
                    <span className="text-white/40 text-[10px] uppercase block">Operating Temp</span>
                    <strong className="text-white font-bold tabular-nums">1,250°C Melt Point</strong>
                  </div>
                  <div>
                    <span className="text-white/40 text-[10px] uppercase block">Target Commodity</span>
                    <strong className="text-[#D47C5C] font-bold">99.98% Cu Ingots</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Process 02: Mechanical Extrusion Shearing */}
            <div className="relative bg-[#19211D] border border-[#33403A] rounded-[22px] overflow-hidden group flex flex-col justify-between shadow-2xl">
              <div className="relative w-full h-64 sm:h-72 overflow-hidden bg-[#131715]">
                <img 
                  src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1200&q=80" 
                  alt="Precision Extrusion Shearing and Baler Densification" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#19211D] via-transparent to-black/40" />
                <div className="absolute top-4 left-4 bg-[#131715]/90 backdrop-blur-md px-3 py-1 border border-[#33403A] font-mono text-[10px] text-phosphor-400 font-bold uppercase tracking-wider rounded-[6px]">
                  02 / MECHANICAL PROCESSING
                </div>
                <div className="absolute top-4 right-4 bg-[#131715]/90 border border-[#33403A] text-white font-mono text-[10px] px-2.5 py-1 font-bold uppercase rounded-[4px]">
                  ISRI TASTE CALIBRATED
                </div>
              </div>
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-phosphor-400 mb-2">
                    <Factory className="w-3.5 h-3.5" />
                    <span className="font-bold">HYDRAULIC SHEARING & BALING</span>
                  </div>
                  <h3 className="font-display font-bold text-2xl uppercase text-white mb-3">
                    Precision Extrusion Shearing & Densification
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed mb-6">
                    High-tonnage hydraulic shearing and briquetting optimizing scrap volume for rapid furnace charging with minimal melt loss and zero oxide carryover.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#33403A] grid grid-cols-2 gap-4 font-mono text-xs">
                  <div>
                    <span className="text-white/40 text-[10px] uppercase block">Bale Density</span>
                    <strong className="text-white font-bold tabular-nums">1.8 T/m³ Certified</strong>
                  </div>
                  <div>
                    <span className="text-white/40 text-[10px] uppercase block">Target Commodity</span>
                    <strong className="text-phosphor-400 font-bold">Al 6063 Bundles</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Process 03: Optical Flake NIR Sorting */}
            <div className="relative bg-[#19211D] border border-[#33403A] rounded-[22px] overflow-hidden group flex flex-col justify-between shadow-2xl">
              <div className="relative w-full h-64 sm:h-72 overflow-hidden bg-[#131715]">
                <img 
                  src="https://images.unsplash.com/photo-1605600659873-d808a13e4d2a?auto=format&fit=crop&w=1200&q=80" 
                  alt="High-Speed Optical Flake and Polymer NIR Sensor Sorting" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#19211D] via-transparent to-black/40" />
                <div className="absolute top-4 left-4 bg-[#131715]/90 backdrop-blur-md px-3 py-1 border border-[#33403A] font-mono text-[10px] text-cyan-400 font-bold uppercase tracking-wider rounded-[6px]">
                  03 / OPTICAL NIR SORTING
                </div>
                <div className="absolute top-4 right-4 bg-[#131715]/90 border border-[#33403A] text-white font-mono text-[10px] px-2.5 py-1 font-bold uppercase rounded-[4px]">
                  &lt; 15 PPM PVC
                </div>
              </div>
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-cyan-400 mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span className="font-bold">POLYMER SPECTROMETRY</span>
                  </div>
                  <h3 className="font-display font-bold text-2xl uppercase text-white mb-3">
                    Optical Flake & Polymer Sensor Sorting
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed mb-6">
                    Multi-spectral near-infrared and camera sorting separating clear rPET flakes from polyolefins and PVC down to parts-per-million purity for direct bottle-to-bottle preforms.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#33403A] grid grid-cols-2 gap-4 font-mono text-xs">
                  <div>
                    <span className="text-white/40 text-[10px] uppercase block">Intrinsic Viscosity</span>
                    <strong className="text-white font-bold tabular-nums">0.80 dl/g (Solid State)</strong>
                  </div>
                  <div>
                    <span className="text-white/40 text-[10px] uppercase block">Target Commodity</span>
                    <strong className="text-cyan-400 font-bold">Clear rPET Flakes</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Process 04: Hydrometallurgical E-Waste Recovery */}
            <div className="relative bg-[#19211D] border border-[#33403A] rounded-[22px] overflow-hidden group flex flex-col justify-between shadow-2xl">
              <div className="relative w-full h-64 sm:h-72 overflow-hidden bg-[#131715]">
                <img 
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80" 
                  alt="Hydrometallurgical E-Waste and Precious Metal Recovery" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#19211D] via-transparent to-black/40" />
                <div className="absolute top-4 left-4 bg-[#131715]/90 backdrop-blur-md px-3 py-1 border border-[#33403A] font-mono text-[10px] text-amber-400 font-bold uppercase tracking-wider rounded-[6px]">
                  04 / HYDROMETALLURGICAL EXTRACTION
                </div>
                <div className="absolute top-4 right-4 bg-amber-600 text-white font-mono text-[10px] px-2.5 py-1 font-bold uppercase rounded-[4px]">
                  99.8% RECOVERY RATE
                </div>
              </div>
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-amber-400 mb-2">
                    <Zap className="w-3.5 h-3.5" />
                    <span className="font-bold">PRECIOUS METAL DISSOLUTION</span>
                  </div>
                  <h3 className="font-display font-bold text-2xl uppercase text-white mb-3">
                    Hydrometallurgical Precious Metal Recovery
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed mb-6">
                    Hydro-chemical circuit dissolving gold, silver, and palladium from printed circuit boards with zero toxic atmospheric emissions and Basel Convention compliant residue handling.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#33403A] grid grid-cols-2 gap-4 font-mono text-xs">
                  <div>
                    <span className="text-white/40 text-[10px] uppercase block">Gold Yield</span>
                    <strong className="text-white font-bold tabular-nums">280 g / MT Board Lot</strong>
                  </div>
                  <div>
                    <span className="text-white/40 text-[10px] uppercase block">Target Commodity</span>
                    <strong className="text-amber-400 font-bold">99.99% Fine Gold Sponge</strong>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* =========================================================================
          SECTION 03 — THE SCALE OF INDUSTRY (Full-Bleed Industrial Contrast)
          Statement: "FROM SURPLUS TO SOMETHING MORE."
          Monumental photography with bold typography across image
          ========================================================================= */}
      <section className="relative w-full py-32 bg-[#19211D] text-white border-b border-[#33403A] overflow-hidden">
        
        {/* Full-Bleed Atmospheric Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1920&q=80" 
            alt="Monumental Industrial Container Yard Logistics" 
            className="w-full h-full object-cover filter grayscale contrast-125"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#19211D] via-[#19211D]/80 to-[#19211D]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="inline-flex items-center gap-2 text-[#D47C5C] font-mono text-xs font-bold uppercase tracking-widest mb-4">
            <Layers className="w-4 h-4" />
            <span>SECTION 03 · THE SCALE OF INDUSTRY</span>
          </div>

          {/* Bold Typography Across Image */}
          <h2 className="text-5xl sm:text-7xl lg:text-8xl font-display font-extrabold uppercase tracking-tight text-white leading-[0.92] max-w-4xl">
            FROM SURPLUS TO <br />
            <span className="text-[#D47C5C]">SOMETHING MORE.</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12 items-start">
            
            <div className="lg:col-span-7">
              <p className="font-sans text-lg sm:text-xl text-white/80 leading-relaxed font-normal">
                Every year, hundreds of millions of metric tons of high-grade industrial alloys, engineering polymers, and obsolete production equipment are written off as scrap simply because traditional liquidation channels lack chemical assay transparency, standard grading, and financial default protection.
              </p>
              <p className="font-sans text-sm text-white/60 leading-relaxed mt-4">
                R Cube builds the digital rails for secondary commodity trading. By replacing fragmented middlemen with verified enterprise identities, ISO 17025 accredited laboratory assays, and bilateral escrow settlement, we transform idle industrial surplus into dependable raw material feedstocks.
              </p>

              <div className="flex flex-wrap items-center gap-4 mt-8 pt-6 border-t border-[#33403A]">
                <Link
                  href="/logistics"
                  className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-mono text-xs font-semibold rounded-full transition-all flex items-center gap-2"
                >
                  <Truck className="w-4 h-4 text-[#D47C5C]" />
                  <span>Freight & Logistics Rails</span>
                </Link>
                <Link
                  href="/quality"
                  className="px-6 py-3 bg-transparent hover:bg-white/5 border border-white/10 text-white/70 hover:text-white font-mono text-xs font-semibold rounded-full transition-all flex items-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4 text-[#D47C5C]" />
                  <span>Assay Standards</span>
                </Link>
              </div>
            </div>

            {/* Grounded Industrial Verification Architecture */}
            <div className="lg:col-span-5 bg-[#131715]/90 border border-[#33403A] p-6 rounded-[22px] backdrop-blur-md font-mono text-xs shadow-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-[#33403A] mb-4">
                <span className="text-[#D47C5C] font-bold uppercase tracking-wider">
                  VERIFICATION ARCHITECTURE
                </span>
                <span className="text-white/40 text-[10px]">SOVEREIGN LEDGER</span>
              </div>

              <div className="space-y-4 text-white/80">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-[8px] bg-[#D47C5C]/20 border border-[#D47C5C]/40 flex items-center justify-center shrink-0 text-[#D47C5C] font-bold text-xs mt-0.5">
                    01
                  </div>
                  <div>
                    <h4 className="text-white font-bold font-sans">Accredited Laboratory Assays</h4>
                    <p className="text-white/50 text-[11px] font-sans mt-0.5">Independent spectrometry testing by SGS, Bureau Veritas, and Intertek before commercial clearing.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-[8px] bg-[#D47C5C]/20 border border-[#D47C5C]/40 flex items-center justify-center shrink-0 text-[#D47C5C] font-bold text-xs mt-0.5">
                    02
                  </div>
                  <div>
                    <h4 className="text-white font-bold font-sans">Dual-Weighbridge Net Reconciliation</h4>
                    <p className="text-white/50 text-[11px] font-sans mt-0.5">Automated gross and tare weighbridge tickets matched between dispatch and arrival yards.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-[8px] bg-[#D47C5C]/20 border border-[#D47C5C]/40 flex items-center justify-center shrink-0 text-[#D47C5C] font-bold text-xs mt-0.5">
                    03
                  </div>
                  <div>
                    <h4 className="text-white font-bold font-sans">100% Escrow Financial Locks</h4>
                    <p className="text-white/50 text-[11px] font-sans mt-0.5">Funds deposited into sovereign statutory escrow, disbursed only upon destination quality acceptance.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-[8px] bg-[#D47C5C]/20 border border-[#D47C5C]/40 flex items-center justify-center shrink-0 text-[#D47C5C] font-bold text-xs mt-0.5">
                    04
                  </div>
                  <div>
                    <h4 className="text-white font-bold font-sans">Digital Material Passport</h4>
                    <p className="text-white/50 text-[11px] font-sans mt-0.5">Immutable chain-of-custody tokens with certified Scope 3 CO₂ abatement calculations.</p>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =========================================================================
          SECTION 04 — THE MARKETPLACE (Real Product Preview)
          Headline: "A MARKETPLACE BUILT FOR MATERIALS."
          Transition from storytelling into genuine R Cube live trading catalog
          ========================================================================= */}
      <section id="marketplace-preview" className="relative w-full py-28 bg-[#F3F0E8] text-[#181B19] border-y border-[#E2DDD1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-[#D47C5C] font-mono text-xs font-bold uppercase tracking-wider mb-2">
                <Search className="w-3.5 h-3.5" />
                <span>SECTION 04 · LIVE COMMERCIAL CATALOG</span>
              </div>
              <h2 className="text-4xl sm:text-6xl font-display font-extrabold uppercase tracking-tight text-[#181B19] leading-[0.94]">
                A MARKETPLACE <br />
                <span className="text-[#D47C5C]">BUILT FOR MATERIALS.</span>
              </h2>
              <p className="mt-3 font-sans text-sm text-[#6E706A] max-w-xl">
                Discover verified industrial surplus, secondary alloys, and recovered polymer feedstocks. Audit assay reports and initiate bilateral RFQs directly.
              </p>
            </div>

            <Link
              href="/marketplace"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#D47C5C] hover:bg-[#BE6748] text-white font-mono text-xs font-bold rounded-full transition-all shadow-md shrink-0"
            >
              <span>Enter Live Marketplace (48+ Lots)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Search & Category Filter Controls */}
          <div className="bg-[#FBFAF6] border border-[#E2DDD1] p-4 rounded-[18px] mb-8 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs shadow-warm">
            
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6E706A]" />
              <input
                type="text"
                placeholder="Search by alloy, polymer, ISRI grade, or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-[#E2DDD1] text-[#181B19] pl-9 pr-4 py-2 rounded-[10px] text-xs placeholder:text-[#6E706A]/60 focus:outline-none focus:border-[#D47C5C] font-sans"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
              {[
                { id: "all", label: "All Feedstocks" },
                { id: "non-ferrous", label: "Non-Ferrous" },
                { id: "ferrous", label: "Ferrous" },
                { id: "polymers", label: "Polymers" },
                { id: "ewaste", label: "E-Waste" },
                { id: "surplus", label: "Surplus MRO" },
                { id: "minerals", label: "Glass & Minerals" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategoryFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-[8px] text-xs whitespace-nowrap transition-all font-mono cursor-pointer ${
                    activeCategoryFilter === tab.id
                      ? "bg-[#D47C5C] text-white font-bold shadow-sm"
                      : "bg-white text-[#6E706A] hover:text-[#181B19] hover:bg-[#E9E5DA] border border-[#E2DDD1]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

          </div>

          {/* Active Material Listing Cards Grid */}
          {filteredListings.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredListings.slice(0, 8).map((listing) => (
                <MaterialCard 
                  key={listing.id} 
                  listing={listing} 
                  onOpenRFQ={handleOpenRFQ} 
                />
              ))}
            </div>
          ) : (
            <div className="w-full py-16 text-center bg-[#FBFAF6] border border-[#E2DDD1] rounded-[20px] shadow-warm">
              <Layers className="w-10 h-10 text-[#6E706A]/40 mx-auto mb-3" />
              <h4 className="font-sans font-bold text-[#181B19] text-base">No listings match current criteria</h4>
              <p className="font-sans text-xs text-[#6E706A] mt-1">Try resetting the category filter or searching for another material.</p>
              <button
                onClick={() => { setActiveCategoryFilter("all"); setSearchQuery(""); }}
                className="mt-4 px-4 py-2 bg-[#D47C5C]/15 text-[#D47C5C] border border-[#D47C5C]/30 rounded-[8px] font-mono text-xs font-semibold cursor-pointer hover:bg-[#D47C5C]/25"
              >
                Reset Search
              </button>
            </div>
          )}

          {/* Bottom Catalog Footer */}
          <div className="mt-12 pt-6 border-t border-[#E2DDD1] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#6E706A]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-forest-600" />
              <span>Showing {Math.min(filteredListings.length, 8)} of {filteredListings.length} certified lots in active catalog</span>
            </div>
            <Link
              href="/marketplace"
              className="text-[#D47C5C] hover:text-[#BE6748] font-bold flex items-center gap-1.5"
            >
              <span>View full catalog with filter parameters</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      </section>


      {/* =========================================================================
          SECTION 05 — TWO DIRECTIONS. ONE EXCHANGE (Buyer / Seller Split)
          Distinctive visual contrast between sourcing and listing
          Unified under ONE verified corporate business identity
          ========================================================================= */}
      <section className="relative w-full py-28 bg-[#E9E5DA] text-[#181B19] border-b border-[#E2DDD1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center gap-2 text-forest-800 font-mono text-xs font-bold uppercase tracking-wider mb-2">
              <RefreshCw className="w-3.5 h-3.5" />
              <span>SECTION 05 · DUAL CAPABILITIES</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-display font-extrabold uppercase tracking-tight text-[#181B19] leading-[0.94]">
              TWO DIRECTIONS. <br />
              <span className="text-forest-700">ONE EXCHANGE.</span>
            </h2>
            <p className="mt-3 font-sans text-sm text-[#6E706A]">
              One verified enterprise identity operates seamlessly across both buying and selling workflows. Liquidate surplus off-cuts as a supplier, or procure secondary feedstocks as a buyer.
            </p>
          </div>

          {/* Split Buyer / Seller Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            
            {/* Direction A: SOURCE MATERIALS */}
            <div className="flex flex-col bg-[#FBFAF6] border-2 border-forest-700 rounded-[22px] shadow-warm hover:shadow-warm-md transition-all justify-between overflow-hidden">
              <div>
                {/* Visual Industrial Photographic Header */}
                <div className="relative w-full h-48 bg-[#131715] overflow-hidden rounded-t-[20px]">
                  <img 
                    src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80" 
                    alt="Procurement Warehouse Logistics & Material Receiving Bay" 
                    className="w-full h-full object-cover filter brightness-90 hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#FBFAF6] via-transparent to-black/30" />
                  <div className="absolute top-3 left-3 bg-[#131715]/85 backdrop-blur-md px-2.5 py-1 text-white font-mono text-[10px] font-semibold rounded-[4px]">
                    INSPECTION YARD TELEMETRY
                  </div>
                  <div className="absolute top-3 right-3 bg-forest-700 text-white font-mono text-[10px] px-2.5 py-1 font-bold uppercase rounded-[4px]">
                    BUYER WORKSPACE
                  </div>
                  <div className="absolute bottom-2 left-4 font-mono text-[11px] text-[#181B19] font-bold">
                    FACILITY: CONTAINER FREIGHT TERMINAL
                  </div>
                </div>

                <div className="p-8 pt-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E2DDD1] mb-5">
                    <span className="font-mono text-xs font-bold text-forest-800 uppercase tracking-widest">
                      FOR PROCUREMENT TEAMS & FOUNDRIES
                    </span>
                    <span className="text-[#6E706A] font-mono text-[10px]">
                      ESCROW PROTECTED
                    </span>
                  </div>

                  <h3 className="font-display font-black text-3xl sm:text-4xl uppercase text-[#181B19] mb-3">
                    SOURCE MATERIALS
                  </h3>
                  <p className="font-sans text-sm text-[#6E706A] leading-relaxed mb-6">
                    Procure certified secondary raw materials with accredited assay verification, guaranteed chemical purities, and 100% escrow payment custody.
                  </p>

                  <ul className="space-y-3 font-sans text-xs text-[#181B19] mb-6">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
                      <span><strong>Discover material listings</strong> with spectrometry analysis from SGS and Bureau Veritas.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
                      <span><strong>Compare enterprise suppliers</strong> with verified GSTIN, ISO 9001, and assay pass rates.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
                      <span><strong>Request quotations (RFQs)</strong> with specific Incoterms, delivery schedules, and price targets.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
                      <span><strong>Negotiate commercial terms</strong> in bilateral binding channels with audit trails.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-forest-700 shrink-0 mt-0.5" />
                      <span><strong>Lock escrow custody</strong> with automated disbursement only upon destination weighbridge sign-off.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="p-8 pt-0">
                <Link
                  href="/marketplace"
                  className="w-full py-3.5 bg-forest-700 hover:bg-forest-800 text-white font-mono text-xs font-bold uppercase tracking-wider text-center rounded-[12px] transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <span>Browse Procurement Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Direction B: LIST MATERIALS */}
            <div className="flex flex-col bg-[#19211D] text-white border-2 border-[#D47C5C] rounded-[22px] shadow-warm hover:shadow-warm-md transition-all justify-between overflow-hidden">
              <div>
                {/* Visual Industrial Photographic Header */}
                <div className="relative w-full h-48 bg-[#131715] overflow-hidden rounded-t-[20px]">
                  <img 
                    src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80" 
                    alt="Factory Floor Scrap Recovery and Crated Dispatch" 
                    className="w-full h-full object-cover filter brightness-90 hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#19211D] via-transparent to-black/30" />
                  <div className="absolute top-3 left-3 bg-[#131715]/85 backdrop-blur-md px-2.5 py-1 text-white font-mono text-[10px] font-semibold rounded-[4px]">
                    DISPATCH YARD TELEMETRY
                  </div>
                  <div className="absolute top-3 right-3 bg-[#D47C5C] text-white font-mono text-[10px] px-2.5 py-1 font-bold uppercase rounded-[4px]">
                    SELLER WORKSPACE
                  </div>
                  <div className="absolute bottom-2 left-4 font-mono text-[11px] text-white/90 font-bold">
                    PLANT: PRECISION CNC & VALVE MFG
                  </div>
                </div>

                <div className="p-8 pt-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[#33403A] mb-5">
                    <span className="font-mono text-xs font-bold text-[#D47C5C] uppercase tracking-widest">
                      FOR FACTORIES & LIQUIDATORS
                    </span>
                    <span className="text-white/40 font-mono text-[10px]">
                      AI LOT GRADING
                    </span>
                  </div>

                  <h3 className="font-display font-black text-3xl sm:text-4xl uppercase text-white mb-3">
                    LIST MATERIALS
                  </h3>
                  <p className="font-sans text-sm text-white/70 leading-relaxed mb-6">
                    Turn industrial off-cuts, surplus MRO inventory, and recovered production scrap into liquid working capital with AI computer vision lot grading.
                  </p>

                  <ul className="space-y-3 font-sans text-xs text-white/80 mb-6">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#D47C5C] shrink-0 mt-0.5" />
                      <span><strong>Create verified listings</strong> in under 3 minutes with on-device computer vision grading.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#D47C5C] shrink-0 mt-0.5" />
                      <span><strong>Add material images & specifications</strong> with automated purity and contamination estimates.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#D47C5C] shrink-0 mt-0.5" />
                      <span><strong>Enter quantity and specifications</strong> supported by mill test reports or lab assays.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#D47C5C] shrink-0 mt-0.5" />
                      <span><strong>Receive competitive enquiries & RFQs</strong> directly from pre-qualified commercial buyers.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#D47C5C] shrink-0 mt-0.5" />
                      <span><strong>Guaranteed escrow settlement</strong> upon weighbridge net confirmation with zero default risk.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="p-8 pt-0">
                <Link
                  href="/register"
                  className="w-full py-3.5 bg-[#D47C5C] hover:bg-[#BE6748] text-white font-mono text-xs font-bold uppercase tracking-wider text-center rounded-[12px] transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <span>List Industrial Surplus</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>

          {/* Unified Business Identity Callout */}
          <div className="mt-8 p-5 bg-[#FBFAF6] border border-[#E2DDD1] rounded-[18px] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs shadow-warm">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-forest-100 flex items-center justify-center text-forest-800 font-bold shrink-0">
                R³
              </div>
              <div>
                <span className="font-bold text-[#181B19] block">Unified Enterprise Architecture</span>
                <span className="text-[#6E706A] text-[11px]">One single corporate account switches between Buyer and Seller workspaces instantly.</span>
              </div>
            </div>
            <Link
              href="/login"
              className="text-forest-800 hover:underline font-bold text-xs shrink-0 flex items-center gap-1"
            >
              <span>Sign in to Enterprise Desk</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      </section>


      {/* =========================================================================
          SECTION 06 — HOW IT WORKS (Dark Technical Progress Story)
          Headline: "A CLEARER WAY TO EXCHANGE."
          7 choreographed sequential stages
          ========================================================================= */}
      <section id="how-exchange-works" className="relative w-full py-28 bg-[#131715] text-white border-b border-[#33403A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-16">
            <div className="inline-flex items-center gap-2 text-[#D47C5C] font-mono text-xs font-bold uppercase tracking-wider mb-2">
              <Compass className="w-3.5 h-3.5" />
              <span>SECTION 06 · BILATERAL TRADE PROTOCOL</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-display font-extrabold uppercase tracking-tight text-white leading-[0.94]">
              A CLEARER WAY <br />
              <span className="text-[#D47C5C]">TO EXCHANGE.</span>
            </h2>
            <p className="mt-4 font-sans text-sm text-white/60">
              Secondary commodity trading engineered to eliminate grade ambiguity and financial counterparty risk across seven structured operational stages.
            </p>
          </div>

          {/* Interactive Stepper Navigation Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 mb-10 font-mono text-xs">
            {exchangeSteps.map((step, idx) => {
              const isActive = activeStepIndex === idx;
              return (
                <button
                  key={step.num}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`p-3 rounded-[12px] text-left transition-all border cursor-pointer ${
                    isActive
                      ? "bg-[#D47C5C]/20 border-[#D47C5C] text-white shadow-lg"
                      : "bg-[#19211D] border-[#33403A] text-white/50 hover:border-white/25 hover:text-white"
                  }`}
                >
                  <span className={`block text-[10px] font-bold ${isActive ? "text-[#D47C5C]" : "text-white/40"}`}>
                    STAGE {step.num}
                  </span>
                  <span className="font-sans font-bold text-xs truncate block mt-0.5">
                    {step.title.split(" ")[0]} {step.title.split(" ")[1] || ""}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Step Detailed Exhibition Card */}
          <div className="bg-[#19211D] border border-[#33403A] p-8 rounded-[22px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-2xl">
            
            <div className="lg:col-span-7 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-[#D47C5C] text-white font-mono font-bold text-xs rounded-full">
                  STAGE {exchangeSteps[activeStepIndex].num} / 07
                </span>
                <span className="font-mono text-xs text-[#D47C5C] font-semibold tracking-wider">
                  {exchangeSteps[activeStepIndex].tag}
                </span>
              </div>

              <h3 className="font-display font-extrabold text-3xl sm:text-4xl uppercase text-white mb-4">
                {exchangeSteps[activeStepIndex].title}
              </h3>

              <p className="font-sans text-base text-white/80 leading-relaxed">
                {exchangeSteps[activeStepIndex].desc}
              </p>

              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-[#33403A] font-mono text-xs">
                <button
                  onClick={() => setActiveStepIndex((prev) => (prev > 0 ? prev - 1 : 6))}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/15 rounded-[10px] text-white/70 hover:text-white transition-colors cursor-pointer"
                >
                  Previous Stage
                </button>
                <button
                  onClick={() => setActiveStepIndex((prev) => (prev < 6 ? prev + 1 : 0))}
                  className="px-4 py-2 bg-[#D47C5C] hover:bg-[#BE6748] text-white rounded-[10px] font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <span>Next Stage</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Stage Technical Preview Mockup */}
            <div className="lg:col-span-5 bg-[#131715] border border-[#33403A] p-5 rounded-[16px] font-mono text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-[#33403A] text-white/40 text-[10px]">
                <span>TELEMETRY STAGE {exchangeSteps[activeStepIndex].num}</span>
                <span className="text-forest-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> VERIFIED PROTOCOL
                </span>
              </div>
              <div className="py-4 space-y-2 text-white/70 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-white/40">Operation:</span>
                  <span className="text-white font-semibold">{exchangeSteps[activeStepIndex].title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">Audit Clearance:</span>
                  <span className="text-[#D47C5C] font-semibold">{exchangeSteps[activeStepIndex].tag}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">Consensus Engine:</span>
                  <span className="text-white">Bilateral Cryptographic Signed State</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/40">Settlement Lock:</span>
                  <span className="text-forest-400">100% Escrow Protected</span>
                </div>
              </div>
              <div className="pt-3 border-t border-[#33403A] text-[10px] text-white/40 flex items-center justify-between">
                <span>R³ PROTOCOL REF: RC-TRADE-2026</span>
                <span className="text-[#D47C5C]">STATUS: READY</span>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* =========================================================================
          SECTION 07 — TRUST AND TRANSPARENCY (Warm Mineral White / Editorial)
          Headline: "BETTER INFORMATION. BETTER DECISIONS."
          Real platform capabilities demonstration
          ========================================================================= */}
      <section className="relative w-full py-28 bg-[#F3F0E8] text-[#181B19] border-b border-[#E2DDD1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center gap-2 text-forest-800 font-mono text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>SECTION 07 · RIGOROUS AUDIT CAPABILITIES</span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-display font-extrabold uppercase tracking-tight text-[#181B19] leading-[0.94]">
              BETTER INFORMATION. <br />
              <span className="text-forest-700">BETTER DECISIONS.</span>
            </h2>
            <p className="mt-3 font-sans text-sm text-[#6E706A]">
              Trust in commodity trading is not built on assertions. It is established through accredited laboratory spectrometry, dual-weighbridge ticketing, and escrow settlement.
            </p>
          </div>

          {/* Tab Selector */}
          <div className="flex items-center gap-2 border-b border-[#E2DDD1] pb-4 mb-8 overflow-x-auto font-mono text-xs">
            {[
              { id: "assay", label: "01 / Laboratory Assays" },
              { id: "weighbridge", label: "02 / Dual Weighbridge" },
              { id: "escrow", label: "03 / Escrow Settlement" },
              { id: "passport", label: "04 / Material Passport" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTrustTab(tab.id as any)}
                className={`px-4 py-2 rounded-[10px] text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  activeTrustTab === tab.id
                    ? "bg-forest-700 text-white shadow"
                    : "bg-[#FBFAF6] text-[#6E706A] hover:text-[#181B19] border border-[#E2DDD1]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Contents */}
          <div className="bg-[#FBFAF6] border border-[#E2DDD1] p-8 rounded-[22px] shadow-warm">
            {activeTrustTab === "assay" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <span className="font-mono text-xs text-forest-800 font-bold uppercase tracking-wider">
                    ACCREDITED THIRD-PARTY ASSAYS
                  </span>
                  <h3 className="font-display font-black text-3xl uppercase text-[#181B19] mt-1 mb-3">
                    Optical Emission Spectrometry & Wet Chemical Testing
                  </h3>
                  <p className="font-sans text-sm text-[#6E706A] leading-relaxed mb-4">
                    Every certified lot on R Cube is audited with independent assay documentation from accredited facilities (SGS, Bureau Veritas, Intertek). Chemical purity %, moisture limits, and contaminant parts-per-million are guaranteed prior to contract signing.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E2DDD1] font-mono text-xs">
                    <div>
                      <span className="text-[#6E706A] text-[10px] uppercase block">Assay Labs</span>
                      <strong className="text-[#181B19]">SGS / Bureau Veritas</strong>
                    </div>
                    <div>
                      <span className="text-[#6E706A] text-[10px] uppercase block">Assay Standard</span>
                      <strong className="text-[#181B19]">ISO 17025 Accredited</strong>
                    </div>
                    <div>
                      <span className="text-[#6E706A] text-[10px] uppercase block">Lot Certificate</span>
                      <strong className="text-forest-700">Digital Hash Verified</strong>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-5 bg-white border border-[#E2DDD1] p-6 rounded-[16px] shadow-sm font-mono text-xs">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E2DDD1] text-[11px] font-bold text-forest-800">
                    <span>SAMPLE ASSAY REPORT</span>
                    <span className="tabular-nums">PASS 99.98%</span>
                  </div>
                  <div className="py-3 space-y-1.5 text-[#6E706A] text-[11px]">
                    <div className="flex justify-between"><span>Analyte:</span><strong className="text-[#181B19]">Copper (Cu)</strong></div>
                    <div className="flex justify-between"><span>Purity:</span><strong className="text-forest-700 tabular-nums">99.982%</strong></div>
                    <div className="flex justify-between"><span>Oxygen Content:</span><strong className="text-[#181B19] tabular-nums">&lt; 10 ppm</strong></div>
                    <div className="flex justify-between"><span>Iron (Fe):</span><strong className="text-[#181B19] tabular-nums">0.002%</strong></div>
                    <div className="flex justify-between"><span>Lead (Pb):</span><strong className="text-[#181B19] tabular-nums">&lt; 0.001%</strong></div>
                  </div>
                  <div className="pt-3 border-t border-[#E2DDD1] text-[10px] text-[#6E706A]">
                    CERTIFICATE ID: SGS-2026-CU-09418
                  </div>
                </div>
              </div>
            )}

            {activeTrustTab === "weighbridge" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <span className="font-mono text-xs text-forest-800 font-bold uppercase tracking-wider">
                    CALIBRATED WEIGHT RECONCILIATION
                  </span>
                  <h3 className="font-display font-black text-3xl uppercase text-[#181B19] mt-1 mb-3">
                    Dual-Weighbridge Net Dispatch Verification
                  </h3>
                  <p className="font-sans text-sm text-[#6E706A] leading-relaxed mb-4">
                    Eliminate weight disputes forever. R Cube enforces calibrated gross-and-tare ticketing at origin yard, verified container bolt seal serials, and confirmation weighbridge sign-off at the buyer destination prior to settlement release.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E2DDD1] font-mono text-xs">
                    <div>
                      <span className="text-[#6E706A] text-[10px] uppercase block">Ticket Matching</span>
                      <strong className="text-[#181B19]">Origin vs Destination</strong>
                    </div>
                    <div>
                      <span className="text-[#6E706A] text-[10px] uppercase block">Tolerance</span>
                      <strong className="text-[#181B19] tabular-nums">± 0.2% Verified</strong>
                    </div>
                    <div>
                      <span className="text-[#6E706A] text-[10px] uppercase block">Seal Protection</span>
                      <strong className="text-forest-700">ISO 17712 Bolt Seals</strong>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-5 bg-white border border-[#E2DDD1] p-6 rounded-[16px] shadow-sm font-mono text-xs">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E2DDD1] text-[11px] font-bold text-forest-800">
                    <span>DIGITAL WEIGHBRIDGE SLIP</span>
                    <span>CONFIRMED</span>
                  </div>
                  <div className="py-3 space-y-1.5 text-[#6E706A] text-[11px]">
                    <div className="flex justify-between"><span>Gross Weight:</span><strong className="text-[#181B19] tabular-nums">32,480 KG</strong></div>
                    <div className="flex justify-between"><span>Tare Weight:</span><strong className="text-[#181B19] tabular-nums">12,140 KG</strong></div>
                    <div className="flex justify-between"><span>Net Weight:</span><strong className="text-forest-700 tabular-nums">20,340 KG (20.34 MT)</strong></div>
                    <div className="flex justify-between"><span>Container Bolt Seal:</span><strong className="text-[#181B19]">RC-SEAL-88912</strong></div>
                  </div>
                  <div className="pt-3 border-t border-[#E2DDD1] text-[10px] text-[#6E706A]">
                    CALIBRATION STANDARD: LEGAL METROLOGY ACT CERTIFIED
                  </div>
                </div>
              </div>
            )}

            {activeTrustTab === "escrow" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <span className="font-mono text-xs text-forest-800 font-bold uppercase tracking-wider">
                    FINANCIAL DEFAULT PROTECTION
                  </span>
                  <h3 className="font-display font-black text-3xl uppercase text-[#181B19] mt-1 mb-3">
                    100% Escrow Custody Account Settlement
                  </h3>
                  <p className="font-sans text-sm text-[#6E706A] leading-relaxed mb-4">
                    Neither buyer nor seller takes counterparty non-performance risk. Buyer deposits full order valuation into audited statutory escrow before container dispatch. The seller is guaranteed payment as soon as destination inspection passes.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E2DDD1] font-mono text-xs">
                    <div>
                      <span className="text-[#6E706A] text-[10px] uppercase block">Custody Structure</span>
                      <strong className="text-[#181B19]">Tri-Party Escrow</strong>
                    </div>
                    <div>
                      <span className="text-[#6E706A] text-[10px] uppercase block">Default Risk</span>
                      <strong className="text-[#181B19] tabular-nums">0% Mitigated</strong>
                    </div>
                    <div>
                      <span className="text-[#6E706A] text-[10px] uppercase block">Release Trigger</span>
                      <strong className="text-forest-700">Net Weight Sign-Off</strong>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-5 bg-white border border-[#E2DDD1] p-6 rounded-[16px] shadow-sm font-mono text-xs">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E2DDD1] text-[11px] font-bold text-forest-800">
                    <span>ESCROW LEDGER STATE</span>
                    <span>FUNDS LOCKED</span>
                  </div>
                  <div className="py-3 space-y-1.5 text-[#6E706A] text-[11px]">
                    <div className="flex justify-between"><span>Order Valuation:</span><strong className="text-[#181B19] tabular-nums">$181,750 USD</strong></div>
                    <div className="flex justify-between"><span>Custody Deposit:</span><strong className="text-forest-700 tabular-nums">100% Locked</strong></div>
                    <div className="flex justify-between"><span>Incoterm:</span><strong className="text-[#181B19]">FOB Hazira Port</strong></div>
                    <div className="flex justify-between"><span>Milestone:</span><strong className="text-[#181B19]">Pre-Dispatch Assay Verified</strong></div>
                  </div>
                  <div className="pt-3 border-t border-[#E2DDD1] text-[10px] text-[#6E706A]">
                    ESCROW REPOSITORY: SCHEDULED COMMERCIAL BANK CUSTODY
                  </div>
                </div>
              </div>
            )}

            {activeTrustTab === "passport" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <span className="font-mono text-xs text-forest-800 font-bold uppercase tracking-wider">
                    CHAIN OF CUSTODY PROVENANCE
                  </span>
                  <h3 className="font-display font-black text-3xl uppercase text-[#181B19] mt-1 mb-3">
                    Immutable Digital Material Passports & Scope 3 Carbon Audits
                  </h3>
                  <p className="font-sans text-sm text-[#6E706A] leading-relaxed mb-4">
                    Every transaction generates a cryptographically hashed Digital Material Passport. Corporate sustainability officers receive GHG Protocol Scope 3 carbon reduction certificates with verifiable origin traceability.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E2DDD1] font-mono text-xs">
                    <div>
                      <span className="text-[#6E706A] text-[10px] uppercase block">Reporting Format</span>
                      <strong className="text-[#181B19]">GHG Scope 3</strong>
                    </div>
                    <div>
                      <span className="text-[#6E706A] text-[10px] uppercase block">Chain of Custody</span>
                      <strong className="text-[#181B19]">SHA-256 Hash</strong>
                    </div>
                    <div>
                      <span className="text-[#6E706A] text-[10px] uppercase block">Audit Compatibility</span>
                      <strong className="text-forest-700">CSRD & BRSR Ready</strong>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-5 bg-white border border-[#E2DDD1] p-6 rounded-[16px] shadow-sm font-mono text-xs">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E2DDD1] text-[11px] font-bold text-forest-800">
                    <span>DIGITAL MATERIAL PASSPORT</span>
                    <span>MINTED</span>
                  </div>
                  <div className="py-3 space-y-1.5 text-[#6E706A] text-[11px]">
                    <div className="flex justify-between"><span>Batch ID:</span><strong className="text-[#181B19]">R3-BATCH-CU-992144</strong></div>
                    <div className="flex justify-between"><span>CO₂ Abatement:</span><strong className="text-forest-700 tabular-nums">121.4 MT CO₂e</strong></div>
                    <div className="flex justify-between"><span>Recycled Content:</span><strong className="text-[#181B19]">100% Secondary Cathode</strong></div>
                    <div className="flex justify-between"><span>Cryptographic Proof:</span><strong className="text-[#181B19] truncate w-32">a8f94e22...</strong></div>
                  </div>
                  <div className="pt-3 border-t border-[#E2DDD1] text-[10px] text-[#6E706A]">
                    FRAMEWORK: ISO 14064 & BASEL CONVENTION COMPLIANT
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>
      </section>


      {/* =========================================================================
          SECTION 08 — CLOSING STATEMENT (Cinematic Quiet Ending)
          Headline: "REDUCE. REUSE. RECYCLE. / VALUE IS NEVER WASTE."
          ========================================================================= */}
      <section className="relative w-full py-32 bg-[#131715] text-white border-t border-[#33403A] overflow-hidden">
        
        {/* Subtle Macro Background Texture */}
        <div className="absolute inset-0 z-0 opacity-15">
          <img 
            src="/images/materials/copper-coil.jpg" 
            alt="Electrolytic Copper Macro Detail" 
            className="w-full h-full object-cover filter grayscale"
            loading="lazy"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          
          <div className="w-12 h-12 rounded-[12px] bg-[#D47C5C]/20 border border-[#D47C5C]/40 flex items-center justify-center text-[#D47C5C] font-mono font-bold text-lg mb-6 shadow-xl">
            R³
          </div>

          <span className="font-mono text-xs sm:text-sm font-semibold tracking-widest text-[#D47C5C] uppercase mb-3">
            REDUCE. REUSE. RECYCLE.
          </span>

          <h2 className="text-5xl sm:text-7xl lg:text-8xl font-display font-extrabold uppercase tracking-tight text-white leading-[0.92] max-w-4xl">
            VALUE IS NEVER <br />
            <span className="text-[#D47C5C]">WASTE.</span>
          </h2>

          <p className="mt-6 font-sans text-base sm:text-lg text-white/70 max-w-xl leading-relaxed">
            Join the global network of industrial manufacturers, foundries, recyclers, and procurement directors transforming secondary materials into commercial advantage.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
            <Link
              href="/marketplace"
              className="px-8 py-4 bg-[#D47C5C] hover:bg-[#BE6748] text-white font-mono text-xs sm:text-sm font-bold uppercase tracking-wider rounded-full transition-all shadow-xl hover:shadow-[#D47C5C]/25 flex items-center gap-2 cursor-pointer"
            >
              <span>Explore Marketplace</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/register"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-mono text-xs sm:text-sm font-bold uppercase tracking-wider rounded-full transition-all backdrop-blur-md flex items-center gap-2 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4 text-[#D47C5C]" />
              <span>List Materials</span>
            </Link>
          </div>

          <div className="mt-12 pt-8 border-t border-[#33403A] w-full max-w-2xl flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-white/40">
            <span>R³ — R CUBE INDUSTRIAL EXCHANGE</span>
            <span>VERIFIED B2B ENTERPRISE COMMERCE</span>
          </div>

        </div>
      </section>


      {/* Working RFQ Submission Modal */}
      {selectedListing && (
        <RFQModal
          listing={selectedListing}
          isOpen={isRFQModalOpen}
          onClose={() => setIsRFQModalOpen(false)}
        />
      )}

    </div>
  );
}
