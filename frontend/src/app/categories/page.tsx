"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { fetchCategories, Category } from "@/lib/api";
import { 
  Layers, 
  ArrowRight, 
  Shield, 
  TrendingUp, 
  Scale, 
  Cpu, 
  BatteryCharging, 
  Hammer, 
  Coins, 
  Boxes, 
  FileText, 
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Search,
  ExternalLink,
  ShieldCheck,
  ChevronDown
} from "lucide-react";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeGroup, setActiveGroup] = useState<string>("all");
  const [searchFilter, setSearchFilter] = useState<string>("");
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  useEffect(() => {
    fetchCategories().then((data) => {
      setCategories(data);
      setLoading(false);
    });
  }, []);

  const filteredCategories = categories.filter((cat) => {
    const matchesSearch = searchFilter === "" || 
      cat.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      cat.code.toLowerCase().includes(searchFilter.toLowerCase()) ||
      cat.description.toLowerCase().includes(searchFilter.toLowerCase());

    if (!matchesSearch) return false;

    if (activeGroup === "all") return true;
    if (activeGroup === "metals") {
      return cat.slug.includes("metal") || cat.code === "NON-FER" || cat.code === "FER" || cat.code === "PREC-SPEC";
    }
    if (activeGroup === "polymers") {
      return cat.slug.includes("polymer") || cat.code === "POLY" || cat.slug.includes("plastic");
    }
    if (activeGroup === "electronics-energy") {
      return cat.slug.includes("waste") || cat.slug.includes("batt") || cat.code === "E-WASTE" || cat.code === "BATT";
    }
    if (activeGroup === "circular-feedstocks") {
      return cat.slug.includes("fibre") || cat.slug.includes("glass") || cat.slug.includes("rubber") || cat.slug.includes("biomass") || cat.slug.includes("textile");
    }
    if (activeGroup === "equipment-surplus") {
      return cat.slug.includes("equip") || cat.slug.includes("surplus") || cat.slug.includes("demolition");
    }
    return true;
  });

  return (
    <div className="w-full min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-sans">
      
      {/* Editorial Header */}
      <div className="mb-12 pb-8 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 text-copper-400 font-mono text-xs font-bold uppercase tracking-wider mb-2">
            <span className="w-2 h-2 rounded-full bg-phosphor-400 animate-pulse" />
            <span>GLOBAL INDUSTRIAL COMMODITY CLASSIFICATION</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-display font-extrabold uppercase tracking-tight text-white leading-[0.94]">
            14 MATERIAL CATEGORIES
          </h1>
          <p className="mt-3 text-white/60 text-sm sm:text-base max-w-3xl leading-relaxed">
            The comprehensive R³ industrial materials taxonomy mapping secondary raw alloys, technical polymers, decommissioned data-centre hardware, and circular commodities to accredited international trade standards (ISRI, ASTM, EN, ISO).
          </p>
        </div>

        <Link
          href="/marketplace"
          className="px-6 py-3 bg-copper-500 hover:bg-copper-400 text-white font-mono text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-lg shrink-0 flex items-center gap-2"
        >
          <span>Explore Live Catalog</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Filter Tabs & Search Controls */}
      <div className="bg-[#141820] border border-white/15 p-4 rounded-md mb-10 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs">
        
        {/* Quick Filter Group Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          {[
            { id: "all", label: "All 14 Categories" },
            { id: "metals", label: "Metals & Alloys" },
            { id: "polymers", label: "Plastics & Polymers" },
            { id: "electronics-energy", label: "Electronics & Energy" },
            { id: "circular-feedstocks", label: "Circular Feedstocks" },
            { id: "equipment-surplus", label: "Equipment & MRO" },
          ].map((grp) => (
            <button
              key={grp.id}
              onClick={() => setActiveGroup(grp.id)}
              className={`px-3 py-1.5 rounded text-xs whitespace-nowrap transition-all cursor-pointer ${
                activeGroup === grp.id
                  ? "bg-copper-500 text-white font-bold"
                  : "bg-[#090A0D] text-white/60 hover:text-white border border-white/10"
              }`}
            >
              {grp.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="Search taxonomy..."
            className="w-full bg-[#090A0D] border border-white/10 text-white pl-8 pr-3 py-1.5 rounded text-xs placeholder:text-white/30 focus:border-copper-500 outline-none"
          />
        </div>

      </div>

      {/* Categories Grid */}
      {loading ? (
        <div className="py-24 text-center font-mono text-white/50">
          Loading material taxonomy and subcategory image archives...
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredCategories.map((cat) => {
            const isExpanded = expandedCategory === cat.id || expandedCategory === cat.slug;
            return (
              <div
                key={cat.id}
                className="bg-[#141820] border border-white/15 rounded-md overflow-hidden shadow-2xl flex flex-col justify-between hover:border-white/30 transition-all group"
              >
                {/* Hero Category Image Header */}
                <div className="relative w-full h-56 sm:h-64 bg-[#090A0D] overflow-hidden">
                  <img
                    src={cat.heroImage || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=80"}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141820] via-[#141820]/40 to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between font-mono text-[10px]">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 bg-[#090A0D]/90 backdrop-blur-md border border-white/20 text-white font-bold rounded">
                        CAT · {cat.code}
                      </span>
                      {cat.carbon_intensity_factor && (
                        <span className="px-2 py-1 bg-forest-800/80 backdrop-blur-md text-phosphor-400 border border-forest-600/50 font-semibold rounded">
                          {cat.carbon_intensity_factor} MT CO₂/MT Abated
                        </span>
                      )}
                    </div>

                    {cat.regulatoryQualification?.includes("UN") ? (
                      <span className="flex items-center gap-1 bg-amber-500/20 backdrop-blur-md border border-amber-500/40 text-amber-300 px-2 py-1 rounded font-bold">
                        <AlertTriangle className="w-3 h-3 text-amber-400" />
                        UN 3480 / CLASS 9 ADR
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 bg-[#090A0D]/80 backdrop-blur-md border border-white/15 text-white/80 px-2 py-1 rounded">
                        <ShieldCheck className="w-3 h-3 text-copper-400" />
                        ISRI CERTIFIED
                      </span>
                    )}
                  </div>

                  {/* Category Title Over Bottom of Image */}
                  <div className="absolute bottom-3 left-4 right-4">
                    <h2 className="text-2xl sm:text-3xl font-display font-extrabold uppercase text-white tracking-tight leading-none drop-shadow-md">
                      {cat.name}
                    </h2>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-grow justify-between gap-5 font-mono text-xs">
                  <div>
                    <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed mb-4">
                      {cat.description}
                    </p>

                    {/* Legal / Regulatory Trading Note */}
                    {cat.legalTradingNote && (
                      <div className="mb-4 p-3 bg-amber-500/10 border border-amber-500/25 rounded text-[11px] text-amber-200/90 font-sans">
                        <span className="font-bold text-amber-300 block mb-0.5 font-mono text-[10px] uppercase">
                          Compliance & Transport Notice:
                        </span>
                        {cat.legalTradingNote}
                      </div>
                    )}

                    {/* Subcategories Visual Showcase */}
                    <div className="pt-4 border-t border-white/10">
                      <div className="flex items-center justify-between mb-3 text-[11px]">
                        <span className="text-white/40 uppercase tracking-wider font-bold">
                          Verified Technical Grades ({cat.subcategories?.length || 0}):
                        </span>
                        <span className="text-copper-400 text-[10px]">SPOT BENCHMARKS</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {cat.subcategories?.map((sub) => (
                          <div
                            key={sub.id}
                            className="p-2.5 bg-[#090A0D] border border-white/10 rounded flex items-center gap-3 hover:border-white/25 transition-all"
                          >
                            {/* Subcategory Thumbnail Photo */}
                            <div className="w-12 h-12 rounded bg-[#141820] overflow-hidden shrink-0 border border-white/10">
                              <img
                                src={sub.image_url || cat.heroImage || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80"}
                                alt={sub.name}
                                className="w-full h-full object-cover"
                                loading="lazy"
                              />
                            </div>

                            <div className="flex flex-col min-w-0 flex-grow">
                              <span className="font-sans font-bold text-white text-xs truncate">
                                {sub.name}
                              </span>
                              <span className="text-white/40 text-[10px] truncate">
                                {sub.standard_grade} · {sub.typical_form}
                              </span>
                              {sub.reference_benchmark_price && (
                                <span className="text-copper-400 font-bold text-[11px] mt-0.5">
                                  ${sub.reference_benchmark_price} / {sub.pricing_unit || "MT"}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom CTA */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="text-[11px] text-white/40">
                      {cat.regulatoryQualification || "ISRI Standard Grade"}
                    </span>
                    <Link
                      href={`/marketplace?category=${cat.slug}`}
                      className="px-4 py-2 bg-copper-500/20 hover:bg-copper-500 text-copper-300 hover:text-white border border-copper-500/40 rounded text-xs font-bold transition-all flex items-center gap-1.5"
                    >
                      <span>Explore {cat.name}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Bottom Architectural Info Banner */}
      <div className="mt-16 p-8 bg-[#141820] border border-white/15 rounded-md flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-xs shadow-2xl">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-copper-400 font-bold uppercase mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>COMMODITY STANDARDIZATION PROTOCOL</span>
          </div>
          <h3 className="font-display font-bold text-2xl uppercase text-white mb-2">
            CAN&apos;T FIND YOUR SPECIFIC ALLOY OR RESIN GRADE?
          </h3>
          <p className="font-sans text-xs text-white/60 leading-relaxed">
            R Cube maintains secondary material specifications for over 120 industrial grades. Submit custom specifications with laboratory assay certificates for automated classification.
          </p>
        </div>

        <Link
          href="/contact"
          className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold uppercase tracking-wider rounded-full transition-all shrink-0 flex items-center gap-2"
        >
          <span>Request Custom Grade Integration</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

    </div>
  );
}
