"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, ArrowDownRight, Activity } from "lucide-react";
import { fetchAnalyticsSummary } from "@/lib/api";

export const LiveTicker: React.FC = () => {
  const [ticker, setTicker] = useState<any[]>([
    { material: "ISRI Millberry Copper", price: "$8,950/MT", change: "+2.4%", location: "Navi Mumbai, IN" },
    { material: "HMS 1/2 Steel Scrap", price: "$420/MT", change: "+0.8%", location: "Rotterdam, NL" },
    { material: "Clear rPET Hot Flakes", price: "$1,150/MT", change: "-1.1%", location: "Gujarat, IN" },
    { material: "Aluminium 6063 Clean", price: "$2,250/MT", change: "+1.7%", location: "Jebel Ali, UAE" },
    { material: "NMC Black Mass 22%", price: "$12,500/MT", change: "+4.1%", location: "Singapore, SG" },
    { material: "OCC 11 Cardboard Bales", price: "$195/MT", change: "0.0%", location: "Chennai, IN" },
    { material: "DDR4 Gold Finger Scrap", price: "$32,000/MT", change: "+3.2%", location: "Penang, MY" }
  ]);

  useEffect(() => {
    fetchAnalyticsSummary().then((data) => {
      if (data && data.ticker && data.ticker.length > 0) {
        setTicker(data.ticker);
      }
    });
  }, []);

  return (
    <div className="w-full bg-obsidian-950/90 hairline-b hairline-t py-2 overflow-hidden flex items-center select-none text-xs font-mono">
      <div className="flex items-center gap-2 px-4 shrink-0 text-copper-400 font-semibold border-r border-white/10 pr-4">
        <Activity className="w-3.5 h-3.5 animate-pulse text-copper-400" />
        <span>R³ SPOT BENCHMARKS</span>
        <span className="hidden sm:inline-block text-[9px] font-normal text-white/40 bg-white/5 px-1.5 py-0.5 rounded border border-white/5">
          Ref: LME Cash Official (15m Delay) / Fastmarkets Spot
        </span>
      </div>
      
      {/* Marquee ticker stream */}
      <div className="flex items-center gap-8 whitespace-nowrap overflow-x-auto no-scrollbar pl-4">
        {ticker.concat(ticker).map((item, idx) => {
          const isPos = item.change.startsWith("+");
          const isNeg = item.change.startsWith("-");
          return (
            <div key={idx} className="inline-flex items-center gap-2 text-white/80 shrink-0">
              <span className="text-white/40">[{item.location}]</span>
              <span className="font-medium text-white">{item.material}</span>
              <span className="font-bold text-white/90">{item.price}</span>
              <span className={`inline-flex items-center text-[10px] font-semibold ${
                isPos ? "text-phosphor-400" : isNeg ? "text-rose-400" : "text-white/40"
              }`}>
                {isPos && <ArrowUpRight className="w-2.5 h-2.5" />}
                {isNeg && <ArrowDownRight className="w-2.5 h-2.5" />}
                {item.change}
              </span>
              <span className="text-white/10 ml-4">/</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
