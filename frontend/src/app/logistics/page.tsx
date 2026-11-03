"use client";

import React from "react";
import Link from "next/link";
import { Truck, Globe2, ShieldCheck, MapPin, Navigation, Anchor } from "lucide-react";

export default function LogisticsPage() {
  return (
    <div className="w-full min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono text-xs">
      <div className="mb-12 pb-6 border-b border-white/10">
        <span className="text-copper-400 font-semibold uppercase tracking-wider block mb-1">
          Multimodal Fulfilment & Custody
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold font-sans text-white tracking-tight">
          Industrial Freight & Hazardous Material Transit
        </h1>
        <p className="mt-3 text-white/60 font-sans text-sm max-w-2xl leading-relaxed">
          From domestic bulk flatbed transport to international 20ft/40ft ocean container shipping under standard Incoterms (EXW, FOB, CIF, DAP).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="p-6 bg-obsidian-900 border border-white/10 rounded-lg flex flex-col gap-4">
          <Truck className="w-8 h-8 text-copper-400" />
          <h3 className="text-lg font-bold font-sans text-white">Domestic Dedicated Fleets</h3>
          <p className="text-white/70 font-sans text-xs leading-relaxed">
            GPS-monitored heavy commercial vehicles (HCVs) equipped with digital tamper seals for moving dense baled metals, jumbo bulk bags, and shredded polymers.
          </p>
        </div>

        <div className="p-6 bg-obsidian-900 border border-white/10 rounded-lg flex flex-col gap-4">
          <Anchor className="w-8 h-8 text-copper-400" />
          <h3 className="text-lg font-bold font-sans text-white">Global Ocean Container Freight</h3>
          <p className="text-white/70 font-sans text-xs leading-relaxed">
            Direct coordination with container lines operating out of major industrial hubs: Nhava Sheva (JNPT), Mundra, Jebel Ali, Rotterdam, and Singapore.
          </p>
        </div>

        <div className="p-6 bg-obsidian-900 border border-white/10 rounded-lg flex flex-col gap-4">
          <ShieldCheck className="w-8 h-8 text-copper-400" />
          <h3 className="text-lg font-bold font-sans text-white">Basel Convention & Hazardous E-Waste</h3>
          <p className="text-white/70 font-sans text-xs leading-relaxed">
            Full compliance with national hazardous waste manifests, Form 10 hazardous waste movement tracking, and international transboundary shipment protocols.
          </p>
        </div>
      </div>
    </div>
  );
}
