"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { fetchCategories, Category } from "@/lib/api";
import { 
  ArrowRight, 
  AlertTriangle,
  Search,
  ShieldCheck,
} from "lucide-react";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeGroup, setActiveGroup] = useState<string>("all");
  const [searchFilter, setSearchFilter] = useState<string>("");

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
    <div className="w-full min-h-screen bg-[#EAE5D9] text-[#191C1A] pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-sans">
      
      {/* Editorial Header */}
      <div className="mb-12 pb-8 border-b border-[#D5CEC1] flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 text-[#244637] font-mono text-xs font-bold uppercase tracking-wider mb-2.5">
            <span className="w-2 h-2 rounded-full bg-[#244637] animate-pulse" />
            <span>GLOBAL INDUSTRIAL COMMODITY CLASSIFICATION</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-display font-extrabold uppercase tracking-tight text-[#191C1A] leading-[0.94]">
            14 MATERIAL CATEGORIES
          </h1>
          <p className="mt-3 text-[#64665F] text-sm sm:text-base max-w-3xl leading-relaxed font-sans">
            The comprehensive R³ industrial materials taxonomy mapping secondary raw alloys, technical polymers, decommissioned data-centre hardware, and circular commodities to accredited international trade standards (ISRI, ASTM, EN, ISO).
          </p>
        </div>

        <Link
          href="/marketplace"
          className="px-6 py-3 bg-[#C8785C] hover:bg-[#D6886D] text-white font-mono text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-sm hover:shadow shrink-0 flex items-center gap-2 active:scale-95"
        >
          <span>Explore Live Catalog</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Filter Tabs & Search Controls */}
      <div className="bg-[#F8F5EE] border border-[#D5CEC1] p-4 rounded-[20px] mb-10 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs shadow-warm">
        
        {/* Quick Filter Group Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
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
              className={`px-3.5 py-1.5 rounded-full text-xs whitespace-nowrap transition-all cursor-pointer font-medium ${
                activeGroup === grp.id
                  ? "bg-[#191C1A] text-white font-bold shadow-sm"
                  : "bg-white text-[#64665F] hover:text-[#191C1A] border border-[#D5CEC1]"
              }`}
            >
              {grp.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64665F]" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="Search taxonomy..."
            className="w-full bg-white border border-[#D5CEC1] text-[#191C1A] pl-9 pr-3 py-1.5 rounded-full text-xs placeholder:text-[#64665F]/50 focus:border-[#C8785C] outline-none shadow-sm font-sans"
          />
        </div>

      </div>

      {/* Categories Grid */}
      {loading ? (
        <div className="py-24 text-center font-mono text-[#64665F]">
          Loading material taxonomy and subcategory image archives...
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredCategories.map((cat) => {
            return (
              <div
                key={cat.id}
                className="bg-[#F8F5EE] border border-[#D5CEC1] rounded-[22px] overflow-hidden shadow-warm hover:shadow-warm-md hover:border-[#C8785C]/50 transition-all flex flex-col justify-between group"
              >
                {/* Hero Category Image Header */}
                <div className="relative w-full h-56 sm:h-64 bg-[#EAE5D9] overflow-hidden">
                  <img
                    src={cat.heroImage}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />

                  {/* Top Badges */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between font-mono text-[10px]">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 bg-[#101213]/90 backdrop-blur-md border border-white/15 text-white font-bold rounded-full">
                        CAT · {cat.code}
                      </span>
                      {cat.carbon_intensity_factor && (
                        <span className="px-2.5 py-1 bg-[#244637]/90 backdrop-blur-md text-[#F0F5F2] border border-[#244637] font-semibold rounded-full">
                          {cat.carbon_intensity_factor} MT CO₂/MT Abated
                        </span>
                      )}
                    </div>

                    {cat.regulatoryQualification?.includes("UN") || cat.code === "BATT" ? (
                      <span className="flex items-center gap-1 bg-amber-500/95 backdrop-blur-md text-black px-2.5 py-1 rounded-full font-bold text-[9px] shadow-sm">
                        <AlertTriangle className="w-3 h-3 text-black" />
                        UN 3480 / CLASS 9 ADR
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 bg-[#101213]/80 backdrop-blur-md border border-white/15 text-white/90 px-2.5 py-1 rounded-full text-[9px]">
                        <ShieldCheck className="w-3 h-3 text-[#24F0C8]" />
                        ISRI CERTIFIED
                      </span>
                    )}
                  </div>

                  {/* Category Title Over Bottom of Image */}
                  <div className="absolute bottom-4 left-5 right-5">
                    <h2 className="text-2xl sm:text-3xl font-display font-extrabold uppercase text-white tracking-tight leading-none drop-shadow-md">
                      {cat.name}
                    </h2>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-grow justify-between gap-5 font-mono text-xs">
                  <div>
                    <p className="font-sans text-xs sm:text-sm text-[#64665F] leading-relaxed mb-4">
                      {cat.description}
                    </p>

                    {/* Legal / Regulatory Trading Note */}
                    {cat.legalTradingNote && (
                      <div className="mb-4 p-3.5 bg-amber-500/10 border border-amber-500/30 rounded-[14px] text-[11px] text-amber-900 font-sans">
                        <span className="font-bold text-amber-800 block mb-0.5 font-mono text-[10px] uppercase">
                          Compliance & Transport Notice:
                        </span>
                        {cat.legalTradingNote}
                      </div>
                    )}

                    {/* Subcategories Visual Showcase */}
                    <div className="pt-4 border-t border-[#D5CEC1]">
                      <div className="flex items-center justify-between mb-3 text-[11px]">
                        <span className="text-[#64665F] uppercase tracking-wider font-bold">
                          Verified Technical Grades ({cat.subcategories?.length || 0}):
                        </span>
                        <span className="text-[#C8785C] text-[10px] font-bold">SPOT BENCHMARKS</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {cat.subcategories?.map((sub) => (
                          <div
                            key={sub.id}
                            className="p-2.5 bg-white border border-[#D5CEC1] rounded-[14px] flex items-center gap-3 hover:border-[#C8785C]/60 transition-all shadow-sm"
                          >
                            {/* Subcategory Thumbnail Photo */}
                            <div className="w-12 h-12 rounded-[10px] bg-[#EAE5D9] overflow-hidden shrink-0 border border-[#D5CEC1]">
                              <img
                                src={sub.image_url || cat.heroImage}
                                alt={sub.name}
                                className="w-full h-full object-cover"
                                loading="lazy"
                              />
                            </div>

                            <div className="flex flex-col min-w-0 flex-grow">
                              <span className="font-sans font-bold text-[#191C1A] text-xs truncate">
                                {sub.name}
                              </span>
                              <span className="text-[#64665F] text-[10px] truncate">
                                {sub.standard_grade} · {sub.typical_form}
                              </span>
                              {sub.reference_benchmark_price && (
                                <span className="text-[#C8785C] font-bold text-[11px] mt-0.5 tabular-nums">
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
                  <div className="pt-4 border-t border-[#D5CEC1] flex items-center justify-between">
                    <span className="text-[11px] text-[#64665F]">
                      {cat.regulatoryQualification || "ISRI Standard Grade"}
                    </span>
                    <Link
                      href={`/marketplace?category=${cat.slug}`}
                      className="px-4 py-2 bg-[#F3EFE6] hover:bg-[#C8785C] text-[#191C1A] hover:text-white border border-[#D5CEC1] hover:border-[#C8785C] rounded-full text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm active:scale-95"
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
      <div className="mt-16 p-8 bg-[#171A1B] text-white border border-[#303331] rounded-[22px] flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-xs shadow-xl">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-[#C8785C] font-bold uppercase mb-1">
            <ShieldCheck className="w-4 h-4 text-[#24F0C8]" />
            <span>COMMODITY STANDARDIZATION PROTOCOL</span>
          </div>
          <h3 className="font-display font-bold text-2xl uppercase text-white mb-2 tracking-tight">
            CAN&apos;T FIND YOUR SPECIFIC ALLOY OR RESIN GRADE?
          </h3>
          <p className="font-sans text-xs text-white/70 leading-relaxed">
            R Cube maintains secondary material specifications for over 120 industrial grades. Submit custom specifications with laboratory assay certificates for automated classification.
          </p>
        </div>

        <Link
          href="/contact"
          className="px-6 py-3 bg-[#C8785C] hover:bg-[#D6886D] text-white font-bold uppercase tracking-wider rounded-full transition-all shrink-0 flex items-center gap-2 shadow-sm active:scale-95"
        >
          <span>Request Custom Grade Integration</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

    </div>
  );
}
