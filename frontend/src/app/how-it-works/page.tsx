"use client";

import React from "react";
import Link from "next/link";
import { 
  Sparkles, 
  Scale, 
  FileCheck2, 
  ShieldCheck, 
  Truck, 
  ArrowRight, 
  Lock,
  Layers,
  Banknote
} from "lucide-react";

export default function HowItWorksPage() {
  const steps = [
    {
      num: "01",
      title: "Material Ingestion & Computer Vision Grading",
      desc: "Supplier captures lot images. EfficientNet-B0 analyzes surface morphology and spectroscopic characteristics, predicting ISRI scrap grade and flagging unknown materials for lab audit.",
      icon: Sparkles
    },
    {
      num: "02",
      title: "Commercial RFQ Broadcast & Structured Negotiation",
      desc: "Buyers query live inventory or broadcast custom RFQs. Both parties negotiate through a cryptographic audit trail, adjusting unit prices, MOQ, and Incoterms (CIF, FOB, EXW).",
      icon: Scale
    },
    {
      num: "03",
      title: "Laboratory Assay & Weighbridge Tare Calibration",
      desc: "Third-party inspection bodies (SGS, Bureau Veritas) conduct optical emission spectrometry (OES) and moisture sampling. Dual weighbridge ticketing confirms net metric tonnage.",
      icon: FileCheck2
    },
    {
      num: "04",
      title: "100% Escrow Funding & Multimodal Transport",
      desc: "Buyer deposits purchase funds into an escrow vault. Freight dispatch commences with GPS seal tracking, bill of lading documentation, and custody transfer logs.",
      icon: Truck
    },
    {
      num: "05",
      title: "Custody Acceptance & Automated Payout Release",
      desc: "Upon delivery and receiving weighbridge confirmation, escrow funds are automatically disbursed to the supplier, accompanied by automated GSTIN/VAT tax invoices.",
      icon: Banknote
    }
  ];

  return (
    <div className="w-full min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono text-xs text-[#191C1A]">
      <div className="mb-12 pb-6 border-b border-[#D5CEC1]">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F3EFE6] border border-[#D5CEC1] rounded-full text-forest-800 font-mono text-[11px] font-bold uppercase tracking-wider mb-3">
          <span>OPERATIONAL ARCHITECTURE</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-[#191C1A] tracking-tight uppercase leading-[0.96]">
          How R³ Powers <br className="hidden sm:inline" />
          <span className="text-[#C8785C]">Industrial Trade</span>
        </h1>
        <p className="mt-4 text-[#64665F] font-sans text-sm sm:text-base max-w-2xl leading-relaxed">
          The step-by-step lifecycle connecting enterprise material generators with verified foundries, smelters, and re-processors with complete contractual, quality, and financial security.
        </p>
      </div>

      <div className="flex flex-col gap-6 mb-16">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div
              key={idx}
              className="p-8 bg-[#F8F5EE] border border-[#D5CEC1] rounded-[22px] shadow-warm flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:shadow-warm-md hover:border-[#C8785C] transition-all"
            >
              <div className="flex items-start gap-6">
                <span className="text-3xl font-black text-[#C8785C] font-mono tabular-nums shrink-0">
                  {s.num}
                </span>
                <div className="flex flex-col gap-1.5 max-w-2xl">
                  <h3 className="text-xl font-bold font-display uppercase text-[#191C1A]">
                    {s.title}
                  </h3>
                  <p className="text-[#64665F] font-sans text-sm leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
              <div className="w-12 h-12 rounded-[14px] bg-[#F3EFE6] border border-[#D5CEC1] flex items-center justify-center text-forest-700 shrink-0">
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-10 bg-[#171A1B] text-white border border-[#303331] rounded-[22px] shadow-2xl text-center flex flex-col items-center">
        <span className="font-mono text-xs text-[#C8785C] uppercase tracking-wider block mb-1">ENTERPRISE TRADE NETWORK</span>
        <h2 className="text-2xl sm:text-3xl font-extrabold font-display uppercase text-white mb-2">
          Ready to Connect Your Industrial Material Streams?
        </h2>
        <p className="text-white/70 font-sans text-sm max-w-md mb-6 leading-relaxed">
          Onboard your manufacturing or recycling facility. One unified enterprise account supports simultaneous buying and selling.
        </p>
        <Link
          href="/register"
          className="px-8 py-3.5 bg-[#C8785C] hover:bg-[#b5674c] text-white font-mono text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-lg hover:shadow-[#C8785C]/25"
        >
          Register Your Enterprise Now
        </Link>
      </div>
    </div>
  );
}
