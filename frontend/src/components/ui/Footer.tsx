import React from "react";
import Link from "next/link";
import { RCubeLogo } from "@/components/branding/RCubeLogo";
import { ShieldCheck, Globe, Lock, Cpu } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-obsidian-950 hairline-t pt-16 pb-12 font-mono text-xs text-white/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 hairline-b">
          {/* Brand Column */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <RCubeLogo size="md" />
            <p className="text-white/50 text-xs leading-relaxed max-w-sm mt-2">
              R³ (R Cube) is the global B2B digital infrastructure connecting industrial material suppliers with verified commercial buyers. Built for circularity, lab-grade traceability, and escrow-secured execution.
            </p>
            <div className="mt-2 text-white font-bold tracking-widest text-[11px] uppercase text-copper-400">
              VALUE IS NEVER WASTE.
            </div>
            <div className="flex items-center gap-4 mt-2 text-white/40 text-[11px]">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-copper-400" />
                ISO 9001 / 14001 Compliant
              </span>
              <span className="flex items-center gap-1">
                <Lock className="w-3.5 h-3.5 text-copper-400" />
                Escrow Custody Vault
              </span>
            </div>
          </div>

          {/* Marketplace Columns */}
          <div>
            <h4 className="text-white font-semibold tracking-wider uppercase mb-3 text-[11px]">
              Marketplace
            </h4>
            <ul className="flex flex-col gap-2">
              <li><Link href="/marketplace?category=ferrous-metals" className="hover:text-copper-400">Ferrous Metals</Link></li>
              <li><Link href="/marketplace?category=non-ferrous-metals" className="hover:text-copper-400">Non-Ferrous Metals</Link></li>
              <li><Link href="/marketplace?category=plastics-and-polymers" className="hover:text-copper-400">Plastics & Polymers</Link></li>
              <li><Link href="/marketplace?category=electronic-waste" className="hover:text-copper-400">Electronic Scrap</Link></li>
              <li><Link href="/marketplace?category=batteries-and-energy-storage" className="hover:text-copper-400">Battery Modules</Link></li>
              <li><Link href="/categories" className="text-copper-400 hover:underline">View All 14 Categories →</Link></li>
            </ul>
          </div>

          {/* Industrial Workflows */}
          <div>
            <h4 className="text-white font-semibold tracking-wider uppercase mb-3 text-[11px]">
              Operations
            </h4>
            <ul className="flex flex-col gap-2">
              <li><Link href="/suppliers" className="hover:text-copper-400">Supplier Liquidation</Link></li>
              <li><Link href="/buyers" className="hover:text-copper-400">Feedstock Procurement</Link></li>
              <li><Link href="/ai-intelligence" className="hover:text-copper-400">AI Vision Lab</Link></li>
              <li><Link href="/quality" className="hover:text-copper-400">Lab Assays & Specs</Link></li>
              <li><Link href="/logistics" className="hover:text-copper-400">Multimodal Freight</Link></li>
              <li><Link href="/traceability" className="hover:text-copper-400">Digital Material Passport</Link></li>
            </ul>
          </div>

          {/* Governance & Trust */}
          <div>
            <h4 className="text-white font-semibold tracking-wider uppercase mb-3 text-[11px]">
              Platform & Legal
            </h4>
            <ul className="flex flex-col gap-2">
              <li><Link href="/about" className="hover:text-copper-400">About R³</Link></li>
              <li><Link href="/contact" className="hover:text-copper-400">Enterprise Enquiries</Link></li>
              <li><Link href="/register" className="hover:text-copper-400">Business Verification</Link></li>
              <li><span className="text-white/40">Privacy Policy (ISO 27001)</span></li>
              <li><span className="text-white/40">Terms of Material Trade</span></li>
              <li><span className="text-white/40">Arbitration & Escrow Rules</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/40 text-[11px]">
          <div>
            © 2026 R³ Technologies Inc. All rights reserved. Reduce · Reuse · Recycle.
          </div>
          <div className="flex items-center gap-6">
            <span>Server: IN-MUM-01</span>
            <span>API: v1.0.0</span>
            <span className="text-phosphor-400">● Systems Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
