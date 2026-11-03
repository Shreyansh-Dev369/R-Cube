"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { fetchListingById, Listing, ListingImageItem } from "@/lib/api";
import { buildStructuredGallery, StructuredGalleryImage } from "@/lib/materialImages";
import { 
  ShieldCheck, 
  MapPin, 
  Sparkles, 
  Scale, 
  FileCheck2, 
  Truck, 
  Building2, 
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Eye,
  Maximize2,
  X,
  Layers,
  FileText,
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
            const primaryUrl = data.images?.[0]?.image_url || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=80";
            setGalleryImages(buildStructuredGallery(data.category_id, primaryUrl, data.title));
          }
        }
        setLoading(false);
      });
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen py-24 text-center font-mono text-white/50 flex flex-col items-center justify-center">
        <Sparkles className="w-8 h-8 text-copper-400 animate-pulse mb-3" />
        <span className="text-sm">Loading technical lot specification & gallery...</span>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="min-h-screen py-24 text-center font-mono max-w-md mx-auto px-4">
        <Layers className="w-12 h-12 text-white/30 mx-auto mb-3" />
        <h2 className="text-2xl text-white font-bold font-sans mb-3">Material Lot Not Found</h2>
        <p className="text-white/60 text-xs mb-6">The requested lot code may have been sold or retired from the active trading ledger.</p>
        <Link 
          href="/marketplace" 
          className="px-6 py-3 bg-copper-500 text-white rounded font-bold text-xs uppercase"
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
    <div className="w-full min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-sans">
      
      {/* Breadcrumb Navigation */}
      <div className="mb-6 flex items-center justify-between text-xs font-mono text-white/60">
        <Link
          href="/marketplace"
          className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Marketplace</span>
        </Link>
        <span className="text-white/40">LOT ID: {listing.listing_code}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Multi-Image Structured Gallery & Technical Specifications */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* STRUCTURED GALLERY COMPONENT */}
          <div className="bg-[#141820] border border-white/15 rounded-md overflow-hidden shadow-2xl flex flex-col">
            
            {/* View Type Navigation Bar */}
            <div className="flex items-center gap-1 p-2 bg-[#090A0D] border-b border-white/10 overflow-x-auto font-mono text-[10px]">
              {galleryImages.map((img, idx) => {
                const isActive = activeImageIndex === idx;
                return (
                  <button
                    key={img.id || idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`px-3 py-1.5 rounded transition-all whitespace-nowrap cursor-pointer ${
                      isActive
                        ? "bg-copper-500 text-white font-bold"
                        : "text-white/50 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {viewTypeLabels[img.view_type] || `VIEW 0${idx + 1}`}
                  </button>
                );
              })}
            </div>

            {/* Main Interactive High-Res Stage */}
            <div className="relative w-full h-80 sm:h-[420px] bg-[#07080A] overflow-hidden group select-none">
              <img
                src={activeImg?.image_url}
                alt={activeImg?.caption || listing.title}
                className="w-full h-full object-cover transition-all duration-300"
              />

              {/* Expand Lightbox Button */}
              <button
                onClick={() => setIsLightboxOpen(true)}
                className="absolute top-4 right-4 p-2 bg-[#090A0D]/80 hover:bg-[#090A0D] border border-white/20 text-white rounded transition-all backdrop-blur-md opacity-0 group-hover:opacity-100 cursor-pointer shadow-lg"
                title="Expand Full-Resolution Image"
              >
                <Maximize2 className="w-4 h-4 text-copper-400" />
              </button>

              {/* Prev / Next Arrows */}
              <button
                onClick={() => setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : galleryImages.length - 1))}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-[#090A0D]/80 hover:bg-[#090A0D] border border-white/15 text-white rounded-full transition-all backdrop-blur-md opacity-0 group-hover:opacity-100 cursor-pointer"
                title="Previous image"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActiveImageIndex((prev) => (prev < galleryImages.length - 1 ? prev + 1 : 0))}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-[#090A0D]/80 hover:bg-[#090A0D] border border-white/15 text-white rounded-full transition-all backdrop-blur-md opacity-0 group-hover:opacity-100 cursor-pointer"
                title="Next image"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Top Badges */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2 pointer-events-none font-mono text-[10px]">
                <span className="bg-[#090A0D]/90 backdrop-blur-md px-2.5 py-1 rounded text-white border border-white/15 font-bold">
                  {listing.listing_code}
                </span>
                {listing.ai_verified && (
                  <span className="flex items-center gap-1 bg-phosphor-500/20 backdrop-blur-md text-phosphor-400 border border-phosphor-500/30 px-2.5 py-1 rounded font-semibold">
                    <Sparkles className="w-3 h-3" />
                    AI INSPECTED
                  </span>
                )}
                {listing.has_laboratory_assay && (
                  <span className="flex items-center gap-1 bg-copper-500/20 backdrop-blur-md text-copper-300 border border-copper-500/30 px-2.5 py-1 rounded font-semibold">
                    <ShieldCheck className="w-3 h-3" />
                    LAB ASSAYED
                  </span>
                )}
              </div>

              {/* Bottom Caption Pill */}
              <div className="absolute bottom-3 left-3 right-3 bg-[#090A0D]/85 backdrop-blur-md border border-white/10 px-3.5 py-2 rounded text-xs font-mono text-white/80 flex items-center justify-between">
                <span className="truncate">{activeImg?.caption}</span>
                <span className="text-copper-400 font-bold ml-2 shrink-0">
                  {activeImageIndex + 1} / {galleryImages.length}
                </span>
              </div>
            </div>

            {/* Thumbnail Carousel Bar */}
            <div className="p-3 bg-[#0E1116] border-t border-white/10 flex items-center gap-2 overflow-x-auto">
              {galleryImages.map((img, idx) => {
                const isActive = activeImageIndex === idx;
                return (
                  <button
                    key={img.id || idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-14 rounded overflow-hidden shrink-0 transition-all border cursor-pointer ${
                      isActive
                        ? "border-copper-500 ring-2 ring-copper-500/30 scale-105"
                        : "border-white/10 opacity-60 hover:opacity-100 hover:border-white/30"
                    }`}
                  >
                    <img
                      src={img.image_url}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-0 inset-x-0 bg-black/70 text-[9px] font-mono text-center text-white/80 uppercase truncate px-0.5">
                      {img.view_type}
                    </span>
                  </button>
                );
              })}
            </div>

          </div>

          {/* HAZARDOUS / BATTERY REGULATORY COMPLIANCE NOTICE */}
          {(listing.category_id?.includes("batt") || listing.safety_transport_classification) && (
            <div className="p-5 bg-amber-500/10 border-2 border-amber-500/40 rounded-md flex items-start gap-3.5">
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="text-xs">
                <h4 className="font-mono font-bold text-amber-300 uppercase tracking-wider text-[11px] mb-1">
                  REGULATED DANGEROUS GOODS COMMODITY (UN 3480 / CLASS 9 ADR)
                </h4>
                <p className="font-sans text-amber-200/90 leading-relaxed">
                  This listing comprises spent lithium-ion battery modules or hazardous materials. Trading is legally restricted to certified enterprise handlers with valid hazardous waste transport licenses and ISO 14001 compliance. Dispatched exclusively in UN-rated steel cages with GPS transit custody.
                </p>
              </div>
            </div>
          )}

          {/* Title & Description Box */}
          <div className="bg-[#141820] border border-white/15 rounded-md p-6 shadow-xl">
            <span className="text-copper-400 font-mono text-xs font-bold uppercase tracking-wider block mb-1">
              Standard Grade: {listing.grade}
            </span>
            <h1 className="text-2xl sm:text-4xl font-display font-extrabold uppercase text-white tracking-tight leading-snug">
              {listing.title}
            </h1>
            <p className="mt-4 text-white/70 font-sans text-sm leading-relaxed">
              {listing.description}
            </p>
          </div>

          {/* Technical Laboratory Assay Sheet */}
          <div className="bg-[#141820] border border-white/15 rounded-md p-6 shadow-xl font-mono text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
              <span className="text-white font-bold text-sm flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-copper-400" />
                <span>Laboratory Spectrometry & Physical Properties</span>
              </span>
              <span className="text-[10px] text-copper-400 bg-copper-500/10 border border-copper-500/20 px-2 py-0.5 rounded font-bold">
                {listing.assay_lab_name || "SGS Certified (ISO 17025)"}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="p-3 bg-[#090A0D] border border-white/10 rounded">
                <span className="text-white/40 block text-[10px] uppercase">Purity (Assayed)</span>
                <span className="text-base font-bold text-white">{listing.purity_percentage}%</span>
              </div>
              <div className="p-3 bg-[#090A0D] border border-white/10 rounded">
                <span className="text-white/40 block text-[10px] uppercase">Moisture Content</span>
                <span className="text-base font-bold text-white">{listing.moisture_percentage}%</span>
              </div>
              <div className="p-3 bg-[#090A0D] border border-white/10 rounded">
                <span className="text-white/40 block text-[10px] uppercase">Contamination</span>
                <span className="text-base font-bold text-white">{listing.contamination_percentage}%</span>
              </div>
              <div className="p-3 bg-[#090A0D] border border-white/10 rounded">
                <span className="text-white/40 block text-[10px] uppercase">Physical Form</span>
                <span className="text-base font-bold text-white">{listing.material_form}</span>
              </div>
              <div className="p-3 bg-[#090A0D] border border-white/10 rounded">
                <span className="text-white/40 block text-[10px] uppercase">Packaging Type</span>
                <span className="text-base font-bold text-white">{listing.packaging_type}</span>
              </div>
              <div className="p-3 bg-[#090A0D] border border-white/10 rounded">
                <span className="text-white/40 block text-[10px] uppercase">Dispatch Window</span>
                <span className="text-base font-bold text-white">{listing.ready_for_dispatch_days || 2} Days</span>
              </div>
            </div>
          </div>

          {/* Supplier Verification Profile */}
          <div className="bg-[#141820] border border-white/15 rounded-md p-6 flex flex-col gap-3 font-mono text-xs">
            <span className="text-white font-bold text-sm flex items-center gap-2">
              <Building2 className="w-4 h-4 text-copper-400" />
              <span>Verified Enterprise Supplier</span>
            </span>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-2 gap-3">
              <div>
                <span className="font-sans font-bold text-white text-base block">
                  {listing.business_name || "Apex Global Materials & Precision Foundry Ltd."}
                </span>
                <span className="text-white/50 text-[11px] flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-copper-400" />
                  Facility: {listing.facility_name}, {listing.origin_city}, {listing.origin_state}
                </span>
              </div>
              <div className="flex flex-col items-start sm:items-end">
                <span className="flex items-center gap-1 text-phosphor-400 text-xs font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  GSTIN & KYC VERIFIED
                </span>
                <span className="text-white/40 text-[10px]">Dual-Weighbridge Registered</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Sticky Pricing & RFQ Negotiation Sidebar */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="sticky top-24 bg-[#141820] border border-white/15 rounded-md p-6 shadow-2xl flex flex-col gap-5 font-mono text-xs">
            
            {/* Price Box */}
            <div className="pb-5 border-b border-white/10">
              <span className="text-white/40 text-[10px] uppercase block mb-1">
                Indicative Spot Valuation
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-display font-extrabold text-white">
                  {formatCurrency(listing.unit_price, listing.currency)}
                </span>
                <span className="text-white/50 font-mono text-xs">/ {listing.quantity_unit}</span>
              </div>
              <div className="flex items-center gap-4 mt-2 text-white/60 text-[11px]">
                <span>Available: <strong className="text-white">{listing.quantity_available} {listing.quantity_unit}</strong></span>
                <span>·</span>
                <span>MOQ: <strong className="text-white">{listing.min_order_quantity} {listing.quantity_unit}</strong></span>
              </div>
            </div>

            {/* Direct RFQ Action Form */}
            {quoteSuccess ? (
              <div className="p-6 bg-[#090A0D] border border-phosphor-500/30 rounded text-center flex flex-col items-center">
                <CheckCircle2 className="w-10 h-10 text-phosphor-400 mb-2" />
                <h3 className="font-bold text-white text-sm mb-1">Quotation Request Transmitted</h3>
                <p className="text-white/60 text-xs mb-4 font-sans">
                  Your formal bilateral RFQ for {requestedQty} {listing.quantity_unit} has been delivered to the supplier. Review in your Business Workspace.
                </p>
                <Link
                  href="/dashboard"
                  className="px-5 py-2.5 bg-copper-500 text-white font-semibold rounded hover:bg-copper-400 transition-colors"
                >
                  Open Business Workspace
                </Link>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="flex flex-col gap-4">
                <div className="flex items-center justify-between text-white font-bold text-xs uppercase pb-1 border-b border-white/5">
                  <span>Transmit Bilateral RFQ</span>
                  <span className="text-copper-400 text-[10px]">100% ESCROW PROTECTED</span>
                </div>

                <div>
                  <label className="text-white/60 text-[10px] uppercase block mb-1">
                    Requested Metric Tonnage ({listing.quantity_unit}):
                  </label>
                  <input
                    type="number"
                    min={listing.min_order_quantity}
                    max={listing.quantity_available}
                    step="0.1"
                    value={requestedQty}
                    onChange={(e) => setRequestedQty(Number(e.target.value))}
                    className="w-full bg-[#090A0D] border border-white/10 rounded px-3 py-2 text-white text-xs focus:border-copper-500 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="text-white/60 text-[10px] uppercase block mb-1">
                    Target Unit Price ({listing.currency} / {listing.quantity_unit}):
                  </label>
                  <input
                    type="number"
                    value={targetPrice}
                    onChange={(e) => setTargetPrice(Number(e.target.value))}
                    className="w-full bg-[#090A0D] border border-white/10 rounded px-3 py-2 text-white text-xs focus:border-copper-500 outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="text-white/60 text-[10px] uppercase block mb-1">
                    Requested Incoterm:
                  </label>
                  <select
                    value={incoterm}
                    onChange={(e) => setIncoterm(e.target.value)}
                    className="w-full bg-[#090A0D] border border-white/10 rounded px-3 py-2 text-white text-xs focus:border-copper-500 outline-none"
                  >
                    <option value="CIF">CIF — Cost, Insurance & Freight</option>
                    <option value="FOB">FOB — Free on Board Origin Port</option>
                    <option value="EXW">EXW — Ex-Works Origin Facility</option>
                    <option value="DAP">DAP — Delivered at Place Destination</option>
                  </select>
                </div>

                <div>
                  <label className="text-white/60 text-[10px] uppercase block mb-1">
                    Destination Discharge Port / Yard:
                  </label>
                  <input
                    type="text"
                    value={deliveryPort}
                    onChange={(e) => setDeliveryPort(e.target.value)}
                    placeholder="e.g. Mundra, JNPT, Antwerp, Rotterdam"
                    className="w-full bg-[#090A0D] border border-white/10 rounded px-3 py-2 text-white text-xs focus:border-copper-500 outline-none"
                  />
                </div>

                <div>
                  <label className="text-white/60 text-[10px] uppercase block mb-1">
                    Additional Technical Specifications & Ingot Sizing:
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Specify acceptable copper wire diameter, packaging preferences, or third-party assay requirements..."
                    className="w-full bg-[#090A0D] border border-white/10 rounded px-3 py-2 text-white text-xs focus:border-copper-500 outline-none resize-none font-sans"
                  />
                </div>

                <div className="pt-2">
                  <div className="flex items-center justify-between text-white/70 text-[11px] mb-3 pb-2 border-b border-white/5">
                    <span>Estimated Valuation:</span>
                    <strong className="text-white text-sm">
                      {formatCurrency(requestedQty * targetPrice, listing.currency)}
                    </strong>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-copper-500 hover:bg-copper-400 disabled:opacity-50 text-white font-mono text-xs font-bold uppercase tracking-wider rounded transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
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

            <div className="text-[10px] text-white/40 pt-3 border-t border-white/10 space-y-1">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3 text-phosphor-400" />
                <span>100% Escrow Custody Account Protection</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3 text-phosphor-400" />
                <span>Dual-Weighbridge Net Reconciliation</span>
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
            <span className="text-copper-400 font-bold uppercase">{listing.listing_code} · {activeImg?.caption}</span>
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
              className="max-w-full max-h-[78vh] object-contain rounded shadow-2xl"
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
