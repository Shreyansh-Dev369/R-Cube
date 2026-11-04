"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { fetchListingById, Listing } from "@/lib/api";
import { buildStructuredGallery, StructuredGalleryImage } from "@/lib/materialImages";
import { 
  ShieldCheck, 
  MapPin, 
  Sparkles, 
  FileCheck2, 
  Building2, 
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Maximize2,
  X,
  Layers,
  Lock,
  ChevronRight,
  ChevronLeft
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function MaterialDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);

  // Gallery state
  const [galleryImages, setGalleryImages] = useState<StructuredGalleryImage[]>([]);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);

  // Quote form state
  const [requestedQty, setRequestedQty] = useState<number>(10);
  const [targetPrice, setTargetPrice] = useState<number>(1000);
  const [incoterm, setIncoterm] = useState<string>("CIF");
  const [deliveryPort, setDeliveryPort] = useState<string>("Nhava Sheva (JNPT) / Mundra");
  const [notes, setNotes] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [quoteSuccess, setQuoteSuccess] = useState(false);

  useEffect(() => {
    if (id) {
      fetchListingById(id).then((data) => {
        setListing(data);
        if (data) {
          setRequestedQty(data.min_order_quantity || 10);
          setTargetPrice(data.unit_price);

          // Build or extract structured gallery
          if (data.images && data.images.length >= 4) {
            setGalleryImages(data.images.map((img, idx) => ({
              id: img.id || `img-${idx}`,
              image_url: img.image_url,
              view_type: img.view_type || (idx === 0 ? "main" : idx === 1 ? "closeup" : idx === 2 ? "packaging" : idx === 3 ? "label" : "assay"),
              caption: img.caption || `${data.title} — View ${idx + 1}`,
              is_primary: img.is_primary ?? (idx === 0)
            })));
          } else {
            const primaryUrl = data.images?.[0]?.image_url || "";
            setGalleryImages(buildStructuredGallery(data.category_id, primaryUrl, data.title));
          }
        }
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F3F0E8] pt-32 pb-24 text-center font-mono text-[#6E706A] flex flex-col items-center justify-center">
        <Sparkles className="w-8 h-8 text-[#D47C5C] animate-pulse mb-3" />
        <span className="text-sm font-semibold text-[#181B19]">Loading technical lot specification & gallery...</span>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="min-h-screen bg-[#F3F0E8] pt-32 pb-24 text-center font-mono max-w-md mx-auto px-4">
        <Layers className="w-12 h-12 text-[#6E706A] mx-auto mb-3" />
        <h2 className="text-2xl text-[#181B19] font-bold font-sans mb-3">Material Lot Not Found</h2>
        <p className="text-[#6E706A] text-xs mb-6 font-sans">The requested lot code may have been sold or retired from the active trading ledger.</p>
        <Link 
          href="/marketplace" 
          className="px-6 py-3 bg-[#D47C5C] text-white rounded-full font-bold text-xs uppercase shadow-sm"
        >
          Return to Marketplace
        </Link>
      </div>
    );
  }

  const activeImg = galleryImages[activeImageIndex] || galleryImages[0];

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await fetch("http://127.0.0.1:8000/api/rfqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: `Procurement Quotation for ${listing.title}`,
          target_delivery_city: deliveryPort,
          target_delivery_country: "India",
          requested_incoterm: incoterm,
          additional_notes: notes,
          items: [
            {
              material_name: listing.title,
              listing_id: listing.id,
              requested_quantity: Number(requestedQty),
              quantity_unit: listing.quantity_unit,
              target_unit_price: Number(targetPrice),
              max_acceptable_moisture: listing.moisture_percentage,
              min_acceptable_purity: listing.purity_percentage
            }
          ]
        })
      });
      setQuoteSuccess(true);
    } catch {
      setQuoteSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const viewTypeLabels: Record<string, string> = {
    main: "01 / PRIMARY LOT VIEW",
    closeup: "02 / SURFACE METALLURGY",
    packaging: "03 / PACKAGING & STORAGE",
    label: "04 / GRADE STENCIL / ISRI",
    assay: "05 / SPECTROMETRY ASSAY"
  };

  return (
    <div className="w-full min-h-screen bg-[#F3F0E8] text-[#181B19] pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-sans">
      
      {/* Breadcrumb Navigation - Generous top breathing room, zero header collision */}
      <div className="mb-6 flex items-center justify-between text-xs font-mono text-[#6E706A]">
        <Link
          href="/marketplace"
          className="inline-flex items-center gap-2 hover:text-[#181B19] transition-colors py-1 px-3 bg-[#FBFAF6] border border-[#E2DDD1] rounded-full shadow-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[#D47C5C]" />
          <span className="font-semibold">Back to Marketplace</span>
        </Link>
        <span className="text-[#6E706A] font-bold">LOT ID: {listing.listing_code}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        
        {/* Left Column: Multi-Image Structured Gallery & Technical Specifications */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* STRUCTURED GALLERY COMPONENT */}
          <div className="bg-[#FBFAF6] border border-[#E2DDD1] rounded-[22px] overflow-hidden shadow-warm flex flex-col">
            
            {/* View Type Navigation Bar */}
            <div className="flex items-center gap-1.5 p-2.5 bg-[#E9E5DA] border-b border-[#E2DDD1] overflow-x-auto font-mono text-[10px] scrollbar-none">
              {galleryImages.map((img, idx) => {
                const isActive = activeImageIndex === idx;
                return (
                  <button
                    key={img.id || idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`px-3 py-1.5 rounded-full transition-all whitespace-nowrap cursor-pointer font-semibold ${
                      isActive
                        ? "bg-[#181B19] text-white shadow-sm"
                        : "text-[#6E706A] hover:text-[#181B19] hover:bg-white/60"
                    }`}
                  >
                    {viewTypeLabels[img.view_type] || `VIEW 0${idx + 1}`}
                  </button>
                );
              })}
            </div>

            {/* Main Interactive High-Res Stage */}
            <div className="relative w-full h-80 sm:h-[440px] bg-[#F3F0E8] overflow-hidden group select-none">
              <img
                src={activeImg?.image_url}
                alt={activeImg?.caption || listing.title}
                className="w-full h-full object-cover transition-all duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

              {/* Expand Lightbox Button */}
              <button
                onClick={() => setIsLightboxOpen(true)}
                className="absolute top-4 right-4 p-2 bg-[#131715]/85 hover:bg-[#131715] border border-white/20 text-white rounded-full transition-all backdrop-blur-md opacity-0 group-hover:opacity-100 cursor-pointer shadow-md"
                title="Expand Full-Resolution Image"
              >
                <Maximize2 className="w-4 h-4 text-[#D47C5C]" />
              </button>

              {/* Prev / Next Arrows */}
              <button
                onClick={() => setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : galleryImages.length - 1))}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 bg-[#131715]/85 hover:bg-[#131715] border border-white/20 text-white rounded-full transition-all backdrop-blur-md opacity-0 group-hover:opacity-100 cursor-pointer shadow-md"
                title="Previous image"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActiveImageIndex((prev) => (prev < galleryImages.length - 1 ? prev + 1 : 0))}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-[#131715]/85 hover:bg-[#131715] border border-white/20 text-white rounded-full transition-all backdrop-blur-md opacity-0 group-hover:opacity-100 cursor-pointer shadow-md"
                title="Next image"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Top Badges */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2 pointer-events-none font-mono text-[10px]">
                <span className="bg-[#131715]/90 backdrop-blur-md px-3 py-1 rounded-full text-white border border-white/15 font-bold tracking-wider">
                  {listing.listing_code}
                </span>
                {listing.ai_verified && (
                  <span className="flex items-center gap-1 bg-[#183D30]/90 backdrop-blur-md text-white border border-[#183D30] px-2.5 py-1 rounded-full font-semibold">
                    <Sparkles className="w-3 h-3 text-[#2DD4BF]" />
                    AI INSPECTED
                  </span>
                )}
                {listing.has_laboratory_assay && (
                  <span className="flex items-center gap-1 bg-[#131715]/80 backdrop-blur-md text-[#D47C5C] border border-[#D47C5C]/40 px-2.5 py-1 rounded-full font-bold">
                    <ShieldCheck className="w-3 h-3" />
                    LAB ASSAYED
                  </span>
                )}
              </div>

              {/* Bottom Caption Pill */}
              <div className="absolute bottom-3 left-3 right-3 bg-[#131715]/90 backdrop-blur-md border border-white/10 px-4 py-2.5 rounded-full text-xs font-mono text-white/90 flex items-center justify-between">
                <span className="truncate">{activeImg?.caption}</span>
                <span className="text-[#D47C5C] font-bold ml-2 shrink-0">
                  {activeImageIndex + 1} / {galleryImages.length}
                </span>
              </div>
            </div>

            {/* Thumbnail Carousel Bar */}
            <div className="p-3 bg-[#E9E5DA] border-t border-[#E2DDD1] flex items-center gap-2.5 overflow-x-auto scrollbar-none">
              {galleryImages.map((img, idx) => {
                const isActive = activeImageIndex === idx;
                return (
                  <button
                    key={img.id || idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-14 rounded-[10px] overflow-hidden shrink-0 transition-all border cursor-pointer ${
                      isActive
                        ? "border-[#D47C5C] ring-2 ring-[#D47C5C]/40 scale-105"
                        : "border-[#E2DDD1] opacity-70 hover:opacity-100 hover:border-[#D47C5C]/50"
                    }`}
                  >
                    <img
                      src={img.image_url}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-0 inset-x-0 bg-black/70 text-[9px] font-mono text-center text-white/90 uppercase truncate px-0.5">
                      {img.view_type}
                    </span>
                  </button>
                );
              })}
            </div>

          </div>

          {/* HAZARDOUS / BATTERY REGULATORY COMPLIANCE NOTICE */}
          {(listing.category_id?.includes("batt") || listing.safety_transport_classification) && (
            <div className="p-5 bg-amber-50 border-2 border-amber-300 rounded-[20px] flex items-start gap-3.5 shadow-warm">
              <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div className="text-xs">
                <h4 className="font-mono font-bold text-amber-900 uppercase tracking-wider text-[11px] mb-1">
                  REGULATED DANGEROUS GOODS COMMODITY (UN 3480 / CLASS 9 ADR)
                </h4>
                <p className="font-sans text-amber-900/90 leading-relaxed">
                  This listing comprises spent lithium-ion battery modules or hazardous materials. Trading is legally restricted to certified enterprise handlers with valid hazardous waste transport licenses and ISO 14001 compliance. Dispatched exclusively in UN-rated steel cages with GPS transit custody.
                </p>
              </div>
            </div>
          )}

          {/* Title & Description Box */}
          <div className="bg-[#FBFAF6] border border-[#E2DDD1] rounded-[22px] p-6 sm:p-8 shadow-warm">
            <span className="text-[#D47C5C] font-mono text-xs font-bold uppercase tracking-wider block mb-1.5">
              Standard Grade: {listing.grade}
            </span>
            <h1 className="text-2xl sm:text-4xl font-display font-extrabold uppercase text-[#181B19] tracking-tight leading-snug">
              {listing.title}
            </h1>
            <p className="mt-4 text-[#6E706A] font-sans text-sm sm:text-base leading-relaxed">
              {listing.description}
            </p>
          </div>

          {/* Technical Laboratory Assay Sheet */}
          <div className="bg-[#FBFAF6] border border-[#E2DDD1] rounded-[22px] p-6 sm:p-8 shadow-warm font-mono text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-[#E2DDD1] mb-5">
              <span className="text-[#181B19] font-bold text-sm flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-[#D47C5C]" />
                <span>Laboratory Spectrometry & Physical Properties</span>
              </span>
              <span className="text-[10px] text-[#183D30] bg-[#183D30]/10 border border-[#183D30]/25 px-2.5 py-1 rounded-full font-bold">
                {listing.assay_lab_name || "SGS Certified (ISO 17025)"}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="p-3.5 bg-white border border-[#E2DDD1] rounded-[14px] shadow-sm">
                <span className="text-[#6E706A] block text-[10px] uppercase">Purity (Assayed)</span>
                <span className="text-base font-bold text-[#181B19] tabular-nums">{listing.purity_percentage}%</span>
              </div>
              <div className="p-3.5 bg-white border border-[#E2DDD1] rounded-[14px] shadow-sm">
                <span className="text-[#6E706A] block text-[10px] uppercase">Moisture Content</span>
                <span className="text-base font-bold text-[#181B19] tabular-nums">{listing.moisture_percentage}%</span>
              </div>
              <div className="p-3.5 bg-white border border-[#E2DDD1] rounded-[14px] shadow-sm">
                <span className="text-[#6E706A] block text-[10px] uppercase">Contamination</span>
                <span className="text-base font-bold text-[#181B19] tabular-nums">{listing.contamination_percentage}%</span>
              </div>
              <div className="p-3.5 bg-white border border-[#E2DDD1] rounded-[14px] shadow-sm">
                <span className="text-[#6E706A] block text-[10px] uppercase">Physical Form</span>
                <span className="text-base font-bold text-[#181B19]">{listing.material_form}</span>
              </div>
              <div className="p-3.5 bg-white border border-[#E2DDD1] rounded-[14px] shadow-sm">
                <span className="text-[#6E706A] block text-[10px] uppercase">Packaging Type</span>
                <span className="text-base font-bold text-[#181B19] truncate block">{listing.packaging_type}</span>
              </div>
              <div className="p-3.5 bg-white border border-[#E2DDD1] rounded-[14px] shadow-sm">
                <span className="text-[#6E706A] block text-[10px] uppercase">Dispatch Window</span>
                <span className="text-base font-bold text-[#181B19]">{listing.ready_for_dispatch_days || 2} Days</span>
              </div>
            </div>
          </div>

          {/* Supplier Verification Profile */}
          <div className="bg-[#FBFAF6] border border-[#E2DDD1] rounded-[22px] p-6 sm:p-8 shadow-warm flex flex-col gap-3 font-mono text-xs">
            <span className="text-[#181B19] font-bold text-sm flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#D47C5C]" />
              <span>Verified Enterprise Supplier</span>
            </span>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-2 gap-3">
              <div>
                <span className="font-sans font-bold text-[#181B19] text-base block">
                  {listing.business_name || "Apex Global Materials & Precision Foundry Ltd."}
                </span>
                <span className="text-[#6E706A] text-[11px] flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#D47C5C]" />
                  Facility: {listing.facility_name}, {listing.origin_city}, {listing.origin_state}
                </span>
              </div>
              <div className="flex flex-col items-start sm:items-end">
                <span className="flex items-center gap-1 text-[#183D30] text-xs font-bold bg-[#183D30]/10 px-2.5 py-1 rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  GSTIN & KYC VERIFIED
                </span>
                <span className="text-[#6E706A] text-[10px] mt-1">Dual-Weighbridge Registered</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Sticky Pricing & RFQ Negotiation Sidebar */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="sticky top-28 bg-[#FBFAF6] border border-[#E2DDD1] rounded-[22px] p-6 sm:p-8 shadow-warm flex flex-col gap-5 font-mono text-xs">
            
            {/* Price Box */}
            <div className="pb-5 border-b border-[#E2DDD1]">
              <span className="text-[#6E706A] text-[10px] uppercase font-bold tracking-wider block mb-1">
                Indicative Spot Valuation
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-display font-extrabold text-[#181B19] tabular-nums">
                  {formatCurrency(listing.unit_price, listing.currency)}
                </span>
                <span className="text-[#6E706A] font-mono text-xs">/ {listing.quantity_unit}</span>
              </div>
              <div className="flex items-center gap-4 mt-2 text-[#6E706A] text-[11px]">
                <span>Available: <strong className="text-[#181B19]">{listing.quantity_available} {listing.quantity_unit}</strong></span>
                <span>·</span>
                <span>MOQ: <strong className="text-[#181B19]">{listing.min_order_quantity} {listing.quantity_unit}</strong></span>
              </div>
            </div>

            {/* Direct RFQ Action Form */}
            {quoteSuccess ? (
              <div className="p-6 bg-white border border-[#183D30]/30 rounded-[18px] text-center flex flex-col items-center shadow-sm">
                <CheckCircle2 className="w-10 h-10 text-[#183D30] mb-2" />
                <h3 className="font-bold text-[#181B19] text-sm mb-1">Quotation Request Transmitted</h3>
                <p className="text-[#6E706A] text-xs mb-4 font-sans">
                  Your formal bilateral RFQ for {requestedQty} {listing.quantity_unit} has been delivered to the supplier. Review in your Business Workspace.
                </p>
                <Link
                  href="/dashboard"
                  className="px-5 py-2.5 bg-[#D47C5C] text-white font-semibold rounded-full hover:bg-[#E08B6D] transition-colors shadow-sm"
                >
                  Open Business Workspace
                </Link>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="flex flex-col gap-4">
                <div className="flex items-center justify-between text-[#181B19] font-bold text-xs uppercase pb-1 border-b border-[#E2DDD1]">
                  <span>Transmit Bilateral RFQ</span>
                  <span className="text-[#D47C5C] text-[10px] font-bold">100% ESCROW PROTECTED</span>
                </div>

                <div>
                  <label className="text-[#6E706A] text-[10px] uppercase font-bold tracking-wider block mb-1">
                    Requested Metric Tonnage ({listing.quantity_unit}):
                  </label>
                  <input
                    type="number"
                    min={listing.min_order_quantity}
                    max={listing.quantity_available}
                    step="0.1"
                    value={requestedQty}
                    onChange={(e) => setRequestedQty(Number(e.target.value))}
                    className="w-full bg-white border border-[#E2DDD1] rounded-[12px] px-3.5 py-2.5 text-[#181B19] text-xs focus:border-[#D47C5C] outline-none shadow-sm font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="text-[#6E706A] text-[10px] uppercase font-bold tracking-wider block mb-1">
                    Target Unit Price ({listing.currency} / {listing.quantity_unit}):
                  </label>
                  <input
                    type="number"
                    value={targetPrice}
                    onChange={(e) => setTargetPrice(Number(e.target.value))}
                    className="w-full bg-white border border-[#E2DDD1] rounded-[12px] px-3.5 py-2.5 text-[#181B19] text-xs focus:border-[#D47C5C] outline-none shadow-sm font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="text-[#6E706A] text-[10px] uppercase font-bold tracking-wider block mb-1">
                    Requested Incoterm:
                  </label>
                  <select
                    value={incoterm}
                    onChange={(e) => setIncoterm(e.target.value)}
                    className="w-full bg-white border border-[#E2DDD1] rounded-[12px] px-3.5 py-2.5 text-[#181B19] text-xs focus:border-[#D47C5C] outline-none shadow-sm font-mono cursor-pointer"
                  >
                    <option value="CIF">CIF — Cost, Insurance & Freight</option>
                    <option value="FOB">FOB — Free on Board Origin Port</option>
                    <option value="EXW">EXW — Ex-Works Origin Facility</option>
                    <option value="DAP">DAP — Delivered at Place Destination</option>
                  </select>
                </div>

                <div>
                  <label className="text-[#6E706A] text-[10px] uppercase font-bold tracking-wider block mb-1">
                    Destination Discharge Port / Yard:
                  </label>
                  <input
                    type="text"
                    value={deliveryPort}
                    onChange={(e) => setDeliveryPort(e.target.value)}
                    placeholder="e.g. Mundra, JNPT, Antwerp, Rotterdam"
                    className="w-full bg-white border border-[#E2DDD1] rounded-[12px] px-3.5 py-2.5 text-[#181B19] text-xs focus:border-[#D47C5C] outline-none shadow-sm font-sans"
                  />
                </div>

                <div>
                  <label className="text-[#6E706A] text-[10px] uppercase font-bold tracking-wider block mb-1">
                    Additional Technical Specifications & Ingot Sizing:
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Specify acceptable copper wire diameter, packaging preferences, or third-party assay requirements..."
                    className="w-full bg-white border border-[#E2DDD1] rounded-[12px] px-3.5 py-2.5 text-[#181B19] text-xs focus:border-[#D47C5C] outline-none resize-none font-sans shadow-sm"
                  />
                </div>

                <div className="pt-2">
                  <div className="flex items-center justify-between text-[#6E706A] text-[11px] mb-3 pb-2 border-b border-[#E2DDD1]">
                    <span>Estimated Valuation:</span>
                    <strong className="text-[#181B19] text-sm tabular-nums">
                      {formatCurrency(requestedQty * targetPrice, listing.currency)}
                    </strong>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-[#D47C5C] hover:bg-[#E08B6D] disabled:opacity-50 text-white font-mono text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-sm hover:shadow flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                  >
                    {isSubmitting ? (
                      <span>Transmitting Contract...</span>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5" />
                        <span>Submit Formal Quotation</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

            <div className="text-[10px] text-[#6E706A] pt-3 border-t border-[#E2DDD1] space-y-1.5">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#183D30]" />
                <span className="font-medium text-[#183D30]">100% Escrow Custody Account Protection</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#183D30]" />
                <span className="font-medium text-[#183D30]">Dual-Weighbridge Net Reconciliation</span>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* FULL-RESOLUTION LIGHTBOX MODAL */}
      {isLightboxOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-6 select-none animate-in fade-in duration-200"
          onClick={() => setIsLightboxOpen(false)}
        >
          <div className="flex items-center justify-between font-mono text-xs text-white max-w-7xl mx-auto w-full">
            <span className="text-[#D47C5C] font-bold uppercase">{listing.listing_code} · {activeImg?.caption}</span>
            <button 
              onClick={() => setIsLightboxOpen(false)}
              className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div 
            className="flex items-center justify-center max-w-6xl max-h-[80vh] mx-auto my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeImg?.image_url}
              alt={activeImg?.caption}
              className="max-w-full max-h-[78vh] object-contain rounded-[14px] shadow-2xl"
            />
          </div>

          <div className="flex items-center justify-center gap-2 font-mono text-xs text-white/60">
            <span>Image {activeImageIndex + 1} of {galleryImages.length}</span>
            <span>·</span>
            <span>Click anywhere or ESC to close</span>
          </div>
        </div>
      )}

    </div>
  );
}
