"use client";

import React from "react";
import Link from "next/link";
import { 
  DollarSign, 
  Sparkles, 
  ShieldCheck, 
  BarChart2, 
  ArrowRight,
  TrendingUp,
  FileCheck2,
  Factory
} from "lucide-react";

export default function SuppliersPage() {
  return (
    <div className="w-full min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono text-xs">
      <div className="mb-12 pb-6 border-b border-white/10">
        <span className="text-copper-400 font-semibold uppercase tracking-wider block mb-1">
          For Industrial Generators & Recyclers
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold font-sans text-white tracking-tight">
          Monetize Industrial Surplus at Global Spot Value
        </h1>
        <p className="mt-3 text-white/60 font-sans text-sm max-w-2xl leading-relaxed">
          Factories, ITADs, commercial dismantlers, and industrial warehouses: transform off-spec inventory, stamping off-cuts, and recyclable waste into audited revenue streams.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="p-6 bg-obsidian-900 border border-white/10 rounded-lg flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded bg-white/5 border border-white/10 flex items-center justify-center text-copper-400 mb-4">
              <DollarSign className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold font-sans text-white mb-2">Instant Global Liquidity</h3>
            <p className="text-white/70 font-sans text-xs leading-relaxed">
              Bypass local broker discounts. Access verified foundries, smelters, and converters across India, Southeast Asia, and Europe competing for your scrap.
            </p>
          </div>
        </div>

        <div className="p-6 bg-obsidian-900 border border-white/10 rounded-lg flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded bg-white/5 border border-white/10 flex items-center justify-center text-copper-400 mb-4">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold font-sans text-white mb-2">AI-Assisted Listing Creation</h3>
            <p className="text-white/70 font-sans text-xs leading-relaxed">
              Take photos from the yard floor. Our computer vision engine identifies the alloy composition, grade, and form, drafting compliant listings in seconds.
            </p>
          </div>
        </div>

        <div className="p-6 bg-obsidian-900 border border-white/10 rounded-lg flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded bg-white/5 border border-white/10 flex items-center justify-center text-copper-400 mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold font-sans text-white mb-2">Guaranteed Escrow Payout</h3>
            <p className="text-white/70 font-sans text-xs leading-relaxed">
              Never worry about buyer default or delayed checks. 100% of purchase funds are locked in escrow before trucks leave your facility gates.
            </p>
          </div>
        </div>
      </div>

      <div className="p-10 bg-obsidian-900 border border-white/15 rounded-lg flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold font-sans text-white mb-1">
            Start Liquidating Certified Lots Today
          </h2>
          <p className="text-white/60 font-sans text-sm">
            Join 120+ manufacturing plants monetizing industrial surplus through R³.
          </p>
        </div>
        <Link
          href="/register"
          className="px-6 py-3 bg-copper-500 hover:bg-copper-400 text-white font-semibold rounded text-xs transition-colors shrink-0"
        >
          Create Supplier Account
        </Link>
      </div>
    </div>
  );
}
