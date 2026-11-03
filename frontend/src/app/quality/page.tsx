"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, FileCheck2, Scale, Microscope, CheckCircle2 } from "lucide-react";

export default function QualityPage() {
  return (
    <div className="w-full min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono text-xs">
      <div className="mb-12 pb-6 border-b border-white/10">
        <span className="text-copper-400 font-semibold uppercase tracking-wider block mb-1">
          Quality & Verification Protocol
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold font-sans text-white tracking-tight">
          Eliminating Discrepancies in Industrial Trade
        </h1>
        <p className="mt-3 text-white/60 font-sans text-sm max-w-2xl leading-relaxed">
          Traditional secondary material trading suffers from quality claims and weight disputes. R³ deploys a triple-lock verification standard: AI morphology pre-screening, independent accredited lab assays, and dual calibrated weighbridge ticketing.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="p-6 bg-obsidian-900 border border-white/10 rounded-lg flex flex-col gap-4">
          <Microscope className="w-8 h-8 text-copper-400" />
          <h3 className="text-lg font-bold font-sans text-white">Spectrometric Chemical Assays</h3>
          <p className="text-white/70 font-sans text-xs leading-relaxed">
            Metals undergo Optical Emission Spectrometry (OES) and X-ray Fluorescence (XRF) to determine precise elemental breakdown (Cu, Fe, Ni, Cr, Mo) down to 10 ppm tolerance.
          </p>
        </div>

        <div className="p-6 bg-obsidian-900 border border-white/10 rounded-lg flex flex-col gap-4">
          <Scale className="w-8 h-8 text-copper-400" />
          <h3 className="text-lg font-bold font-sans text-white">Digital Weighbridge Integration</h3>
          <p className="text-white/70 font-sans text-xs leading-relaxed">
            Calibrated dual weighbridge tickets establish gross, tare, and net weights at both loading and unloading facilities, eliminating weight discrepancies through automated settling.
          </p>
        </div>

        <div className="p-6 bg-obsidian-900 border border-white/10 rounded-lg flex flex-col gap-4">
          <ShieldCheck className="w-8 h-8 text-copper-400" />
          <h3 className="text-lg font-bold font-sans text-white">ISO & R2v3 Compliance</h3>
          <p className="text-white/70 font-sans text-xs leading-relaxed">
            All participating enterprises undergo KYC/GSTIN background checks and must provide valid ISO 9001/14001, state pollution control board (SPCB) consents, or R2v3 recycling licenses.
          </p>
        </div>
      </div>
    </div>
  );
}
