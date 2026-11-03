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
    <div className="w-full min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono text-xs">
      <div className="mb-12 pb-6 border-b border-white/10">
        <span className="text-copper-400 font-semibold uppercase tracking-wider block mb-1">
          Operational Architecture
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold font-sans text-white tracking-tight">
          How R³ Powers Industrial Trade
        </h1>
        <p className="mt-3 text-white/60 font-sans text-sm max-w-2xl leading-relaxed">
          The step-by-step lifecycle connecting enterprise material generators with verified foundries, smelters, and re-processors with complete contractual, quality, and financial security.
        </p>
      </div>

      <div className="flex flex-col gap-8 mb-16">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div
              key={idx}
              className="p-8 bg-obsidian-900 border border-white/10 rounded-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:border-white/20 transition-all"
            >
              <div className="flex items-start gap-6">
                <span className="text-3xl font-black text-copper-500 font-mono">
                  {s.num}
                </span>
                <div className="flex flex-col gap-1.5 max-w-2xl">
                  <h3 className="text-xl font-bold font-sans text-white">
                    {s.title}
                  </h3>
                  <p className="text-white/70 font-sans text-sm leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
              <div className="w-12 h-12 rounded bg-white/5 border border-white/10 flex items-center justify-center text-copper-400 shrink-0">
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-10 bg-obsidian-900 border border-white/15 rounded-lg text-center flex flex-col items-center">
        <h2 className="text-2xl font-bold font-sans text-white mb-2">
          Ready to Connect Your Industrial Material Streams?
        </h2>
        <p className="text-white/60 font-sans text-sm max-w-md mb-6">
          Onboard your manufacturing or recycling facility. One unified enterprise account supports simultaneous buying and selling.
        </p>
        <Link
          href="/register"
          className="px-6 py-3 bg-copper-500 hover:bg-copper-400 text-white font-semibold rounded text-xs transition-colors"
        >
          Register Your Enterprise Now
        </Link>
      </div>
    </div>
  );
}
