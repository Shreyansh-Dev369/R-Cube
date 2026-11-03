"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { RCubeLogo } from "@/components/branding/RCubeLogo";
import { Lock, Mail, ArrowRight, ShieldCheck, AlertCircle } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("enterprise@rcube.market");
  const [password, setPassword] = useState("RcubeMaster2026!");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.detail || "Invalid login credentials");
      }

      const tokenData = await res.json();
      localStorage.setItem("rcube_token", tokenData.access_token);
      localStorage.setItem("rcube_business_name", tokenData.business_name);
      localStorage.setItem("rcube_role_mode", tokenData.role_mode);

      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Failed to sign in. Check backend server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-[85vh] flex items-center justify-center p-4 font-mono text-xs">
      <div className="w-full max-w-md bg-obsidian-900 border border-white/15 rounded-lg p-8 shadow-2xl flex flex-col gap-6">
        <div className="flex flex-col items-center text-center">
          <RCubeLogo size="md" className="mb-4" />
          <h1 className="text-xl font-bold font-sans text-white">
            Enterprise Portal Sign In
          </h1>
          <p className="text-white/50 text-[11px] mt-1">
            Access your unified buyer &amp; seller marketplace workspace
          </p>
        </div>

        {error && (
          <div className="p-3 bg-rose-500/15 border border-rose-500/30 rounded text-rose-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label className="block text-white/60 text-[10px] uppercase mb-1">Corporate Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3 top-3 text-white/40" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-obsidian-950 border border-white/15 rounded py-2 pl-9 pr-3 text-white focus:border-copper-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-white/60 text-[10px] uppercase mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-3 text-white/40" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-obsidian-950 border border-white/15 rounded py-2 pl-9 pr-3 text-white focus:border-copper-500 outline-none"
              />
            </div>
          </div>

          <div className="p-2.5 bg-obsidian-950 border border-white/5 rounded text-[10px] text-white/60">
            <span className="text-copper-400 font-bold block mb-0.5">Pre-Seeded Demo Enterprise:</span>
            <span>email: enterprise@rcube.market · pass: RcubeMaster2026!</span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-copper-500 hover:bg-copper-400 text-white font-semibold rounded text-xs transition-colors shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <span>{loading ? "Authenticating..." : "Sign In to Workspace"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-4 border-t border-white/10 text-center text-white/50">
          <span>New commercial enterprise? </span>
          <Link href="/register" className="text-copper-400 hover:underline font-semibold">
            Register business account →
          </Link>
        </div>
      </div>
    </div>
  );
}
