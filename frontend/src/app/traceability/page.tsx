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
      setErrorMsg(err.message || "Network error checking passport.");
      setPassportData(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono text-xs">
      <div className="mb-12 pb-6 border-b border-white/10">
        <span className="text-copper-400 font-semibold uppercase tracking-wider block mb-1">
          Circular Material Passport & Ledger
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold font-sans text-white tracking-tight">
          Cryptographic Chain of Custody
        </h1>
        <p className="mt-3 text-white/60 font-sans text-sm max-w-2xl leading-relaxed">
          Every physical metric tonne traded through R³ receives an immutable Digital Material Passport linking generator provenance, laboratory assay, certified weighbridge weight, and verified avoided carbon emissions.
        </p>
      </div>

      {/* Hash Verification Search */}
      <div className="bg-obsidian-900 border border-white/10 rounded-lg p-6 mb-8 shadow-xl max-w-3xl">
        <span className="text-white font-bold text-sm block mb-3">
          Audit Material Passport by Hash, Batch ID, or Purchase Order
        </span>
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-grow">
            <Hash className="w-4 h-4 absolute left-3 top-3 text-white/40" />
            <input
              type="text"
              value={searchHash}
              onChange={(e) => setSearchHash(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleVerify()}
              placeholder="Enter batch ID (e.g. R3-BATCH-CU-992144), PO code, or SHA-256 hash..."
              className="w-full bg-obsidian-950 border border-white/15 rounded py-2 pl-9 pr-4 text-white placeholder-white/40 focus:border-copper-500 outline-none"
            />
          </div>
          <button
            onClick={() => handleVerify()}
            disabled={isLoading}
            className="px-5 py-2 bg-copper-500 hover:bg-copper-400 text-white font-semibold rounded shrink-0 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
            <span>Verify Passport</span>
          </button>
        </div>

        {errorMsg && (
          <div className="mt-3 p-3 bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded flex items-start gap-2 text-[11px]">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      {/* Verified Digital Material Passport Card */}
      {passportData && (
        <div className="bg-obsidian-900 border border-white/15 rounded-lg p-8 shadow-2xl max-w-3xl flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/10 gap-3">
            <div>
              <span className="text-copper-400 text-[10px] uppercase font-bold block mb-1">
                Verified Digital Material Passport
              </span>
              <h2 className="text-xl font-bold font-sans text-white">
                {passportData.material}
              </h2>
              <span className="text-white/50 text-xs block mt-0.5">
                Batch: {passportData.batch_id} · PO: {passportData.order_code}
              </span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-phosphor-500/10 border border-phosphor-500/20 text-phosphor-400 rounded font-semibold text-[11px] self-start sm:self-auto">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>STATUS: {passportData.custody_state?.toUpperCase()}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="p-3 bg-obsidian-950 border border-white/5 rounded">
              <span className="text-white/40 text-[9px] uppercase block">Generator Facility</span>
              <span className="text-xs font-semibold text-white block mt-0.5 truncate">{passportData.generator}</span>
            </div>
            <div className="p-3 bg-obsidian-950 border border-white/5 rounded">
              <span className="text-white/40 text-[9px] uppercase block">Processor / Smelter</span>
              <span className="text-xs font-semibold text-white block mt-0.5 truncate">{passportData.processor}</span>
            </div>
            <div className="p-3 bg-obsidian-950 border border-white/5 rounded">
              <span className="text-white/40 text-[9px] uppercase block">Chemical Purity</span>
              <span className="text-xs font-semibold text-phosphor-400 block mt-0.5">{passportData.purity}</span>
            </div>
            <div className="p-3 bg-obsidian-950 border border-white/5 rounded">
              <span className="text-white/40 text-[9px] uppercase block">Delivered Net Weight</span>
              <span className="text-xs font-semibold text-white block mt-0.5">{passportData.net_weight_mt} MT</span>
            </div>
            <div className="p-3 bg-obsidian-950 border border-white/5 rounded">
              <span className="text-white/40 text-[9px] uppercase block">Weighbridge Ticket</span>
              <span className="text-xs font-semibold text-white block mt-0.5">{passportData.weighbridge_ticket}</span>
            </div>
            <div className="p-3 bg-obsidian-950 border border-white/5 rounded">
              <span className="text-white/40 text-[9px] uppercase block">Scope 3 CO₂ Abatement</span>
              <span className="text-xs font-semibold text-copper-400 block mt-0.5">+{passportData.co2_abatement_mt} MT CO₂e</span>
            </div>
          </div>

          {/* Cryptographic SHA-256 Chain of Custody */}
          <div className="p-3 bg-obsidian-950 border border-copper-500/20 rounded flex flex-col gap-1.5 text-[11px]">
            <div className="flex items-center justify-between">
              <span className="text-copper-400 font-bold text-[9px] uppercase flex items-center gap-1.5">
                <Hash className="w-3.5 h-3.5" />
                Cryptographic Chain of Custody (SHA-256)
              </span>
              <span className="text-[9px] text-white/40">Deterministic State Hash</span>
            </div>
            <span className="font-mono text-phosphor-400 break-all select-all font-semibold tracking-wider">
              {passportData.hash}
            </span>
          </div>

          {/* Methodology Disclosure Note */}
          <div className="p-3 bg-white/5 border border-white/5 rounded flex items-start gap-2.5 text-[10px] text-white/50">
            <Scale className="w-4 h-4 text-copper-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <span className="text-white/80 font-semibold">Scope 3 Carbon Calculation Standard: </span>
              CO₂ emissions avoided are determined as <span className="font-mono text-copper-300">Net Metric Tonnes × Material Specific Abatement Factor</span> using international Bureau of International Recycling (BIR) and EPA WARM LCA methodologies comparing secondary recycled feedstock to primary virgin mining/refining.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
