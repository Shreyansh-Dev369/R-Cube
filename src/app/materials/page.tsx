"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  ArrowRight, 
  Layers, 
  Sparkles, 
  ShieldCheck, 
  Scale, 
  Search,
  ExternalLink,
  ChevronRight,
  Database
} from "lucide-react";
import { SPECIMEN_ARCHIVE, SpecimenId } from "@/components/3d/MaterialAtlasCanvas";

export default function MaterialsPage() {
  const [selectedSpecimen, setSelectedSpecimen] = useState<SpecimenId>("copper");

  const materialCategories = [
    {
      id: "metals",
      code: "MET-01",
      name: "Metals & Precision Alloys",
      tagline: "High Specular Non-Ferrous & Ferrous Metallurgy",
      description: "Electrolytically refined copper millberry, aerospace aluminium 6063 billets, austenitic stainless 316, and structural HMS 1/2.",
      specs: [
        { label: "Standard Grades", value: "ISRI Barley, Berry, Taste, 316 Solids" },
        { label: "Assay Methods", value: "Optical Emission Spectrometry (OES), XRF" },
        { label: "CO₂ Abatement", value: "4.8 to 8.2 MT CO₂ / MT" }
      ],
      filterQuery: "metals"
    },
    {
      id: "polymers",
      code: "POLY-02",
      name: "Industrial Polymers & Resins",
      tagline: "Translucent Crystalline Resins & Regrinds",
      description: "Hot-washed optical sort rPET bottle flakes (<25ppm PVC), injection-molding grade HDPE drum regrind, and engineering ABS purge.",
      specs: [
        { label: "Standard Grades", value: "Bottle-to-Bottle IV 0.76 dl/g, HDPE Blow MFI 0.05" },
        { label: "Assay Methods", value: "FTIR Spectroscopy, Melt Flow Index (MFI)" },
        { label: "CO₂ Abatement", value: "1.4 to 1.7 MT CO₂ / MT" }
      ],
      filterQuery: "polymers"
    },
    {
      id: "ewaste",
      code: "ELEC-03",
      name: "Electronics & Critical IT Assets",
      tagline: "High-Yield Precious Recovery & ITAD",
      description: "Decommissioned enterprise server racks, telecom motherboards, EV battery modules, and high-yield copper deflection coils.",
      specs: [
        { label: "Standard Grades", value: "ISRI High-Grade Gold Finger, R2v3 Certified" },
        { label: "Assay Methods", value: "Fire Assay Inductively Coupled Plasma (ICP)" },
        { label: "Yield Benchmark", value: "Au 180-240 g/MT · Cu 14-18%" }
      ],
      filterQuery: "ewaste"
    },
    {
      id: "surplus",
      code: "SURP-04",
      name: "Industrial Surplus & MRO",
      tagline: "Unused Mill-Certified Mechanical Inventory",
      description: "Unused stainless steel ball valves, seamless heat exchanger titanium tubing, large spherical roller bearings, and overstock electric drives.",
      specs: [
        { label: "Documentation", value: "Original Mill Test Reports (MTR) EN 10204 3.1" },
        { label: "Capital Discount", value: "45% to 65% Below OEM Price" },
        { label: "Preservation", value: "Factory Crated & Vapor-Sealed" }
      ],
      filterQuery: "all"
    },
    {
      id: "fibre",
      code: "FIBR-05",
      name: "Recovered Fibre & Secondary Pulp",
      tagline: "Calendered Secondary Cellulose & Kraft Bales",
      description: "Old Corrugated Containers (OCC Grade 11), double-sorted kraft paper, de-inked chemical pulp, and newsprint bales.",
      specs: [
        { label: "Moisture Content", value: "< 10% Calibrated Target" },
        { label: "Packaging", value: "High-Density Wire Bales (800-1100 kg)" },
        { label: "CO₂ Abatement", value: "1.1 MT CO₂ / MT" }
      ],
      filterQuery: "all"
    },
    {
      id: "minerals",
      code: "SIL-06",
      name: "Fused Glass Cullet & Mineral Slag",
      tagline: "Refractive Low-Iron Cullet & Foundry Sands",
      description: "Low-iron float glass cullet (SiO₂ 72.5%), amber container glass, blast furnace granulated slag, and processed casting sand.",
      specs: [
        { label: "Iron Content", value: "Fe₂O₃ < 0.015% Low-Iron" },
        { label: "Thermal Savings", value: "-280°C Furnace Melting Temperature Drop" },
        { label: "Delivery Form", value: "Crushed 10-25mm Aggregate" }
      ],
      filterQuery: "all"
    }
  ];

  const currentSpecimen = SPECIMEN_ARCHIVE[selectedSpecimen];

  return (
    <div className="w-full min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono text-xs">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row items-baseline justify-between mb-10 pb-6 border-b border-white/10 gap-4">
        <div>
          <span className="text-copper-400 font-semibold uppercase tracking-wider block mb-1">
            R³ / MATERIAL ANATOMY & STANDARDS
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold font-sans text-white tracking-tight">
            Industrial Material Directory
          </h1>
          <p className="text-white/60 font-sans text-sm mt-2 max-w-2xl leading-relaxed">
            Secondary raw materials categorized by physical crystal structure, elemental assay spectrometry, and ISRI commercial specifications.
          </p>
        </div>

        <Link
          href="/marketplace"
          className="px-5 py-2.5 bg-copper-500 hover:bg-copper-400 text-white rounded text-xs font-semibold flex items-center gap-2 transition-colors shrink-0"
        >
          <span>Explore Live Marketplace</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Featured Specimen Inspector Box */}
      <div className="mb-14 p-6 sm:p-8 bg-obsidian-900 border border-white/10 rounded-lg">
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: currentSpecimen.colorHex }} />
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              SPECIMEN FOCUS: {currentSpecimen.name}
            </span>
          </div>
          <span className="text-copper-400 text-[10px] bg-copper-500/10 px-2 py-0.5 rounded border border-copper-500/20">
            {currentSpecimen.gradeCode}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4 font-sans">
            <h2 className="text-2xl font-bold text-white tracking-tight">
              {currentSpecimen.name}
            </h2>
            <p className="text-sm text-white/70 leading-relaxed font-sans">
              {currentSpecimen.description}
            </p>
            <div className="p-3.5 bg-obsidian-950 border border-white/5 rounded font-mono text-xs text-white/80">
              <span className="text-white/40 block text-[10px] uppercase mb-1">Assay Profile:</span>
              <span>{currentSpecimen.assaySummary}</span>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-2 font-mono text-xs">
              <span className="text-white/60">Benchmark Spot Price:</span>
              <span className="text-copper-400 font-bold text-sm">{currentSpecimen.benchmarkPrice}</span>
              <span className="text-white/20">|</span>
              <span className="text-white/60">Carbon Yield:</span>
              <span className="text-phosphor-400 font-semibold">{currentSpecimen.carbonAbatement}</span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-2 font-mono">
            <span className="text-[10px] text-white/40 uppercase tracking-wider mb-1">
              Select Specimen to Inspect:
            </span>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(SPECIMEN_ARCHIVE) as SpecimenId[]).map((key) => {
                const item = SPECIMEN_ARCHIVE[key];
                const isSelected = selectedSpecimen === key;
                return (
                  <button
                    key={key}
                    onClick={() => setSelectedSpecimen(key)}
                    className={`p-2.5 rounded border text-left transition-all ${
                      isSelected
                        ? "bg-white/15 border-copper-400 text-white shadow-sm"
                        : "bg-obsidian-950 border-white/10 text-white/60 hover:text-white hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-1">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.colorHex }} />
                      <span className="text-[10px] uppercase tracking-wider text-white/40">{item.gradeCode.split(" ")[0]}</span>
                    </div>
                    <span className="font-semibold text-xs text-white block truncate">{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 6 Category Architecture Grid */}
      <div className="mb-14">
        <div className="flex items-center gap-2 mb-6">
          <Database className="w-4 h-4 text-copper-400" />
          <h2 className="text-lg font-bold font-sans text-white uppercase tracking-wider">
            Industrial Material Categories
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {materialCategories.map((cat) => (
            <div 
              key={cat.id}
              className="p-6 bg-obsidian-900 border border-white/10 rounded-md flex flex-col justify-between hover:border-copper-500/40 transition-colors group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] text-white/40 uppercase tracking-widest">{cat.code}</span>
                  <span className="text-[10px] text-copper-400 bg-copper-500/10 px-2 py-0.5 rounded border border-copper-500/20 font-semibold">
                    VERIFIED ISRI
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white font-sans mb-1 group-hover:text-copper-400 transition-colors">
                  {cat.name}
                </h3>
                <span className="text-[11px] text-white/40 block mb-3">{cat.tagline}</span>
                <p className="text-xs text-white/60 leading-relaxed font-sans mb-5">
                  {cat.description}
                </p>
              </div>

              <div>
                <div className="pt-4 border-t border-white/5 flex flex-col gap-2 text-[11px] mb-5">
                  {cat.specs.map((spec, i) => (
                    <div key={i} className="flex justify-between items-baseline gap-2">
                      <span className="text-white/40 shrink-0">{spec.label}:</span>
                      <span className="text-white/80 font-medium text-right truncate">{spec.value}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href={`/marketplace?category=${cat.filterQuery}`}
                  className="w-full py-2 bg-obsidian-950 hover:bg-copper-500/15 border border-white/10 hover:border-copper-500/40 text-white rounded text-center font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Filter Marketplace</span>
                  <ChevronRight className="w-3.5 h-3.5 text-copper-400" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quality Verification Protocol Callout */}
      <div className="p-6 bg-obsidian-900 border border-white/10 rounded-lg flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded bg-copper-500/10 border border-copper-500/20 flex items-center justify-center text-copper-400 shrink-0 mt-0.5">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-white font-bold font-sans text-base block mb-1">
              Need a Custom Laboratory Spectrometry Assay or Lot Inspection?
            </span>
            <p className="text-white/60 text-xs font-sans max-w-xl leading-relaxed">
              Every certified lot traded on R Cube can be ordered with independent SGS or Bureau Veritas lab assay seals and calibrated weighbridge gross-tare-net tickets.
            </p>
          </div>
        </div>
        <Link
          href="/quality"
          className="px-5 py-2.5 bg-copper-500 hover:bg-copper-400 text-white text-xs font-semibold rounded shrink-0 transition-colors"
        >
          View Quality Protocols
        </Link>
      </div>

    </div>
  );
}
