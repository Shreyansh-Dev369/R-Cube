"use client";

import React from "react";
import Link from "next/link";
import { RCubeLogo } from "@/components/branding/RCubeLogo";
import { ShieldCheck, Globe2, Leaf, ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="w-full min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono text-xs text-[#191C1A]">
      <div className="mb-12 pb-6 border-b border-[#D5CEC1]">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F3EFE6] border border-[#D5CEC1] rounded-full text-forest-800 font-mono text-[11px] font-bold uppercase tracking-wider mb-3">
          <span>BRAND MANIFESTO & PHILOSOPHY</span>
        </div>
        <h1 className="text-3xl sm:text-6xl font-extrabold font-display text-[#191C1A] tracking-tight uppercase leading-[0.94]">
          VALUE IS NEVER <br className="hidden sm:inline" />
          <span className="text-[#C8785C]">WASTE.</span>
        </h1>
        <p className="mt-4 text-[#64665F] font-sans text-sm sm:text-base max-w-2xl leading-relaxed">
          R³ (R Cube) was founded on a singular conviction: the concept of &quot;waste&quot; is an industrial failure of visibility, specification, and trust. Every discarded stamping, purée pellet, copper cable off-cut, and decommissioned lithium cell possesses quantifiable physical value.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="p-8 bg-[#F8F5EE] border border-[#D5CEC1] rounded-[22px] shadow-warm flex flex-col gap-4 hover:shadow-warm-md hover:border-[#C8785C] transition-all">
          <span className="text-3xl font-black text-[#C8785C] font-mono">R¹</span>
          <h3 className="text-xl font-bold font-display uppercase text-[#191C1A]">REDUCE</h3>
          <p className="text-[#64665F] font-sans text-xs sm:text-sm leading-relaxed">
            Eliminating primary resource extraction. By restoring high-grade secondary materials into continuous industrial manufacturing loops, virgin ore extraction and petroleum polymer synthesis are systematically minimized.
          </p>
        </div>

        <div className="p-8 bg-[#F8F5EE] border border-[#D5CEC1] rounded-[22px] shadow-warm flex flex-col gap-4 hover:shadow-warm-md hover:border-[#C8785C] transition-all">
          <span className="text-3xl font-black text-[#C8785C] font-mono">R²</span>
          <h3 className="text-xl font-bold font-display uppercase text-[#191C1A]">REUSE</h3>
          <p className="text-[#64665F] font-sans text-xs sm:text-sm leading-relaxed">
            Preserving structural energy. Decommissioned transformers, structural I-beams, server chassis, and electric motor stators are routed to direct refurbishment and remanufacturing rather than down-cycled melting.
          </p>
        </div>

        <div className="p-8 bg-[#F8F5EE] border border-[#D5CEC1] rounded-[22px] shadow-warm flex flex-col gap-4 hover:shadow-warm-md hover:border-[#C8785C] transition-all">
          <span className="text-3xl font-black text-[#C8785C] font-mono">R³</span>
          <h3 className="text-xl font-bold font-display uppercase text-[#191C1A]">RECYCLE</h3>
          <p className="text-[#64665F] font-sans text-xs sm:text-sm leading-relaxed">
            Precision metallurgical and polymer recovery. Utilizing computer vision, optical emission assays, and hydrometallurgical refining to transform spent batteries and scrap alloys into certified 99.99% raw feedstock.
          </p>
        </div>
      </div>

      <div className="p-10 bg-[#171A1B] text-white border border-[#303331] rounded-[22px] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="font-mono text-xs text-[#C8785C] uppercase tracking-wider block mb-1">GLOBAL EXCHANGE NETWORK</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display uppercase text-white mb-2">
            Join the Industrial Material Economy
          </h2>
          <p className="text-white/70 font-sans text-sm max-w-xl">
            Explore active secondary commodity lots or onboard your manufacturing plant as a verified supplier.
          </p>
        </div>
        <Link
          href="/marketplace"
          className="px-8 py-3.5 bg-[#C8785C] hover:bg-[#b5674c] text-white font-mono text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-lg hover:shadow-[#C8785C]/25 shrink-0 flex items-center gap-2"
        >
          <span>Explore Marketplace</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
