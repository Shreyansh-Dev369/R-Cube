"use client";

import React from "react";
import Link from "next/link";
import { 
  CheckCircle, 
  ShieldCheck, 
  FileCheck2, 
  Search, 
  ArrowRight,
  TrendingDown,
  Layers,
  Award
} from "lucide-react";

export default function BuyersPage() {
  return (
    <div className="w-full min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono text-xs text-[#191C1A]">
      <div className="mb-12 pb-6 border-b border-[#D5CEC1]">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F3EFE6] border border-[#D5CEC1] rounded-full text-forest-800 font-mono text-[11px] font-bold uppercase tracking-wider mb-3">
          <span>FOR FOUNDRIES, SMELTERS & CONVERTERS</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-[#191C1A] tracking-tight uppercase leading-[0.96]">
          Reliable Feedstock with <br className="hidden sm:inline" />
          <span className="text-forest-700">Laboratory-Grade Specs</span>
        </h1>
        <p className="mt-4 text-[#64665F] font-sans text-sm sm:text-base max-w-2xl leading-relaxed">
          Secure continuous feedstock volumes across non-ferrous, steel, engineering polymers, and battery mass with certified assay reports and calibrated weighbridge accuracy.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="p-8 bg-[#F8F5EE] border border-[#D5CEC1] rounded-[22px] shadow-warm flex flex-col justify-between hover:shadow-warm-md hover:border-forest-700 transition-all">
          <div>
            <div className="w-12 h-12 rounded-[14px] bg-[#F3EFE6] border border-[#D5CEC1] flex items-center justify-center text-forest-700 mb-5">
              <FileCheck2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-display uppercase text-[#191C1A] mb-3">Pre-Shipment Assays</h3>
            <p className="text-[#64665F] font-sans text-xs sm:text-sm leading-relaxed">
              Every lot is backed by optical emission spectrometry (OES) or certified chemical certificates from SGS, Bureau Veritas, or accredited testing labs.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#D5CEC1] text-[11px] font-mono text-forest-800 font-bold">
            ISO 17025 ACCREDITED
          </div>
        </div>

        <div className="p-8 bg-[#F8F5EE] border border-[#D5CEC1] rounded-[22px] shadow-warm flex flex-col justify-between hover:shadow-warm-md hover:border-forest-700 transition-all">
          <div>
            <div className="w-12 h-12 rounded-[14px] bg-[#F3EFE6] border border-[#D5CEC1] flex items-center justify-center text-forest-700 mb-5">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-display uppercase text-[#191C1A] mb-3">Escrow Protected Capital</h3>
            <p className="text-[#64665F] font-sans text-xs sm:text-sm leading-relaxed">
              Your capital remains locked in an escrow account until your receiving weighbridge and quality team confirm lot specifications and net weight.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#D5CEC1] text-[11px] font-mono text-forest-800 font-bold">
            100% CUSTODY VAULT
          </div>
        </div>

        <div className="p-8 bg-[#F8F5EE] border border-[#D5CEC1] rounded-[22px] shadow-warm flex flex-col justify-between hover:shadow-warm-md hover:border-forest-700 transition-all">
          <div>
            <div className="w-12 h-12 rounded-[14px] bg-[#F3EFE6] border border-[#D5CEC1] flex items-center justify-center text-forest-700 mb-5">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-display uppercase text-[#191C1A] mb-3">Scope 3 Traceability</h3>
            <p className="text-[#64665F] font-sans text-xs sm:text-sm leading-relaxed">
              Each delivery includes a digital material passport with lot provenance, chemical assay, and certified avoided CO₂ emissions data for ESG audits.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#D5CEC1] text-[11px] font-mono text-forest-800 font-bold">
            CSRD & BRSR COMPLIANT
          </div>
        </div>
      </div>

      <div className="p-10 bg-[#171A1B] text-white border border-[#303331] rounded-[22px] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="font-mono text-xs text-[#C8785C] uppercase tracking-wider block mb-1">COMMERCIAL PROCUREMENT DESK</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display uppercase text-white mb-2">
            Procure Certified Materials Now
          </h2>
          <p className="text-white/70 font-sans text-sm max-w-xl">
            Search active certified lots or broadcast a custom procurement RFQ to qualified enterprise suppliers.
          </p>
        </div>
        <Link
          href="/marketplace"
          className="px-8 py-3.5 bg-[#C8785C] hover:bg-[#b5674c] text-white font-mono text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-lg hover:shadow-[#C8785C]/25 shrink-0 flex items-center gap-2"
        >
          <span>Explore Live Catalog</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
