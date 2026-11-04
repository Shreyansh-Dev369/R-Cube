"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Listing } from "@/lib/api";
import { getCategoryFallbackImage } from "@/lib/materialImages";
import { ShieldCheck, MapPin, Sparkles, Scale, ArrowRight, Eye, AlertTriangle, Building2, CheckCircle2 } from "lucide-react";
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
      className={`group flex flex-col rounded-[20px] overflow-hidden transition-all duration-300 ${
        isDark 
          ? "bg-[#171A1B] border border-[#303331] hover:border-[#C8785C]/60 shadow-[0_4px_20px_rgba(0,0,0,0.25)]" 
          : "bg-[#F8F5EE] border border-[#D5CEC1] hover:border-[#C8785C]/50 shadow-[0_4px_16px_rgba(25,28,26,0.05),0_1px_3px_rgba(25,28,26,0.03)] hover:shadow-[0_12px_28px_rgba(25,28,26,0.08),0_2px_6px_rgba(25,28,26,0.04)]"
      }`}
    >
      
      {/* Visual Lot Image Container with 16:10 Proportion */}
      <div className="relative w-full aspect-[16/10] bg-[#EAE5D9] overflow-hidden select-none">
        <img
          src={imgSrc}
          alt={listing.title}
          onError={() => setImgSrc(getCategoryFallbackImage(listing.category_id))}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />

        {/* Top Badges Bar */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between font-mono text-[10px]">
          <div className="flex items-center gap-1.5">
            <span className="bg-[#101213]/90 backdrop-blur-md px-2.5 py-0.5 rounded-full text-white border border-white/10 font-bold tracking-wider">
              {listing.listing_code}
            </span>
            {listing.is_demo_seed && (
              <span className="bg-[#244637]/90 backdrop-blur-md text-[#F0F5F2] border border-[#244637] px-2 py-0.5 rounded-full font-bold text-[9px] tracking-wide">
                CERTIFIED LOT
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
              <span className="flex items-center gap-1 bg-[#244637]/90 backdrop-blur-md text-white px-2 py-0.5 rounded-full font-medium text-[9px]">
                <Sparkles className="w-2.5 h-2.5 text-[#24F0C8]" />
                AI INSPECTED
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
          {/* Grade & Laboratory Assay Status */}
          <div className="flex items-center justify-between text-xs font-mono mb-1.5 gap-2">
            <span className="truncate max-w-[210px] text-[#C8785C] font-semibold tracking-wide">
              {listing.grade}
            </span>
            {listing.has_laboratory_assay && (
              <span className={`flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full shrink-0 ${
                isDark ? "bg-[#244637]/30 text-[#24F0C8] border border-[#244637]" : "bg-[#244637]/10 text-[#244637] font-semibold"
              }`}>
                <ShieldCheck className="w-3 h-3 text-[#244637]" />
                Assayed
              </span>
            )}
          </div>

          {/* Product Title */}
          <Link href={`/materials/${listing.id}`}>
            <h3 className={`font-sans font-bold text-base line-clamp-2 transition-colors leading-snug group-hover:text-[#C8785C] ${
              isDark ? "text-white" : "text-[#191C1A]"
            }`}>
              {listing.title}
            </h3>
          </Link>

          {/* Business & Location Line */}
          <div className="flex items-center justify-between mt-2 text-xs">
            {listing.business_name && (
              <span className={`text-[11px] truncate max-w-[160px] font-sans ${isDark ? "text-white/50" : "text-[#64665F]"}`}>
                {listing.business_name}
              </span>
            )}
            <div className={`flex items-center gap-1 text-[11px] font-mono ml-auto ${isDark ? "text-white/60" : "text-[#64665F]"}`}>
              <MapPin className="w-3 h-3 text-[#C8785C] shrink-0" />
              <span className="truncate">{listing.origin_city}, {listing.origin_country}</span>
            </div>
          </div>
        </div>

        {/* Technical Specs Metric Bar */}
        <div className={`grid grid-cols-3 gap-2 py-2.5 px-3 rounded-[14px] font-mono text-[11px] border ${
          isDark 
            ? "bg-[#101213] border-[#303331]" 
            : "bg-[#F3EFE6] border-[#D5CEC1]/70"
        }`}>
          <div>
            <span className={`block text-[9px] uppercase tracking-wider ${isDark ? "text-white/40" : "text-[#64665F]"}`}>
              Purity
            </span>
            <span className={`font-bold tabular-nums text-xs ${isDark ? "text-white" : "text-[#191C1A]"}`}>
              {listing.purity_percentage}%
            </span>
          </div>
          <div>
            <span className={`block text-[9px] uppercase tracking-wider ${isDark ? "text-white/40" : "text-[#64665F]"}`}>
              Available
            </span>
            <span className={`font-bold tabular-nums text-xs ${isDark ? "text-white" : "text-[#191C1A]"}`}>
              {listing.quantity_available} {listing.quantity_unit}
            </span>
          </div>
          <div>
            <span className={`block text-[9px] uppercase tracking-wider ${isDark ? "text-white/40" : "text-[#64665F]"}`}>
              MOQ
            </span>
            <span className={`font-bold tabular-nums text-xs ${isDark ? "text-white" : "text-[#191C1A]"}`}>
              {listing.min_order_quantity} {listing.quantity_unit}
            </span>
          </div>
        </div>

        {/* Indicative Price Section */}
        <div className="flex items-baseline justify-between pt-1">
          <div>
            <span className={`block text-[9px] font-mono uppercase tracking-wider ${isDark ? "text-white/40" : "text-[#64665F]"}`}>
              Indicative Spot
            </span>
            <div className="flex items-baseline gap-1">
              <span className={`text-xl font-bold font-mono tracking-tight tabular-nums ${isDark ? "text-white" : "text-[#191C1A]"}`}>
                {formatCurrency(listing.unit_price, listing.currency)}
              </span>
              <span className={`text-xs font-mono ${isDark ? "text-white/50" : "text-[#64665F]"}`}>
                /{listing.quantity_unit}
              </span>
            </div>
          </div>

          {listing.ready_for_dispatch_days && (
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
              isDark ? "bg-white/5 text-white/60" : "bg-white text-[#64665F] border border-[#D5CEC1]/70"
            }`}>
              Dispatch {listing.ready_for_dispatch_days}d
            </span>
          )}
        </div>

        {/* Bottom Actions */}
        <div className={`pt-3 border-t flex items-center justify-between gap-2.5 font-mono text-xs ${
          isDark ? "border-[#303331]" : "border-[#D5CEC1]"
        }`}>
          <Link
            href={`/materials/${listing.id}`}
            className={`flex-grow py-2 px-3 rounded-full text-center transition-all text-[11px] font-semibold border ${
              isDark
                ? "bg-white/5 hover:bg-white/10 text-white/90 border-white/10"
                : "bg-white hover:bg-[#F3EFE6] text-[#191C1A] border-[#D5CEC1] shadow-sm hover:shadow"
            }`}
          >
            Specification
          </Link>

          {onOpenRFQ && (
            <button
              onClick={() => onOpenRFQ(listing)}
              className="px-4 py-2 bg-[#C8785C] hover:bg-[#D6886D] text-white rounded-full font-bold text-[11px] transition-all shadow-sm hover:shadow active:scale-95 shrink-0 cursor-pointer"
            >
              Quote RFQ →
            </button>
          )}
        </div>

      </div>

    </div>
  );
};
