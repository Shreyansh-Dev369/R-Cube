"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Listing } from "@/lib/api";
import { getCategoryFallbackImage } from "@/lib/materialImages";
import { ShieldCheck, MapPin, Sparkles, Eye, AlertTriangle } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface MaterialCardProps {
  listing: Listing;
  onOpenRFQ?: (listing: Listing) => void;
  variant?: "light" | "dark";
}

export const MaterialCard: React.FC<MaterialCardProps> = ({ 
  listing, 
  onOpenRFQ,
  variant = "light" 
}) => {
  const [imgSrc, setImgSrc] = useState<string>(
    listing.images?.find((img) => img.is_primary)?.image_url || 
    (listing.images?.[0]?.image_url || getCategoryFallbackImage(listing.category_id))
  );

  const isBatteryOrRegulated = listing.category_id?.includes("batt") || 
                               listing.safety_transport_classification !== undefined ||
                               (listing.grade && listing.grade.includes("UN 3480"));

  const imageCount = listing.images?.length || 5;
  const isDark = variant === "dark";

  return (
    <div 
      className={`group flex flex-col rounded-[18px] overflow-hidden transition-all duration-300 ${
        isDark 
          ? "bg-[#19211D] border border-[#2B3631] hover:border-[#D47C5C]/60 shadow-[0_4px_20px_rgba(0,0,0,0.25)] hover:-translate-y-1" 
          : "bg-[#FBFAF6] border border-[#E2DDD1] hover:border-[#D47C5C]/60 shadow-[0_2px_10px_rgba(24,27,25,0.03)] hover:shadow-[0_12px_28px_rgba(24,27,25,0.06)] hover:-translate-y-1"
      }`}
    >
      
      {/* 1. Large Material Photograph with 16:10 Proportion & Zoom on Hover */}
      <div className="relative w-full aspect-[16/10] bg-[#E9E5DA] overflow-hidden select-none">
        <img
          src={imgSrc}
          alt={listing.title}
          onError={() => setImgSrc(getCategoryFallbackImage(listing.category_id))}
          className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />

        {/* Top Badges Bar */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between font-mono text-[10px]">
          <div className="flex items-center gap-1.5">
            <span className="bg-[#19211D]/90 backdrop-blur-md px-2.5 py-0.5 rounded-full text-white border border-white/10 font-bold tracking-wider">
              {listing.listing_code}
            </span>
            {listing.is_demo_seed && (
              <span className="bg-[#183D30]/90 backdrop-blur-md text-[#E2ECE6] border border-[#183D30] px-2 py-0.5 rounded-full font-bold text-[9px] tracking-wide">
                CERTIFIED
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {isBatteryOrRegulated ? (
              <span className="flex items-center gap-1 bg-amber-500/90 backdrop-blur-md text-black font-bold px-2 py-0.5 rounded-full text-[9px]">
                <AlertTriangle className="w-2.5 h-2.5" />
                UN 3480
              </span>
            ) : listing.ai_verified ? (
              <span className="flex items-center gap-1 bg-[#183D30]/90 backdrop-blur-md text-white px-2 py-0.5 rounded-full font-medium text-[9px]">
                <Sparkles className="w-2.5 h-2.5 text-[#2DD4BF]" />
                AI GRADED
              </span>
            ) : null}

            <span className="bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-full text-white/80 border border-white/10 text-[9px] flex items-center gap-1">
              <Eye className="w-2.5 h-2.5" />
              <span>{imageCount} Views</span>
            </span>
          </div>
        </div>

        {/* Bottom Form & Packaging Tags */}
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-white">
          <span className="bg-black/70 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-white/15 font-medium">
            {listing.material_form}
          </span>
          <span className="text-white/85 text-[10px] truncate max-w-[150px] font-sans drop-shadow-sm">
            {listing.packaging_type}
          </span>
        </div>
      </div>

      {/* Structured Card Content */}
      <div className="p-5 flex flex-col flex-grow justify-between gap-4 font-sans">
        <div>
          {/* 2. Category / Grade & 5. Verification Status */}
          <div className="flex items-center justify-between text-xs font-mono mb-1.5 gap-2">
            <span className="truncate max-w-[210px] text-[#D47C5C] font-semibold tracking-wide uppercase text-[11px]">
              {listing.grade}
            </span>
            {listing.has_laboratory_assay && (
              <span className={`flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full shrink-0 ${
                isDark ? "bg-[#183D30]/40 text-[#2DD4BF] border border-[#183D30]" : "bg-[#183D30]/10 text-[#183D30] font-semibold"
              }`}>
                <ShieldCheck className="w-3 h-3 text-[#183D30]" />
                Assayed
              </span>
            )}
          </div>

          {/* 3. Material Name */}
          <Link href={`/materials/${listing.id}`}>
            <h3 className={`font-sans font-bold text-base line-clamp-2 transition-colors leading-snug group-hover:text-[#D47C5C] ${
              isDark ? "text-white" : "text-[#181B19]"
            }`}>
              {listing.title}
            </h3>
          </Link>

          {/* 10. Business & Location Line */}
          <div className="flex items-center justify-between mt-2 text-xs">
            {listing.business_name && (
              <span className={`text-[11px] truncate max-w-[160px] font-sans ${isDark ? "text-white/50" : "text-[#6E706A]"}`}>
                {listing.business_name}
              </span>
            )}
            <div className={`flex items-center gap-1 text-[11px] font-mono ml-auto ${isDark ? "text-white/60" : "text-[#6E706A]"}`}>
              <MapPin className="w-3 h-3 text-[#D47C5C] shrink-0" />
              <span className="truncate">{listing.origin_city}, {listing.origin_country}</span>
            </div>
          </div>
        </div>

        {/* 6. Quantity, 7. MOQ, 8. Purity Specification Metric Bar */}
        <div className={`grid grid-cols-3 gap-2 py-2.5 px-3 rounded-[12px] font-mono text-[11px] border ${
          isDark 
            ? "bg-[#131715] border-[#2B3631]" 
            : "bg-[#F3F0E8] border-[#E2DDD1]/80"
        }`}>
          <div>
            <span className={`block text-[9px] uppercase tracking-wider ${isDark ? "text-white/40" : "text-[#6E706A]"}`}>
              Purity
            </span>
            <span className={`font-bold tabular-nums text-xs ${isDark ? "text-white" : "text-[#181B19]"}`}>
              {listing.purity_percentage}%
            </span>
          </div>
          <div>
            <span className={`block text-[9px] uppercase tracking-wider ${isDark ? "text-white/40" : "text-[#6E706A]"}`}>
              Available
            </span>
            <span className={`font-bold tabular-nums text-xs ${isDark ? "text-white" : "text-[#181B19]"}`}>
              {listing.quantity_available} {listing.quantity_unit}
            </span>
          </div>
          <div>
            <span className={`block text-[9px] uppercase tracking-wider ${isDark ? "text-white/40" : "text-[#6E706A]"}`}>
              MOQ
            </span>
            <span className={`font-bold tabular-nums text-xs ${isDark ? "text-white" : "text-[#181B19]"}`}>
              {listing.min_order_quantity} {listing.quantity_unit}
            </span>
          </div>
        </div>

        {/* 9. Indicative Price (Clearly Distinguished from Confirmed Offer) */}
        <div className="flex items-baseline justify-between pt-1">
          <div>
            <span className={`block text-[9px] font-mono uppercase tracking-wider ${isDark ? "text-white/40" : "text-[#6E706A]"}`}>
              Indicative Spot Benchmark
            </span>
            <div className="flex items-baseline gap-1">
              <span className={`text-xl font-bold font-mono tracking-tight tabular-nums ${isDark ? "text-white" : "text-[#181B19]"}`}>
                {formatCurrency(listing.unit_price, listing.currency)}
              </span>
              <span className={`text-xs font-mono ${isDark ? "text-white/50" : "text-[#6E706A]"}`}>
                /{listing.quantity_unit}
              </span>
            </div>
          </div>

          {listing.ready_for_dispatch_days && (
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
              isDark ? "bg-white/5 text-white/60" : "bg-[#E9E5DA] text-[#6E706A] border border-[#E2DDD1]"
            }`}>
              Dispatch {listing.ready_for_dispatch_days}d
            </span>
          )}
        </div>

        {/* 11. Specification Action & 12. Request Quotation Action */}
        <div className={`pt-3 border-t flex items-center justify-between gap-2.5 font-mono text-xs ${
          isDark ? "border-[#2B3631]" : "border-[#E2DDD1]"
        }`}>
          <Link
            href={`/materials/${listing.id}`}
            className={`flex-grow py-2 px-3 rounded-full text-center transition-all text-[11px] font-semibold border ${
              isDark
                ? "bg-white/5 hover:bg-white/10 text-white/90 border-white/10"
                : "bg-white hover:bg-[#F3F0E8] text-[#181B19] border-[#E2DDD1] shadow-sm hover:shadow"
            }`}
          >
            Specification
          </Link>

          {onOpenRFQ && (
            <button
              onClick={() => onOpenRFQ(listing)}
              className="px-4 py-2 bg-[#183D30] hover:bg-[#235242] text-white rounded-full font-bold text-[11px] transition-all shadow-sm hover:shadow active:scale-95 shrink-0 cursor-pointer border border-[#183D30]"
            >
              Request RFQ →
            </button>
          )}
        </div>

      </div>

    </div>
  );
};
