"use client";

import React from "react";
import Link from "next/link";
import { RCubeLogo } from "@/components/branding/RCubeLogo";
import { ShieldCheck, Globe2, Leaf, ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="w-full min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono text-xs">
      <div className="mb-12 pb-6 border-b border-white/10">
        <span className="text-copper-400 font-semibold uppercase tracking-wider block mb-1">
          Brand Manifesto & Philosophy
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold font-sans text-white tracking-tight">
          VALUE IS NEVER WASTE.
        </h1>
        <p className="mt-3 text-white/60 font-sans text-sm max-w-2xl leading-relaxed">
          R³ (R Cube) was founded on a singular conviction: the concept of &quot;waste&quot; is an industrial failure of visibility, specification, and trust. Every discarded stamping, purée pellet, copper cable off-cut, and decommissioned lithium cell possesses quantifiable physical value.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="p-8 bg-obsidian-900 border border-white/10 rounded-lg flex flex-col gap-3">
          <span className="text-3xl font-black text-copper-400">R¹</span>
          <h3 className="text-xl font-bold font-sans text-white">REDUCE</h3>
          <p className="text-white/70 font-sans text-xs leading-relaxed">
            Eliminating primary resource extraction. By restoring high-grade secondary materials into continuous industrial manufacturing loops, virgin ore extraction and petroleum polymer synthesis are systematically minimized.
          </p>
        </div>

        <div className="p-8 bg-obsidian-900 border border-white/10 rounded-lg flex flex-col gap-3">
          <span className="text-3xl font-black text-copper-400">R²</span>
          <h3 className="text-xl font-bold font-sans text-white">REUSE</h3>
          <p className="text-white/70 font-sans text-xs leading-relaxed">
            Preserving structural energy. Decommissioned transformers, structural I-beams, server chassis, and electric motor stators are routed to direct refurbishment and remanufacturing rather than down-cycled melting.
          </p>
        </div>

        <div className="p-8 bg-obsidian-900 border border-white/10 rounded-lg flex flex-col gap-3">
          <span className="text-3xl font-black text-copper-400">R³</span>
          <h3 className="text-xl font-bold font-sans text-white">RECYCLE</h3>
          <p className="text-white/70 font-sans text-xs leading-relaxed">
            Precision metallurgical and polymer recovery. Utilizing computer vision, optical emission assays, and hydrometallurgical refining to transform spent batteries and scrap alloys into certified 99.99% raw feedstock.
          </p>
        </div>
      </div>
    </div>
  );
}
