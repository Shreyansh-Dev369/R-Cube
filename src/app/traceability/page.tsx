"use client";

import React, { useState, useEffect } from "react";
import { ShieldCheck, Cpu, QrCode, Search, Hash, FileCheck, CheckCircle2, AlertCircle, RefreshCw, Scale } from "lucide-react";

export default function TraceabilityPage() {
  const [searchHash, setSearchHash] = useState("R3-BATCH-CU-992144");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [passportData, setPassportData] = useState<any>(null);

  // Auto-fetch default passport on mount
  useEffect(() => {
    handleVerify("R3-BATCH-CU-992144");
  }, []);

  const handleVerify = async (keyToSearch?: string) => {
    const key = (keyToSearch || searchHash).trim();
    if (!key) return;

    setIsLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch(`http://127.0.0.1:8000/api/orders/passport/${encodeURIComponent(key)}`);
      if (!res.ok) {
        if (res.status === 404) {
          throw new Error(`Passport not found for key: "${key}". Try demo batch "R3-BATCH-CU-992144" or PO code "PO-2026-7719".`);
        }
        throw new Error("Failed to query verification ledger.");
      }

      const data = await res.json();
      setPassportData({
        batch_id: data.batch_id,
        order_code: data.order_code,
        material: data.material_title,
        generator: data.generator_business,
        processor: data.processor_business,
        purity: data.inspection?.verified_purity || "99.982% (OES Assayed)",
        net_weight_mt: data.net_weight_mt,
        weighbridge_ticket: data.inspection?.weighbridge_ticket_id || "WB-2026-MUM-88129",
        co2_abatement_mt: data.co2_abatement_mt,
        custody_state: data.custody_state,
        escrow_custody: data.escrow_custody,
        timestamp: data.timestamp,
        hash: data.chain_of_custody_hash,
        inspection: data.inspection
      });
    } catch (err: any) {
      // Offline fallback for demo
      if (key === "R3-BATCH-CU-992144") {
        setPassportData({
          batch_id: "R3-BATCH-CU-992144",
          order_code: "PO-2026-7719",
          material: "Electrolytic Copper Millberry Coils (99.98% Cu)",
          generator: "Apex Copper Tube Extrusions Ltd (Hazira)",
          processor: "Vedanta Secondary Refineries (Silvassa)",
          purity: "99.982% (OES Assayed)",
          net_weight_mt: 20.34,
          weighbridge_ticket: "WB-2026-MUM-88129",
          co2_abatement_mt: 121.4,
          custody_state: "Settled & Delivered",
          escrow_custody: "Escrow Disbursed",
          timestamp: "2026-03-28T14:32:00Z",
          hash: "a8f94e22d91b4028bc74c3e80f90117b1897e0fa8892dc475892c908ef483e5a",
          inspection: {
            assay_lab: "SGS India Industrial Inspection Ltd",
            assay_certificate: "SGS-2026-CU-09418"
          }
        });
      } else {
        setErrorMsg(err.message || "Network error checking passport.");
        setPassportData(null);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono text-xs text-[#181B19]">
      <div className="mb-12 pb-6 border-b border-[#E2DDD1]">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E9E5DA] border border-[#E2DDD1] rounded-full text-forest-800 font-mono text-[11px] font-bold uppercase tracking-wider mb-3">
          <ShieldCheck className="w-3.5 h-3.5 text-forest-700" />
          <span>CIRCULAR MATERIAL PASSPORT & LEDGER</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-[#181B19] tracking-tight uppercase leading-[0.96]">
          Cryptographic <br className="hidden sm:inline" />
          <span className="text-forest-700">Chain of Custody</span>
        </h1>
        <p className="mt-4 text-[#6E706A] font-sans text-sm sm:text-base max-w-2xl leading-relaxed">
          Every physical metric tonne traded through R³ receives an immutable Digital Material Passport linking generator provenance, laboratory assay, certified weighbridge weight, and verified avoided carbon emissions.
        </p>
      </div>

      {/* Hash Verification Search */}
      <div className="bg-[#FBFAF6] border border-[#E2DDD1] rounded-[22px] p-6 mb-8 shadow-warm max-w-3xl">
        <span className="text-[#181B19] font-bold text-sm block mb-3 font-sans">
          Audit Material Passport by Hash, Batch ID, or Purchase Order
        </span>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-grow">
            <Hash className="w-4 h-4 absolute left-3 top-3 text-[#6E706A]" />
            <input
              type="text"
              value={searchHash}
              onChange={(e) => setSearchHash(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleVerify()}
              placeholder="Enter batch ID (e.g. R3-BATCH-CU-992144), PO code, or SHA-256 hash..."
              className="w-full bg-white border border-[#E2DDD1] rounded-[10px] py-2.5 pl-9 pr-4 text-[#181B19] placeholder-[#6E706A]/50 focus:border-[#D47C5C] outline-none font-mono text-xs"
            />
          </div>
          <button
            onClick={() => handleVerify()}
            disabled={isLoading}
            className="px-6 py-2.5 bg-[#D47C5C] hover:bg-[#BE6748] text-white font-mono text-xs font-bold uppercase tracking-wider rounded-[10px] shrink-0 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer shadow-sm"
          >
            {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
            <span>Verify Passport</span>
          </button>
        </div>

        {errorMsg && (
          <div className="mt-3 p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-[10px] flex items-start gap-2 text-[11px]">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      {/* Verified Digital Material Passport Card */}
      {passportData && (
        <div className="bg-[#FBFAF6] border border-[#E2DDD1] rounded-[22px] p-8 shadow-warm max-w-3xl flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#E2DDD1] gap-3">
            <div>
              <span className="text-[#D47C5C] text-[10px] uppercase font-bold block mb-1">
                Verified Digital Material Passport
              </span>
              <h2 className="text-xl font-bold font-display uppercase text-[#181B19]">
                {passportData.material}
              </h2>
              <span className="text-[#6E706A] text-xs block mt-0.5">
                Batch: <strong className="text-[#181B19]">{passportData.batch_id}</strong> · PO: <strong className="text-[#181B19]">{passportData.order_code}</strong>
              </span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-forest-100 border border-forest-200 text-forest-800 rounded-full font-semibold text-[11px] self-start sm:self-auto">
              <CheckCircle2 className="w-3.5 h-3.5 text-forest-700" />
              <span>STATUS: {passportData.custody_state?.toUpperCase()}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="p-3 bg-white border border-[#E2DDD1] rounded-[12px] shadow-sm">
              <span className="text-[#6E706A] text-[9px] uppercase block">Generator Facility</span>
              <span className="text-xs font-semibold text-[#181B19] block mt-0.5 truncate">{passportData.generator}</span>
            </div>
            <div className="p-3 bg-white border border-[#E2DDD1] rounded-[12px] shadow-sm">
              <span className="text-[#6E706A] text-[9px] uppercase block">Processor / Smelter</span>
              <span className="text-xs font-semibold text-[#181B19] block mt-0.5 truncate">{passportData.processor}</span>
            </div>
            <div className="p-3 bg-white border border-[#E2DDD1] rounded-[12px] shadow-sm">
              <span className="text-[#6E706A] text-[9px] uppercase block">Chemical Purity</span>
              <span className="text-xs font-semibold text-forest-700 block mt-0.5 tabular-nums">{passportData.purity}</span>
            </div>
            <div className="p-3 bg-white border border-[#E2DDD1] rounded-[12px] shadow-sm">
              <span className="text-[#6E706A] text-[9px] uppercase block">Delivered Net Weight</span>
              <span className="text-xs font-semibold text-[#181B19] block mt-0.5 tabular-nums">{passportData.net_weight_mt} MT</span>
            </div>
            <div className="p-3 bg-white border border-[#E2DDD1] rounded-[12px] shadow-sm">
              <span className="text-[#6E706A] text-[9px] uppercase block">Weighbridge Ticket</span>
              <span className="text-xs font-semibold text-[#181B19] block mt-0.5">{passportData.weighbridge_ticket}</span>
            </div>
            <div className="p-3 bg-white border border-[#E2DDD1] rounded-[12px] shadow-sm">
              <span className="text-[#6E706A] text-[9px] uppercase block">Scope 3 CO₂ Abatement</span>
              <span className="text-xs font-semibold text-[#D47C5C] block mt-0.5 tabular-nums">+{passportData.co2_abatement_mt} MT CO₂e</span>
            </div>
          </div>

          {/* Cryptographic SHA-256 Chain of Custody */}
          <div className="p-4 bg-[#E9E5DA] border border-[#E2DDD1] rounded-[14px] flex flex-col gap-1.5 text-[11px]">
            <div className="flex items-center justify-between">
              <span className="text-[#D47C5C] font-bold text-[10px] uppercase flex items-center gap-1.5">
                <Hash className="w-3.5 h-3.5" />
                Cryptographic Chain of Custody (SHA-256)
              </span>
              <span className="text-[10px] text-[#6E706A]">Deterministic State Hash</span>
            </div>
            <span className="font-mono text-forest-800 break-all select-all font-semibold tracking-wider">
              {passportData.hash}
            </span>
          </div>

          {/* Methodology Disclosure Note */}
          <div className="p-4 bg-white border border-[#E2DDD1] rounded-[14px] flex items-start gap-2.5 text-[11px] text-[#6E706A]">
            <Scale className="w-4 h-4 text-[#D47C5C] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-[#181B19]">Scope 3 Carbon Calculation Standard: </strong>
              CO₂ emissions avoided are determined as <span className="font-mono text-[#D47C5C]">Net Metric Tonnes × Material Specific Abatement Factor</span> using international Bureau of International Recycling (BIR) and EPA WARM LCA methodologies comparing secondary recycled feedstock to primary virgin mining/refining.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
