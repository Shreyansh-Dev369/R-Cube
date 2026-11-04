"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { RCubeLogo } from "@/components/branding/RCubeLogo";
import { ShieldCheck, Building2, User, Mail, Lock, FileText, ArrowRight, AlertCircle } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [legalName, setLegalName] = useState("");
  const [businessType, setBusinessType] = useState("Manufacturer & Recycler");
  const [country, setCountry] = useState("India");
  const [city, setCity] = useState("Navi Mumbai");
  const [taxId, setTaxId] = useState("");
  const [operatingRole, setOperatingRole] = useState("both"); // Default: both (buyer and seller)
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          full_name: fullName,
          password,
          business_legal_name: legalName,
          business_type: businessType,
          country,
          tax_id: taxId || null,
          operating_role: operatingRole
        })
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.detail || "Registration failed");
      }

      const tokenData = await res.json();
      localStorage.setItem("rcube_token", tokenData.access_token);
      localStorage.setItem("rcube_business_name", tokenData.business_name);
      localStorage.setItem("rcube_role_mode", tokenData.role_mode);

      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Failed to register enterprise account.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-[90vh] py-12 px-4 flex items-center justify-center font-mono text-xs">
      <div className="w-full max-w-xl bg-obsidian-900 border border-white/15 rounded-lg p-8 shadow-2xl flex flex-col gap-6">
        <div className="flex flex-col items-center text-center">
          <RCubeLogo size="md" className="mb-3" />
          <h1 className="text-2xl font-bold font-sans text-white">
            Register Unified Business Account
          </h1>
          <p className="text-white/50 text-[11px] mt-1 max-w-sm">
            One account for both buying secondary raw materials and liquidating industrial surplus.
          </p>
        </div>

        {error && (
          <div className="p-3 bg-rose-500/15 border border-rose-500/30 rounded text-rose-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <div className="border-b border-white/10 pb-4">
            <span className="text-copper-400 font-bold uppercase text-[10px] block mb-2">
              01 / Business Entity Details
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-white/60 text-[10px] uppercase mb-1">Legal Entity Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Apex Industrial Metals Ltd"
                  value={legalName}
                  onChange={(e) => setLegalName(e.target.value)}
                  className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white focus:border-copper-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-white/60 text-[10px] uppercase mb-1">Business Classification</label>
                <select
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white focus:border-copper-500 outline-none"
                >
                  <option value="Manufacturer & Recycler">Manufacturer &amp; Recycler (Dual)</option>
                  <option value="Smelter / Foundry">Smelter / Foundry</option>
                  <option value="Plastics Compounder">Plastics Compounder</option>
                  <option value="ITAD / E-Waste Facility">ITAD / E-Waste Facility</option>
                  <option value="Material Processor">Material Processor &amp; Aggregator</option>
                </select>
              </div>

              <div>
                <label className="block text-white/60 text-[10px] uppercase mb-1">Country</label>
                <input
                  type="text"
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white focus:border-copper-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-white/60 text-[10px] uppercase mb-1">Operating City</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white focus:border-copper-500 outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-white/60 text-[10px] uppercase mb-1">
                  Tax Registration (GSTIN / PAN / VAT / EIN)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 27AAACA9921B1ZX (Enables Verified Badge)"
                  value={taxId}
                  onChange={(e) => setTaxId(e.target.value)}
                  className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white focus:border-copper-500 outline-none"
                />
              </div>
            </div>
          </div>

          <div className="border-b border-white/10 pb-4">
            <span className="text-copper-400 font-bold uppercase text-[10px] block mb-2">
              02 / Marketplace Roles &amp; Intent
            </span>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setOperatingRole("both")}
                className={`p-2.5 rounded border text-left flex flex-col justify-between transition-colors ${
                  operatingRole === "both"
                    ? "bg-copper-500/20 border-copper-500 text-white"
                    : "bg-obsidian-950 border-white/10 text-white/60 hover:text-white"
                }`}
              >
                <span className="font-bold text-xs">Both (Buyer &amp; Seller)</span>
                <span className="text-[9px] text-white/40 mt-1">Recommended for circular industry</span>
              </button>
              <button
                type="button"
                onClick={() => setOperatingRole("buyer")}
                className={`p-2.5 rounded border text-left flex flex-col justify-between transition-colors ${
                  operatingRole === "buyer"
                    ? "bg-copper-500/20 border-copper-500 text-white"
                    : "bg-obsidian-950 border-white/10 text-white/60 hover:text-white"
                }`}
              >
                <span className="font-bold text-xs">Buyer Primarily</span>
                <span className="text-[9px] text-white/40 mt-1">Foundries, Converters</span>
              </button>
              <button
                type="button"
                onClick={() => setOperatingRole("seller")}
                className={`p-2.5 rounded border text-left flex flex-col justify-between transition-colors ${
                  operatingRole === "seller"
                    ? "bg-copper-500/20 border-copper-500 text-white"
                    : "bg-obsidian-950 border-white/10 text-white/60 hover:text-white"
                }`}
              >
                <span className="font-bold text-xs">Seller Primarily</span>
                <span className="text-[9px] text-white/40 mt-1">Manufacturing Plants</span>
              </button>
            </div>
          </div>

          <div>
            <span className="text-copper-400 font-bold uppercase text-[10px] block mb-2">
              03 / Authorized Representative Account
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-white/60 text-[10px] uppercase mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rajesh Singhania"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white focus:border-copper-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-white/60 text-[10px] uppercase mb-1">Corporate Email</label>
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white focus:border-copper-500 outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-white/60 text-[10px] uppercase mb-1">Security Password</label>
                <input
                  type="password"
                  required
                  placeholder="Minimum 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white focus:border-copper-500 outline-none"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-copper-500 hover:bg-copper-400 text-white font-semibold rounded text-xs transition-colors shadow-lg flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
          >
            <span>{loading ? "Registering & Provisioning..." : "Provision Enterprise Account"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-2 text-center text-white/50 border-t border-white/10">
          <span>Already registered? </span>
          <Link href="/login" className="text-copper-400 hover:underline font-semibold">
            Sign In here →
          </Link>
        </div>
      </div>
    </div>
  );
}
