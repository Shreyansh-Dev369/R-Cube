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
  Factory,
  PlusCircle
} from "lucide-react";

export default function SuppliersPage() {
  return (
    <div className="w-full min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono text-xs text-[#181B19]">
      <div className="mb-12 pb-6 border-b border-[#E2DDD1]">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FDF8F0] border border-[#D47C5C]/30 rounded-full text-[#D47C5C] font-mono text-[11px] font-bold uppercase tracking-wider mb-3">
          <span>FOR INDUSTRIAL GENERATORS & RECYCLERS</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-[#181B19] tracking-tight uppercase leading-[0.96]">
          Monetize Industrial Surplus <br className="hidden sm:inline" />
          <span className="text-[#D47C5C]">at Global Spot Value</span>
        </h1>
        <p className="mt-4 text-[#6E706A] font-sans text-sm sm:text-base max-w-2xl leading-relaxed">
          Factories, ITADs, commercial dismantlers, and industrial warehouses: transform off-spec inventory, stamping off-cuts, and recyclable waste into audited revenue streams.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="p-8 bg-[#FBFAF6] border border-[#E2DDD1] rounded-[22px] shadow-warm flex flex-col justify-between hover:shadow-warm-md hover:border-[#D47C5C] transition-all">
          <div>
            <div className="w-12 h-12 rounded-[14px] bg-[#FDF8F0] border border-[#D47C5C]/30 flex items-center justify-center text-[#D47C5C] mb-5">
              <DollarSign className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-display uppercase text-[#181B19] mb-3">Instant Global Liquidity</h3>
            <p className="text-[#6E706A] font-sans text-xs sm:text-sm leading-relaxed">
              Bypass local broker discounts. Access verified foundries, smelters, and converters across India, Southeast Asia, and Europe competing for your scrap.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#E2DDD1] text-[11px] font-mono text-[#D47C5C] font-bold">
            DIRECT FOUNDRY BIDS
          </div>
        </div>

        <div className="p-8 bg-[#FBFAF6] border border-[#E2DDD1] rounded-[22px] shadow-warm flex flex-col justify-between hover:shadow-warm-md hover:border-[#D47C5C] transition-all">
          <div>
            <div className="w-12 h-12 rounded-[14px] bg-[#FDF8F0] border border-[#D47C5C]/30 flex items-center justify-center text-[#D47C5C] mb-5">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-display uppercase text-[#181B19] mb-3">AI-Assisted Listing Creation</h3>
            <p className="text-[#6E706A] font-sans text-xs sm:text-sm leading-relaxed">
              Take photos from the yard floor. Our computer vision engine identifies the alloy composition, grade, and form, drafting compliant listings in seconds.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#E2DDD1] text-[11px] font-mono text-[#D47C5C] font-bold">
            AUTOMATED LOT GRADING
          </div>
        </div>

        <div className="p-8 bg-[#FBFAF6] border border-[#E2DDD1] rounded-[22px] shadow-warm flex flex-col justify-between hover:shadow-warm-md hover:border-[#D47C5C] transition-all">
          <div>
            <div className="w-12 h-12 rounded-[14px] bg-[#FDF8F0] border border-[#D47C5C]/30 flex items-center justify-center text-[#D47C5C] mb-5">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-display uppercase text-[#181B19] mb-3">Guaranteed Escrow Payout</h3>
            <p className="text-[#6E706A] font-sans text-xs sm:text-sm leading-relaxed">
              Never worry about buyer default or delayed checks. 100% of purchase funds are locked in escrow before trucks leave your facility gates.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#E2DDD1] text-[11px] font-mono text-[#D47C5C] font-bold">
            ZERO NON-PAYMENT RISK
          </div>
        </div>
      </div>

      <div className="p-10 bg-[#19211D] text-white border border-[#33403A] rounded-[22px] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="font-mono text-xs text-[#D47C5C] uppercase tracking-wider block mb-1">SUPPLIER ONBOARDING</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display uppercase text-white mb-2">
            Start Liquidating Certified Lots Today
          </h2>
          <p className="text-white/70 font-sans text-sm max-w-xl">
            Join 120+ manufacturing plants monetizing industrial surplus through the R³ global exchange network.
          </p>
        </div>
        <Link
          href="/register"
          className="px-8 py-3.5 bg-[#D47C5C] hover:bg-[#BE6748] text-white font-mono text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-lg hover:shadow-[#D47C5C]/25 shrink-0 flex items-center gap-2"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Create Supplier Account</span>
        </Link>
      </div>
    </div>
  );
}
