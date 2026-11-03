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
    <div className="w-full min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono text-xs">
      <div className="mb-12 pb-6 border-b border-white/10">
        <span className="text-copper-400 font-semibold uppercase tracking-wider block mb-1">
          For Foundries, Smelters & Converters
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold font-sans text-white tracking-tight">
          Reliable Feedstock with Laboratory-Grade Specs
        </h1>
        <p className="mt-3 text-white/60 font-sans text-sm max-w-2xl leading-relaxed">
          Secure continuous feedstock volumes across non-ferrous, steel, engineering polymers, and battery mass with certified assay reports and calibrated weighbridge accuracy.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="p-6 bg-obsidian-900 border border-white/10 rounded-lg flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded bg-white/5 border border-white/10 flex items-center justify-center text-copper-400 mb-4">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold font-sans text-white mb-2">Pre-Shipment Assays</h3>
            <p className="text-white/70 font-sans text-xs leading-relaxed">
              Every lot is backed by optical emission spectrometry (OES) or certified chemical certificates from SGS, Bureau Veritas, or accredited testing labs.
            </p>
          </div>
        </div>

        <div className="p-6 bg-obsidian-900 border border-white/10 rounded-lg flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded bg-white/5 border border-white/10 flex items-center justify-center text-copper-400 mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold font-sans text-white mb-2">Escrow Protected Capital</h3>
            <p className="text-white/70 font-sans text-xs leading-relaxed">
              Your capital remains locked in an escrow account until your receiving weighbridge and quality team confirm lot specifications and net weight.
            </p>
          </div>
        </div>

        <div className="p-6 bg-obsidian-900 border border-white/10 rounded-lg flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded bg-white/5 border border-white/10 flex items-center justify-center text-copper-400 mb-4">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold font-sans text-white mb-2">Scope 3 Traceability</h3>
            <p className="text-white/70 font-sans text-xs leading-relaxed">
              Each delivery includes a digital material passport with lot provenance, chemical assay, and certified avoided CO₂ emissions data for ESG audits.
            </p>
          </div>
        </div>
      </div>

      <div className="p-10 bg-obsidian-900 border border-white/15 rounded-lg flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold font-sans text-white mb-1">
            Procure Certified Materials Now
          </h2>
          <p className="text-white/60 font-sans text-sm">
            Search active certified lots or broadcast a custom procurement RFQ.
          </p>
        </div>
        <Link
          href="/marketplace"
          className="px-6 py-3 bg-copper-500 hover:bg-copper-400 text-white font-semibold rounded text-xs transition-colors shrink-0"
        >
          Explore Live Catalog
        </Link>
      </div>
    </div>
  );
}
