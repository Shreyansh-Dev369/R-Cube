"use client";

import React from "react";
import Link from "next/link";
import { Truck, Globe2, ShieldCheck, MapPin, Navigation, Anchor, ArrowRight } from "lucide-react";

export default function LogisticsPage() {
  return (
    <div className="w-full min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono text-xs text-[#191C1A]">
      <div className="mb-12 pb-6 border-b border-[#D5CEC1]">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F3EFE6] border border-[#D5CEC1] rounded-full text-forest-800 font-mono text-[11px] font-bold uppercase tracking-wider mb-3">
          <Truck className="w-3.5 h-3.5 text-forest-700" />
          <span>MULTIMODAL FULFILMENT & CUSTODY</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-[#191C1A] tracking-tight uppercase leading-[0.96]">
          Industrial Freight & <br className="hidden sm:inline" />
          <span className="text-[#C8785C]">Hazardous Material Transit</span>
        </h1>
        <p className="mt-4 text-[#64665F] font-sans text-sm sm:text-base max-w-2xl leading-relaxed">
          From domestic bulk flatbed transport to international 20ft/40ft ocean container shipping under standard Incoterms (EXW, FOB, CIF, DAP).
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="p-8 bg-[#F8F5EE] border border-[#D5CEC1] rounded-[22px] shadow-warm flex flex-col justify-between hover:shadow-warm-md hover:border-forest-700 transition-all">
          <div>
            <div className="w-12 h-12 rounded-[14px] bg-[#F3EFE6] border border-[#D5CEC1] flex items-center justify-center text-forest-700 mb-5">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-display uppercase text-[#191C1A] mb-3">Domestic Dedicated Fleets</h3>
            <p className="text-[#64665F] font-sans text-xs sm:text-sm leading-relaxed">
              GPS-monitored heavy commercial vehicles (HCVs) equipped with digital tamper seals for moving dense baled metals, jumbo bulk bags, and shredded polymers.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#D5CEC1] text-[11px] font-mono text-forest-800 font-bold">
            GPS TAMPER SEAL TRACKING
          </div>
        </div>

        <div className="p-8 bg-[#F8F5EE] border border-[#D5CEC1] rounded-[22px] shadow-warm flex flex-col justify-between hover:shadow-warm-md hover:border-forest-700 transition-all">
          <div>
            <div className="w-12 h-12 rounded-[14px] bg-[#F3EFE6] border border-[#D5CEC1] flex items-center justify-center text-forest-700 mb-5">
              <Anchor className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-display uppercase text-[#191C1A] mb-3">Global Ocean Container Freight</h3>
            <p className="text-[#64665F] font-sans text-xs sm:text-sm leading-relaxed">
              Direct coordination with container lines operating out of major industrial hubs: Nhava Sheva (JNPT), Mundra, Jebel Ali, Rotterdam, and Singapore.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#D5CEC1] text-[11px] font-mono text-forest-800 font-bold">
            INCOTERMS 2020 COMPLIANT
          </div>
        </div>

        <div className="p-8 bg-[#F8F5EE] border border-[#D5CEC1] rounded-[22px] shadow-warm flex flex-col justify-between hover:shadow-warm-md hover:border-forest-700 transition-all">
          <div>
            <div className="w-12 h-12 rounded-[14px] bg-[#F3EFE6] border border-[#D5CEC1] flex items-center justify-center text-[#C8785C] mb-5">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-display uppercase text-[#191C1A] mb-3">Basel & ADR Regulated Cargo</h3>
            <p className="text-[#64665F] font-sans text-xs sm:text-sm leading-relaxed">
              Full compliance with national hazardous waste manifests, Form 10 hazardous waste movement tracking, and international transboundary shipment protocols.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#D5CEC1] text-[11px] font-mono text-[#C8785C] font-bold">
            UN 3480 / CLASS 9 QUALIFIED
          </div>
        </div>
      </div>

      <div className="p-10 bg-[#171A1B] text-white border border-[#303331] rounded-[22px] shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="font-mono text-xs text-[#C8785C] uppercase tracking-wider block mb-1">FREIGHT NETWORK</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display uppercase text-white mb-2">
            Multimodal Shipping Integrated with Escrow
          </h2>
          <p className="text-white/70 font-sans text-sm max-w-xl">
            Inland freight bills of lading and container dispatch milestones are synchronized directly with escrow release triggers.
          </p>
        </div>
        <Link
          href="/marketplace"
          className="px-8 py-3.5 bg-[#C8785C] hover:bg-[#b5674c] text-white font-mono text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-lg hover:shadow-[#C8785C]/25 shrink-0 flex items-center gap-2"
        >
          <span>Explore Live Lots</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
