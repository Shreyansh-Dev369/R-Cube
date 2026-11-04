"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, FileCheck2, Scale, Microscope, CheckCircle2, ArrowRight } from "lucide-react";

export default function QualityPage() {
  return (
    <div className="w-full min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono text-xs text-[#191C1A]">
      <div className="mb-12 pb-6 border-b border-[#D5CEC1]">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F3EFE6] border border-[#D5CEC1] rounded-full text-forest-800 font-mono text-[11px] font-bold uppercase tracking-wider mb-3">
          <ShieldCheck className="w-3.5 h-3.5 text-forest-700" />
          <span>QUALITY & VERIFICATION PROTOCOL</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-[#191C1A] tracking-tight uppercase leading-[0.96]">
          Eliminating Discrepancies <br className="hidden sm:inline" />
          <span className="text-forest-700">in Industrial Trade</span>
        </h1>
        <p className="mt-4 text-[#64665F] font-sans text-sm sm:text-base max-w-2xl leading-relaxed">
          Traditional secondary material trading suffers from quality claims and weight disputes. R³ deploys a triple-lock verification standard: AI morphology pre-screening, independent accredited lab assays, and dual calibrated weighbridge ticketing.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="p-8 bg-[#F8F5EE] border border-[#D5CEC1] rounded-[22px] shadow-warm flex flex-col justify-between hover:shadow-warm-md hover:border-forest-700 transition-all">
          <div>
            <div className="w-12 h-12 rounded-[14px] bg-[#F3EFE6] border border-[#D5CEC1] flex items-center justify-center text-forest-700 mb-5">
              <Microscope className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-display uppercase text-[#191C1A] mb-3">Spectrometric Chemical Assays</h3>
            <p className="text-[#64665F] font-sans text-xs sm:text-sm leading-relaxed">
              Metals undergo Optical Emission Spectrometry (OES) and X-ray Fluorescence (XRF) to determine precise elemental breakdown (Cu, Fe, Ni, Cr, Mo) down to 10 ppm tolerance.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#D5CEC1] text-[11px] font-mono text-forest-800 font-bold">
            OES & XRF ANALYSIS
          </div>
        </div>

        <div className="p-8 bg-[#F8F5EE] border border-[#D5CEC1] rounded-[22px] shadow-warm flex flex-col justify-between hover:shadow-warm-md hover:border-forest-700 transition-all">
          <div>
            <div className="w-12 h-12 rounded-[14px] bg-[#F3EFE6] border border-[#D5CEC1] flex items-center justify-center text-forest-700 mb-5">
              <Scale className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-display uppercase text-[#191C1A] mb-3">Digital Weighbridge Integration</h3>
            <p className="text-[#64665F] font-sans text-xs sm:text-sm leading-relaxed">
              Calibrated dual weighbridge tickets establish gross, tare, and net weights at both loading and unloading facilities, eliminating weight discrepancies through automated settling.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#D5CEC1] text-[11px] font-mono text-forest-800 font-bold">
            LEGAL METROLOGY ACT CERTIFIED
          </div>
        </div>

        <div className="p-8 bg-[#F8F5EE] border border-[#D5CEC1] rounded-[22px] shadow-warm flex flex-col justify-between hover:shadow-warm-md hover:border-forest-700 transition-all">
          <div>
            <div className="w-12 h-12 rounded-[14px] bg-[#F3EFE6] border border-[#D5CEC1] flex items-center justify-center text-forest-700 mb-5">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-display uppercase text-[#191C1A] mb-3">ISO & R2v3 Compliance</h3>
            <p className="text-[#64665F] font-sans text-xs sm:text-sm leading-relaxed">
              All participating enterprises undergo KYC/GSTIN background checks and must provide valid ISO 9001/14001, state pollution control board (SPCB) consents, or R2v3 recycling licenses.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#D5CEC1] text-[11px] font-mono text-forest-800 font-bold">
            ENTERPRISE KYC VERIFIED
          </div>
        </div>
      </div>

      <div className="p-10 bg-[#171A1B] text-white border border-[#303331] rounded-[22px] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="font-mono text-xs text-[#C8785C] uppercase tracking-wider block mb-1">INSPECTION STANDARDS</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display uppercase text-white mb-2">
            Audit Pre-Shipment Laboratory Assays
          </h2>
          <p className="text-white/70 font-sans text-sm max-w-xl">
            Browse verified marketplace lots with full spectrometry documentation and mill test reports attached.
          </p>
        </div>
        <Link
          href="/marketplace"
          className="px-8 py-3.5 bg-[#C8785C] hover:bg-[#b5674c] text-white font-mono text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-lg hover:shadow-[#C8785C]/25 shrink-0 flex items-center gap-2"
        >
          <span>Explore Verified Lots</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
