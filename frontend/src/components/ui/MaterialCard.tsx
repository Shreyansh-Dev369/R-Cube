"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Listing } from "@/lib/api";
import { getCategoryFallbackImage } from "@/lib/materialImages";
import { ShieldCheck, MapPin, Sparkles, Scale, ArrowRight, Eye, AlertTriangle, Layers } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface MaterialCardProps {
  listing: Listing;
  onOpenRFQ?: (listing: Listing) => void;
}

export const MaterialCard: React.FC<MaterialCardProps> = ({ listing, onOpenRFQ }) => {
  const [imgSrc, setImgSrc] = useState<string>(
    listing.images?.find((img) => img.is_primary)?.image_url || 
    (listing.images?.[0]?.image_url || getCategoryFallbackImage(listing.category_id))
  );

  const isBatteryOrRegulated = listing.category_id?.includes("batt") || 
                               listing.safety_transport_classification !== undefined ||
                               listing.grade.includes("UN 3480");

  const imageCount = listing.images?.length || 5;

  return (
    <div className="group flex flex-col bg-[#141820] border border-white/10 rounded-md overflow-hidden hover:border-white/30 transition-all shadow-md">
      
      {/* Image container */}
      <div className="relative w-full h-48 bg-[#090A0D] overflow-hidden select-none">
        <img
          src={imgSrc}
          alt={listing.title}
          onError={() => setImgSrc(getCategoryFallbackImage(listing.category_id))}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141820] via-transparent to-transparent opacity-85" />

        {/* Top Badges Bar */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between font-mono text-[10px]">
          <div className="flex items-center gap-1.5">
            <span className="bg-[#090A0D]/90 backdrop-blur-md px-2 py-0.5 rounded text-white border border-white/10 font-bold">
              {listing.listing_code}
            </span>
            {listing.is_demo_seed && (
              <span className="bg-amber-500/20 backdrop-blur-md text-amber-300 border border-amber-500/30 px-1.5 py-0.5 rounded font-bold text-[9px]">
                CERTIFIED LOT
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {isBatteryOrRegulated ? (
              <span className="flex items-center gap-1 bg-amber-500/20 backdrop-blur-md text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded font-semibold text-[9px]">
                <AlertTriangle className="w-2.5 h-2.5 text-amber-400" />
                UN 3480 REGULATED
              </span>
            ) : listing.ai_verified ? (
              <span className="flex items-center gap-1 bg-phosphor-500/20 backdrop-blur-md text-phosphor-400 border border-phosphor-500/30 px-2 py-0.5 rounded font-semibold text-[9px]">
                <Sparkles className="w-2.5 h-2.5" />
                AI INSPECTED
              </span>
            ) : null}

            <span className="bg-black/60 backdrop-blur-md px-1.5 py-0.5 rounded text-white/70 border border-white/10 text-[9px] flex items-center gap-1">
              <Eye className="w-2.5 h-2.5" />
              <span>{imageCount} Views</span>
            </span>
          </div>
        </div>

        {/* Bottom Form & Packaging Tags */}
        <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between font-mono text-[10px] text-white/80">
          <span className="bg-white/10 backdrop-blur-md px-2 py-0.5 rounded border border-white/10">
            {listing.material_form}
          </span>
          <span className="text-white/50 text-[9px] truncate max-w-[140px]">
            {listing.packaging_type}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow justify-between gap-3 font-sans">
        <div>
          <div className="flex items-center justify-between text-xs font-mono text-copper-400 mb-1">
            <span className="truncate max-w-[200px]">{listing.grade}</span>
            {listing.has_laboratory_assay && (
              <span className="flex items-center gap-1 text-[10px] text-white/60 shrink-0 font-mono">
                <ShieldCheck className="w-3 h-3 text-copper-400" />
                Assayed
              </span>
            )}
          </div>
          <Link href={`/materials/${listing.id}`}>
            <h3 className="font-sans font-bold text-sm text-white line-clamp-2 group-hover:text-copper-400 transition-colors leading-snug">
              {listing.title}
            </h3>
          </Link>
        </div>

        {/* Technical Specs Metric Bar */}
        <div className="grid grid-cols-3 gap-2 py-2 px-2.5 bg-[#090A0D] border border-white/5 rounded font-mono text-[11px]">
          <div>
            <span className="text-white/40 block text-[9px] uppercase">Purity</span>
            <span className="font-semibold text-white">{listing.purity_percentage}%</span>
          </div>
          <div>
            <span className="text-white/40 block text-[9px] uppercase">Available</span>
            <span className="font-semibold text-white">{listing.quantity_available} {listing.quantity_unit}</span>
          </div>
          <div>
            <span className="text-white/40 block text-[9px] uppercase">MOQ</span>
            <span className="font-semibold text-white">{listing.min_order_quantity} {listing.quantity_unit}</span>
          </div>
        </div>

        {/* Origin Facility Location & Indicative Price */}
        <div className="flex items-baseline justify-between pt-1 font-mono">
          <div className="flex items-center gap-1 text-[11px] text-white/50 truncate max-w-[140px]">
            <MapPin className="w-3 h-3 text-copper-400 shrink-0" />
            <span className="truncate">{listing.origin_city}, {listing.origin_country}</span>
          </div>
          <div className="text-right">
            <span className="text-xs text-white/40 block text-[9px] uppercase">Indicative Spot</span>
            <span className="text-base font-bold text-white leading-none">
              {formatCurrency(listing.unit_price, listing.currency)}
            </span>
            <span className="text-[10px] text-white/40">/{listing.quantity_unit}</span>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2 font-mono text-xs">
          <Link
            href={`/materials/${listing.id}`}
            className="flex-grow py-2 bg-white/5 hover:bg-white/10 border border-white/15 text-white/80 hover:text-white rounded text-center transition-colors text-[11px] font-semibold"
          >
            Full Assay & Views
          </Link>

          {onOpenRFQ && (
            <button
              onClick={() => onOpenRFQ(listing)}
              className="px-3.5 py-2 bg-copper-500 hover:bg-copper-400 text-white rounded font-bold text-[11px] transition-colors shrink-0 cursor-pointer"
            >
              RFQ
            </button>
          )}
        </div>

      </div>

    </div>
  );
};
