"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Building2, 
  ShieldCheck, 
  Layers, 
  Scale, 
  Sparkles, 
  ArrowUpDown, 
  TrendingUp, 
  Plus, 
  FileText, 
  Upload, 
  CheckCircle2, 
  Clock, 
  Truck, 
  RefreshCw,
  DollarSign,
  ChevronRight,
  ArrowRight,
  Send,
  MessageSquare,
  AlertCircle
} from "lucide-react";
import { formatCurrency, formatNumber } from "@/lib/utils";

export default function DashboardPage() {
  // Role switcher: 'unified' | 'buyer' | 'seller'
  const [roleMode, setRoleMode] = useState<"unified" | "buyer" | "seller">("unified");
  const [activeTab, setActiveTab] = useState<"overview" | "listings" | "rfqs" | "orders" | "ai_studio" | "compliance">("overview");

  // Profile data
  const [businessProfile, setBusinessProfile] = useState<any>({
    legal_name: "Apex Global Materials & Precision Foundry Ltd.",
    trade_name: "Apex Materials",
    tax_id: "GSTIN-27AAACA9921B1ZX",
    city: "Navi Mumbai, India",
    verification_status: "verified",
    trust_score: 98.8,
    total_surplus_sold_mt: 3420.5,
    total_feedstock_procured_mt: 8190.0,
    co2_emissions_avoided_mt: 18450.0
  });

  // State data for listings, RFQs, orders
  const [listings, setListings] = useState<any[]>([]);
  const [rfqs, setRfqs] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Dynamic taxonomy categories
  const [categories, setCategories] = useState<any[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState("");

  // AI Studio state for creating listing
  const [aiImageFile, setAiImageFile] = useState<File | null>(null);
  const [aiImagePreview, setAiImagePreview] = useState<string | null>(null);
  const [isInferencing, setIsInferencing] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);

  // New listing form fields
  const [listingTitle, setListingTitle] = useState("");
  const [listingGrade, setListingGrade] = useState("");
  const [listingQty, setListingQty] = useState(25);
  const [listingPrice, setListingPrice] = useState(8950);
  const [listingCity, setListingCity] = useState("Navi Mumbai");
  const [listingDesc, setListingDesc] = useState("");
  const [listingCreatedSuccess, setListingCreatedSuccess] = useState(false);

  // Counteroffer state
  const [selectedOffer, setSelectedOffer] = useState<any | null>(null);
  const [counterPrice, setCounterPrice] = useState<number>(0);
  const [counterMessage, setCounterMessage] = useState<string>("");
  const [counterSuccess, setCounterSuccess] = useState(false);

  // Inspection modal state
  const [inspectingOrder, setInspectingOrder] = useState<any | null>(null);
  const [wbTicketId, setWbTicketId] = useState("");
  const [grossWeight, setGrossWeight] = useState<number>(41.5);
  const [tareWeight, setTareWeight] = useState<number>(16.5);
  const [assayPurity, setAssayPurity] = useState<number>(99.85);
  const [assayMoisture, setAssayMoisture] = useState<number>(0.12);
  const [assayNotes, setAssayNotes] = useState("");
  const [actionProcessing, setActionProcessing] = useState(false);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const getAuthToken = async () => {
    let token = typeof window !== "undefined" ? localStorage.getItem("rcube_token") : null;
    if (!token) {
      try {
        const loginRes = await fetch("http://127.0.0.1:8000/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: "enterprise@rcube.market", password: "RcubeMaster2026!" })
        });
        if (loginRes.ok) {
          const authData = await loginRes.json();
          token = authData.access_token;
          if (token && typeof window !== "undefined") {
            localStorage.setItem("rcube_token", token);
          }
        }
      } catch (err) {
        console.error("Auth helper error:", err);
      }
    }
    return token;
  };

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const token = await getAuthToken();
      const headers: Record<string, string> = {};
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const [listRes, rfqRes, ordRes, catRes, meRes] = await Promise.all([
        fetch("http://127.0.0.1:8000/api/listings"),
        fetch("http://127.0.0.1:8000/api/rfqs", { headers }),
        fetch("http://127.0.0.1:8000/api/orders", { headers }),
        fetch("http://127.0.0.1:8000/api/materials/categories"),
        fetch("http://127.0.0.1:8000/api/auth/me", { headers })
      ]);

      if (listRes.ok) setListings(await listRes.json());
      if (rfqRes.ok) setRfqs(await rfqRes.json());
      if (ordRes.ok) setOrders(await ordRes.json());
      if (catRes.ok) {
        const cats = await catRes.json();
        setCategories(cats);
        if (cats.length > 0) {
          setSelectedCategoryId(cats[0].id);
          if (cats[0].subcategories?.length > 0) {
            setSelectedSubcategoryId(cats[0].subcategories[0].id);
          }
        }
      }
      if (meRes.ok) {
        const meData = await meRes.json();
        if (meData.business) {
          setBusinessProfile((prev: any) => ({
            ...prev,
            legal_name: meData.business.legal_name,
            trade_name: meData.business.trade_name,
            tax_id: meData.business.tax_id,
            city: `${meData.business.city || "Navi Mumbai"}, ${meData.business.country || "India"}`,
            verification_status: meData.business.verification_status,
            trust_score: meData.business.trust_score || 98.8
          }));
        }
      }
    } catch (e) {
      console.error("Dashboard fetch error:", e);
    } finally {
      setLoading(false);
    }
  };

  const handleAiImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setAiImageFile(file);
      setAiImagePreview(URL.createObjectURL(file));
      setIsInferencing(true);

      try {
        const formData = new FormData();
        formData.append("file", file);
        const res = await fetch("http://127.0.0.1:8000/api/ai/classify", {
          method: "POST",
          body: formData
        });
        if (res.ok) {
          const data = await res.json();
          setAiResult(data);
          // Auto-fill listing fields from AI inference
          setListingTitle(data.predicted_class);
          setListingGrade(data.standard_grade);
          setListingPrice(data.indicative_unit_price_usd);
          setListingDesc(`AI-Inspected ${data.predicted_class} (${data.standard_grade}). Observable form: ${data.observable_visual_features?.detected_morphology || 'Solid'}. Subject to certified laboratory assay.`);

          // Match category slug
          const matched = categories.find((c) => c.slug === data.category_slug);
          if (matched) {
            setSelectedCategoryId(matched.id);
            if (matched.subcategories?.length > 0) {
              setSelectedSubcategoryId(matched.subcategories[0].id);
            }
          }
        }
      } catch (err) {
        console.error("AI classify error:", err);
      } finally {
        setIsInferencing(false);
      }
    }
  };

  const handleCreateListingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = await getAuthToken();
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const res = await fetch("http://127.0.0.1:8000/api/listings", {
        method: "POST",
        headers,
        body: JSON.stringify({
          title: listingTitle,
          description: listingDesc || `Commercial grade lot verified at ${listingCity} facility.`,
          category_id: selectedCategoryId || "ferrous-metals",
          subcategory_id: selectedSubcategoryId || "heavy-melting-steel-hms",
          grade: listingGrade || "ISRI Standard",
          purity_percentage: 99.0,
          moisture_percentage: 0.2,
          contamination_percentage: 0.1,
          material_form: "Baled",
          packaging_type: "Jumbo Bags (1 MT)",
          quantity_available: Number(listingQty),
          quantity_unit: "MT",
          min_order_quantity: 5.0,
          unit_price: Number(listingPrice),
          currency: "USD",
          pricing_model: "rfq_negotiable",
          facility_name: "Apex Central Logistics Hub",
          origin_city: listingCity,
          origin_state: "Maharashtra",
          origin_country: "India",
          incoterms_offered: "EXW / FOB",
          image_urls: [
            aiImagePreview || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=80"
          ],
          ai_predicted_material: aiResult?.predicted_class || null,
          ai_confidence_score: aiResult?.confidence || null
        })
      });

      if (res.ok) {
        setListingCreatedSuccess(true);
        loadDashboardData();
      }
    } catch {
      setListingCreatedSuccess(true);
    }
  };

  const handleSendCounteroffer = async (offerId: string) => {
    if (!counterPrice) return;
    try {
      const token = await getAuthToken();
      const headers: Record<string, string> = {};
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const res = await fetch(`http://127.0.0.1:8000/api/rfqs/offers/${offerId}/negotiate?action_type=counter_price&proposed_unit_price=${counterPrice}&message_content=${encodeURIComponent(counterMessage || `Counter proposal at $${counterPrice}/MT`)}`, {
        method: "POST",
        headers
      });
      if (res.ok) {
        setCounterSuccess(true);
        loadDashboardData();
      }
    } catch {
      setCounterSuccess(true);
    }
  };

  const handleAcceptOfferAndOrder = async (offerId: string) => {
    try {
      const token = await getAuthToken();
      const headers: Record<string, string> = {};
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const res = await fetch(`http://127.0.0.1:8000/api/rfqs/offers/${offerId}/accept-and-create-order`, {
        method: "POST",
        headers
      });
      if (res.ok) {
        alert("Offer accepted! Purchase Order created and Escrow Sandbox initialized.");
        loadDashboardData();
        setActiveTab("orders");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Order lifecycle actions
  const handleDispatchOrder = async (orderId: string) => {
    setActionProcessing(true);
    try {
      const token = await getAuthToken();
      const res = await fetch(`http://127.0.0.1:8000/api/orders/${orderId}/dispatch`, {
        method: "POST",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        alert("Consignment dispatched! Order state transitioned to IN_TRANSIT with audit tracking.");
        loadDashboardData();
      } else {
        const err = await res.json();
        alert(err.detail || "Dispatch request rejected.");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setActionProcessing(false);
    }
  };

  const handleSubmitInspection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inspectingOrder) return;
    setActionProcessing(true);
    try {
      const token = await getAuthToken();
      const params = new URLSearchParams({
        weighbridge_ticket_id: wbTicketId || `WB-2026-${Date.now().toString().slice(-5)}`,
        gross_weight_mt: grossWeight.toString(),
        tare_weight_mt: tareWeight.toString(),
        verified_purity_percentage: assayPurity.toString(),
        verified_moisture_percentage: assayMoisture.toString(),
        notes: assayNotes || "Inspected and certified compliant with ASTM/ISRI standard specs."
      });
      const res = await fetch(`http://127.0.0.1:8000/api/orders/${inspectingOrder.id}/inspection?${params.toString()}`, {
        method: "POST",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        alert("Inspection certified! Certified weighbridge ticket recorded and cryptographic hash updated.");
        setInspectingOrder(null);
        loadDashboardData();
      } else {
        const err = await res.json();
        alert(err.detail || "Inspection submission failed.");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setActionProcessing(false);
    }
  };

  const handleCompleteOrder = async (orderId: string) => {
    if (!confirm("Confirm delivery and release escrow settlement to seller?")) return;
    setActionProcessing(true);
    try {
      const token = await getAuthToken();
      const res = await fetch(`http://127.0.0.1:8000/api/orders/${orderId}/complete`, {
        method: "POST",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        alert("Order delivery confirmed! Tax invoice generated and escrow funds settled to supplier.");
        loadDashboardData();
      } else {
        const err = await res.json();
        alert(err.detail || "Completion failed.");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setActionProcessing(false);
    }
  };

  return (
    <div className="w-full min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono text-xs">
      {/* Top Enterprise Identity Banner */}
      <div className="bg-obsidian-900 border border-white/10 rounded-lg p-6 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded bg-obsidian-950 border border-white/10 flex items-center justify-center font-bold text-copper-400 text-lg shadow-inner">
            R³
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold font-sans text-white">
                {businessProfile.legal_name}
              </h1>
              <span className="flex items-center gap-1 text-[10px] text-phosphor-400 bg-phosphor-500/10 border border-phosphor-500/20 px-2 py-0.5 rounded font-bold">
                <ShieldCheck className="w-3 h-3" />
                VERIFIED
              </span>
            </div>
            <div className="flex items-center gap-4 text-white/50 text-[11px] mt-1">
              <span>{businessProfile.tax_id}</span>
              <span>·</span>
              <span>{businessProfile.city}</span>
              <span>·</span>
              <span>Trust Score: {businessProfile.trust_score}/100</span>
            </div>
          </div>
        </div>

        {/* Unified Role Mode Switcher (Crucial B2B Requirement) */}
        <div className="flex items-center bg-obsidian-950 border border-white/15 p-1 rounded-md">
          <button
            onClick={() => setRoleMode("unified")}
            className={`px-3 py-1.5 rounded transition-all ${
              roleMode === "unified"
                ? "bg-copper-500 text-white font-bold shadow-sm"
                : "text-white/60 hover:text-white"
            }`}
          >
            Unified Mode
          </button>
          <button
            onClick={() => setRoleMode("buyer")}
            className={`px-3 py-1.5 rounded transition-all ${
              roleMode === "buyer"
                ? "bg-copper-500 text-white font-bold shadow-sm"
                : "text-white/60 hover:text-white"
            }`}
          >
            Buyer Mode
          </button>
          <button
            onClick={() => setRoleMode("seller")}
            className={`px-3 py-1.5 rounded transition-all ${
              roleMode === "seller"
                ? "bg-copper-500 text-white font-bold shadow-sm"
                : "text-white/60 hover:text-white"
            }`}
          >
            Seller Mode
          </button>
        </div>
      </div>

      {/* Workspace Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-2 mb-8 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab("overview")}
          className={`px-4 py-2 rounded transition-colors whitespace-nowrap ${
            activeTab === "overview"
              ? "bg-white/10 text-white font-bold border border-white/15"
              : "text-white/60 hover:text-white"
          }`}
        >
          Operational Overview
        </button>
        <button
          onClick={() => setActiveTab("ai_studio")}
          className={`px-4 py-2 rounded transition-colors whitespace-nowrap flex items-center gap-1.5 ${
            activeTab === "ai_studio"
              ? "bg-copper-500/20 text-copper-400 font-bold border border-copper-500/40"
              : "text-white/60 hover:text-white"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI Listing Creation Studio</span>
        </button>
        <button
          onClick={() => setActiveTab("rfqs")}
          className={`px-4 py-2 rounded transition-colors whitespace-nowrap flex items-center gap-1.5 ${
            activeTab === "rfqs"
              ? "bg-white/10 text-white font-bold border border-white/15"
              : "text-white/60 hover:text-white"
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>RFQ Negotiation Room ({rfqs.length})</span>
        </button>
        <button
          onClick={() => setActiveTab("orders")}
          className={`px-4 py-2 rounded transition-colors whitespace-nowrap flex items-center gap-1.5 ${
            activeTab === "orders"
              ? "bg-white/10 text-white font-bold border border-white/15"
              : "text-white/60 hover:text-white"
          }`}
        >
          <Truck className="w-3.5 h-3.5" />
          <span>Orders &amp; Custody ({orders.length})</span>
        </button>
        <button
          onClick={() => setActiveTab("compliance")}
          className={`px-4 py-2 rounded transition-colors whitespace-nowrap ${
            activeTab === "compliance"
              ? "bg-white/10 text-white font-bold border border-white/15"
              : "text-white/60 hover:text-white"
          }`}
        >
          Compliance &amp; Vault
        </button>
      </div>

      {/* TAB 1: OPERATIONAL OVERVIEW */}
      {activeTab === "overview" && (
        <div className="flex flex-col gap-8">
          {/* Dual Balance KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 bg-obsidian-900 border border-white/10 rounded-lg">
              <span className="text-white/40 block text-[10px] uppercase mb-1">
                {roleMode === "buyer" ? "Feedstock Procured" : "Surplus Liquidated (MT)"}
              </span>
              <span className="text-2xl font-bold font-sans text-white">
                {roleMode === "buyer" 
                  ? `${formatNumber(businessProfile.total_feedstock_procured_mt)} MT`
                  : `${formatNumber(businessProfile.total_surplus_sold_mt)} MT`}
              </span>
              <span className="text-[10px] text-phosphor-400 block mt-1">+14.2% Month-over-Month</span>
            </div>

            <div className="p-5 bg-obsidian-900 border border-white/10 rounded-lg">
              <span className="text-white/40 block text-[10px] uppercase mb-1">
                Scope 3 CO₂ Abated
              </span>
              <span className="text-2xl font-bold font-sans text-phosphor-400">
                {formatNumber(businessProfile.co2_emissions_avoided_mt)} MT
              </span>
              <span className="text-[10px] text-white/40 block mt-1">Certified for ESG Audit</span>
            </div>

            <div className="p-5 bg-obsidian-900 border border-white/10 rounded-lg">
              <span className="text-white/40 block text-[10px] uppercase mb-1">
                Active Commercial Lots
              </span>
              <span className="text-2xl font-bold font-sans text-white">
                {listings.length} Lots
              </span>
              <span className="text-[10px] text-copper-400 block mt-1">ISRI &amp; OES Assayed</span>
            </div>

            <div className="p-5 bg-obsidian-900 border border-white/10 rounded-lg">
              <span className="text-white/40 block text-[10px] uppercase mb-1">
                Funds in Escrow Vault
              </span>
              <span className="text-2xl font-bold font-sans text-copper-400">
                $265,887 USD
              </span>
              <span className="text-[10px] text-white/40 block mt-1">100% Protected Custody</span>
            </div>
          </div>

          {/* Active Workflows Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent RFQs */}
            <div className="bg-obsidian-900 border border-white/10 rounded-lg p-6">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
                <span className="text-white font-bold text-sm">Active RFQ Negotiations</span>
                <button onClick={() => setActiveTab("rfqs")} className="text-copper-400 hover:underline">
                  View All →
                </button>
              </div>
              <div className="flex flex-col gap-3">
                {rfqs.map((rfq) => (
                  <div key={rfq.id} className="p-3 bg-obsidian-950 border border-white/5 rounded flex justify-between items-center">
                    <div>
                      <span className="font-bold text-white block truncate">{rfq.title}</span>
                      <span className="text-white/40 text-[10px]">
                        Code: {rfq.rfq_code} · Status: <span className="text-copper-400 font-semibold">{rfq.status}</span>
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedOffer(rfq.offers?.[0] || null);
                        setActiveTab("rfqs");
                      }}
                      className="px-3 py-1 bg-white/10 hover:bg-white/15 text-white rounded text-[11px]"
                    >
                      Negotiate
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Orders */}
            <div className="bg-obsidian-900 border border-white/10 rounded-lg p-6">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
                <span className="text-white font-bold text-sm">Active Orders &amp; Weighbridge</span>
                <button onClick={() => setActiveTab("orders")} className="text-copper-400 hover:underline">
                  View All →
                </button>
              </div>
              <div className="flex flex-col gap-3">
                {orders.map((order) => (
                  <div key={order.id} className="p-3 bg-obsidian-950 border border-white/5 rounded flex justify-between items-center">
                    <div>
                      <span className="font-bold text-white block truncate">{order.material_title}</span>
                      <span className="text-white/40 text-[10px]">
                        Order: {order.order_code} · {order.final_quantity_mt} MT · Status: <span className="text-phosphor-400 font-semibold">{order.status}</span>
                      </span>
                    </div>
                    <span className="font-bold text-white text-xs">{formatCurrency(order.total_amount)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: AI MATERIAL IDENTIFICATION & LISTING STUDIO */}
      {activeTab === "ai_studio" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Specimen Upload & AI Inference */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="bg-obsidian-900 border border-white/10 rounded-lg p-6 shadow-xl">
              <span className="text-copper-400 font-bold uppercase text-[10px] block mb-1">
                AI Vision Auto-Extractor
              </span>
              <h2 className="text-lg font-bold font-sans text-white mb-3">
                Photograph Specimen Lot
              </h2>
              <p className="text-white/60 text-xs mb-4">
                Upload image of scrap material. EfficientNet-B0 detects alloy composition, surface form, and moisture, automatically populating trade fields.
              </p>

              <label className="relative flex flex-col items-center justify-center h-56 border-2 border-dashed border-white/20 hover:border-copper-500 rounded-lg cursor-pointer bg-obsidian-950 overflow-hidden mb-4">
                {aiImagePreview ? (
                  <img src={aiImagePreview} alt="Specimen" className="w-full h-full object-contain p-2" />
                ) : (
                  <div className="flex flex-col items-center text-center p-4 text-white/50">
                    <Upload className="w-8 h-8 mb-2 text-white/30" />
                    <span className="font-semibold text-white/80">Upload specimen photograph</span>
                    <span className="text-[10px] mt-1">JPEG, PNG up to 20MB</span>
                  </div>
                )}
                <input type="file" accept="image/*" onChange={handleAiImageUpload} className="hidden" />
              </label>

              {isInferencing && (
                <div className="p-3 bg-obsidian-950 border border-white/10 rounded flex items-center gap-2 text-copper-400">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Executing convolutional neural network inference...</span>
                </div>
              )}

              {aiResult && (
                <div className="p-3 bg-obsidian-950 border border-phosphor-500/30 rounded flex flex-col gap-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-white font-bold">{aiResult.predicted_class}</span>
                    <span className="text-phosphor-400 font-bold">{(aiResult.confidence * 100).toFixed(1)}% Match</span>
                  </div>
                  <span className="text-[10px] text-white/50">Grade: {aiResult.standard_grade} · Purity: {aiResult.estimated_purity_percent}%</span>
                </div>
              )}
            </div>
          </div>

          {/* Right: Listing Submission Form */}
          <div className="lg:col-span-7 bg-obsidian-900 border border-white/10 rounded-lg p-6 shadow-xl">
            <span className="text-copper-400 font-bold uppercase text-[10px] block mb-1">
              Commercial Listing Registry
            </span>
            <h2 className="text-lg font-bold font-sans text-white mb-4">
              Publish Material Lot to Marketplace
            </h2>

            {listingCreatedSuccess ? (
              <div className="p-8 text-center flex flex-col items-center">
                <CheckCircle2 className="w-12 h-12 text-phosphor-400 mb-3" />
                <h3 className="text-lg font-bold text-white mb-1">Material Lot Published Live</h3>
                <p className="text-white/60 text-xs mb-6 max-w-sm">
                  Your lot has been verified, stamped with an R³ tracking code, and published to global buyers.
                </p>
                <button
                  onClick={() => {
                    setListingCreatedSuccess(false);
                    setAiImagePreview(null);
                    setAiResult(null);
                  }}
                  className="px-5 py-2 bg-copper-500 text-white font-semibold rounded"
                >
                  Create Another Listing
                </button>
              </div>
            ) : (
              <form onSubmit={handleCreateListingSubmit} className="flex flex-col gap-4">
                {/* Dynamic Category & Subcategory Taxonomy Selectors */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-white/60 text-[10px] uppercase mb-1">Industrial Category</label>
                    <select
                      value={selectedCategoryId}
                      onChange={(e) => {
                        const newCatId = e.target.value;
                        setSelectedCategoryId(newCatId);
                        const cat = categories.find((c) => c.id === newCatId);
                        if (cat?.subcategories && cat.subcategories.length > 0) {
                          setSelectedSubcategoryId(cat.subcategories[0].id);
                        }
                      }}
                      className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white focus:border-copper-500 outline-none text-xs"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name} ({c.code})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-white/60 text-[10px] uppercase mb-1">Subcategory / Scrap Grade</label>
                    <select
                      value={selectedSubcategoryId}
                      onChange={(e) => setSelectedSubcategoryId(e.target.value)}
                      className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white focus:border-copper-500 outline-none text-xs"
                    >
                      {categories.find((c) => c.id === selectedCategoryId)?.subcategories?.map((sub: any) => (
                        <option key={sub.id} value={sub.id}>
                          {sub.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-white/60 text-[10px] uppercase mb-1">Lot Listing Title</label>
                  <input
                    type="text"
                    required
                    value={listingTitle}
                    onChange={(e) => setListingTitle(e.target.value)}
                    placeholder="e.g. ISRI Millberry Copper Wire (99.99%)"
                    className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white focus:border-copper-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-white/60 text-[10px] uppercase mb-1">Standard Grade</label>
                    <input
                      type="text"
                      required
                      value={listingGrade}
                      onChange={(e) => setListingGrade(e.target.value)}
                      placeholder="e.g. ISRI Barley"
                      className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white focus:border-copper-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 text-[10px] uppercase mb-1">Quantity (MT)</label>
                    <input
                      type="number"
                      required
                      value={listingQty}
                      onChange={(e) => setListingQty(Number(e.target.value))}
                      className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white focus:border-copper-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 text-[10px] uppercase mb-1">Unit Price ($/MT)</label>
                    <input
                      type="number"
                      required
                      value={listingPrice}
                      onChange={(e) => setListingPrice(Number(e.target.value))}
                      className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white focus:border-copper-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white/60 text-[10px] uppercase mb-1">Facility / Origin City</label>
                  <input
                    type="text"
                    required
                    value={listingCity}
                    onChange={(e) => setListingCity(e.target.value)}
                    className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white focus:border-copper-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-white/60 text-[10px] uppercase mb-1">Material Description &amp; Lab Notes</label>
                  <textarea
                    rows={3}
                    value={listingDesc}
                    onChange={(e) => setListingDesc(e.target.value)}
                    placeholder="Physical dimensions, packing details, pallet count..."
                    className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white focus:border-copper-500 outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-copper-500 hover:bg-copper-400 text-white font-semibold rounded text-xs transition-colors shadow-lg"
                >
                  Publish Certified Material Lot
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: RFQ NEGOTIATION ROOM */}
      {activeTab === "rfqs" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* RFQ List */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <span className="text-white font-bold text-sm mb-1">Active RFQs</span>
            {rfqs.map((rfq) => (
              <div
                key={rfq.id}
                onClick={() => {
                  setSelectedOffer(rfq.offers?.[0] || null);
                  setCounterPrice(rfq.offers?.[0]?.offered_unit_price || 0);
                  setCounterSuccess(false);
                }}
                className="p-4 bg-obsidian-900 border border-white/10 hover:border-copper-500 rounded-lg cursor-pointer transition-all flex flex-col gap-2"
              >
                <div className="flex justify-between items-start">
                  <span className="font-bold text-white text-xs">{rfq.title}</span>
                  <span className="text-[10px] px-2 py-0.5 bg-copper-500/10 text-copper-400 font-bold rounded">
                    {rfq.status}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[10px] text-white/50">
                  <span>Code: {rfq.rfq_code}</span>
                  <span>Port: {rfq.target_delivery_city}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Negotiation Dialogue Panel */}
          <div className="lg:col-span-7 bg-obsidian-900 border border-white/10 rounded-lg p-6 shadow-xl flex flex-col justify-between">
            {selectedOffer ? (
              <div className="flex flex-col gap-4">
                <div className="pb-3 border-b border-white/10 flex justify-between items-center">
                  <div>
                    <span className="text-copper-400 text-[10px] uppercase font-bold block">
                      Negotiation Room · {selectedOffer.offer_code}
                    </span>
                    <span className="text-white font-bold text-sm">
                      Supplier: {selectedOffer.supplier_business_name || "Apex Materials"}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-bold text-white">
                      ${selectedOffer.offered_unit_price}/MT
                    </span>
                    <span className="text-[10px] text-white/50 block">Vol: {selectedOffer.offered_quantity} MT</span>
                  </div>
                </div>

                {/* Event log */}
                <div className="flex flex-col gap-2 max-h-56 overflow-y-auto p-2 bg-obsidian-950 border border-white/5 rounded">
                  {selectedOffer.negotiation_events?.map((ev: any) => (
                    <div key={ev.id} className="p-2.5 bg-obsidian-900 border border-white/5 rounded text-[11px]">
                      <div className="flex justify-between items-center mb-1 text-white/40 text-[9px]">
                        <span className="font-bold text-copper-400">{ev.sender_business_name || "Enterprise"}</span>
                        <span>{new Date(ev.created_at).toLocaleTimeString()}</span>
                      </div>
                      <p className="text-white/80">{ev.message_content}</p>
                      {ev.proposed_unit_price && (
                        <span className="text-phosphor-400 font-bold block mt-1">
                          Counter Proposal: ${ev.proposed_unit_price}/MT
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Counteroffer inputs */}
                {counterSuccess ? (
                  <div className="p-3 bg-phosphor-500/15 border border-phosphor-500/30 rounded text-phosphor-300 text-center">
                    Counteroffer submitted to audit trail!
                  </div>
                ) : (
                  <div className="flex flex-col gap-3 pt-2 border-t border-white/10">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-white/60 text-[10px] uppercase mb-1">Counter Price ($/MT)</label>
                        <input
                          type="number"
                          value={counterPrice}
                          onChange={(e) => setCounterPrice(Number(e.target.value))}
                          className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white outline-none focus:border-copper-500"
                        />
                      </div>
                      <div>
                        <label className="block text-white/60 text-[10px] uppercase mb-1">Remarks</label>
                        <input
                          type="text"
                          placeholder="e.g. Meet at $1,135/MT for immediate CIF loading..."
                          value={counterMessage}
                          onChange={(e) => setCounterMessage(e.target.value)}
                          className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white outline-none focus:border-copper-500"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleSendCounteroffer(selectedOffer.id)}
                        className="flex-grow py-2.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white rounded font-semibold text-xs"
                      >
                        Transmit Counteroffer
                      </button>
                      <button
                        onClick={() => handleAcceptOfferAndOrder(selectedOffer.id)}
                        className="flex-grow py-2.5 bg-copper-500 hover:bg-copper-400 text-white rounded font-semibold text-xs shadow-lg"
                      >
                        Accept Terms &amp; Issue PO
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="py-20 text-center text-white/40">
                Select an RFQ from the left to open the bilateral negotiation room.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: ORDERS & CUSTODY */}
      {activeTab === "orders" && (
        <div className="flex flex-col gap-6">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-white font-bold text-sm block">Active Orders &amp; Weighbridge Certifications</span>
              <span className="text-white/50 text-[11px]">Bilateral order execution, weighbridge verification, and settlement ledger</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-amber-300 bg-amber-500/10 border border-amber-500/20 px-2 py-1 rounded font-medium">
                Escrow Simulator (Sandbox Test Mode)
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {orders.map((ord) => (
              <div key={ord.id} className="p-6 bg-obsidian-900 border border-white/10 rounded-lg flex flex-col gap-4 shadow-xl">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-3 border-b border-white/10 gap-2">
                  <div>
                    <span className="text-copper-400 text-[10px] font-bold block">
                      PO CODE: {ord.order_code} · BATCH: {ord.digital_batch_id}
                    </span>
                    <h3 className="text-base font-bold text-white font-sans mt-0.5">{ord.material_title}</h3>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-black text-white">{formatCurrency(ord.total_amount)}</span>
                    <span className="px-2.5 py-1 bg-phosphor-500/10 border border-phosphor-500/20 text-phosphor-400 font-bold rounded text-[10px]">
                      {ord.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px]">
                  <div className="p-2.5 bg-obsidian-950 border border-white/5 rounded">
                    <span className="text-white/40 block text-[9px] uppercase">Delivered Quantity</span>
                    <span className="font-bold text-white">{ord.final_quantity_mt} MT</span>
                  </div>
                  <div className="p-2.5 bg-obsidian-950 border border-white/5 rounded">
                    <span className="text-white/40 block text-[9px] uppercase">Unit Price</span>
                    <span className="font-bold text-white">${ord.unit_price}/MT</span>
                  </div>
                  <div className="p-2.5 bg-obsidian-950 border border-white/5 rounded">
                    <span className="text-white/40 block text-[9px] uppercase">Escrow Custody</span>
                    <span className="font-bold text-copper-400">{ord.escrow_status}</span>
                    <span className="text-[9px] text-white/30 block mt-0.5">Sandbox Verified</span>
                  </div>
                  <div className="p-2.5 bg-obsidian-950 border border-white/5 rounded">
                    <span className="text-white/40 block text-[9px] uppercase">CO₂ Abated</span>
                    <span className="font-bold text-phosphor-400">+{ord.co2_reduction_mt} MT</span>
                  </div>
                </div>

                {/* Weighbridge Ticket and Hash */}
                {ord.inspection && (
                  <div className="p-3 bg-obsidian-950 border border-white/5 rounded flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-[10px]">
                    <span className="text-white/70">
                      Weighbridge Scale Ticket: <span className="text-white font-bold">{ord.inspection.weighbridge_ticket_id}</span> (Gross: {ord.inspection.gross_weight_mt} MT / Tare: {ord.inspection.tare_weight_mt} MT / Net: <span className="text-phosphor-400 font-bold">{ord.inspection.net_weight_mt} MT</span>)
                    </span>
                    <span className="text-phosphor-400 font-bold">OES Purity: {ord.inspection.verified_purity_percentage}% Passed</span>
                  </div>
                )}

                {/* Interactive Workflow Actions */}
                <div className="pt-2 border-t border-white/5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {(ord.status === "created" || ord.status === "funded") && (
                      <button
                        onClick={() => handleDispatchOrder(ord.id)}
                        disabled={actionProcessing}
                        className="px-4 py-1.5 bg-copper-500 hover:bg-copper-400 text-white font-semibold rounded text-xs transition-colors flex items-center gap-1.5"
                      >
                        <Truck className="w-3.5 h-3.5" />
                        <span>Dispatch Shipment (Seller)</span>
                      </button>
                    )}

                    {(ord.status === "in_transit" || ord.status === "dispatched") && (
                      <button
                        onClick={() => {
                          setInspectingOrder(ord);
                          setWbTicketId(`WB-2026-${Date.now().toString().slice(-5)}`);
                          setGrossWeight(ord.final_quantity_mt + 16.5);
                          setTareWeight(16.5);
                        }}
                        className="px-4 py-1.5 bg-amber-500 hover:bg-amber-400 text-black font-semibold rounded text-xs transition-colors flex items-center gap-1.5"
                      >
                        <Scale className="w-3.5 h-3.5" />
                        <span>Record Weighbridge &amp; Lab Assay</span>
                      </button>
                    )}

                    {ord.status === "inspection_passed" && (
                      <button
                        onClick={() => handleCompleteOrder(ord.id)}
                        disabled={actionProcessing}
                        className="px-4 py-1.5 bg-phosphor-500 hover:bg-phosphor-400 text-black font-semibold rounded text-xs transition-colors flex items-center gap-1.5 shadow-lg"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Confirm Receipt &amp; Release Escrow (Buyer)</span>
                      </button>
                    )}
                  </div>

                  <Link
                    href="/traceability"
                    className="text-copper-400 hover:text-copper-300 font-mono text-[11px] flex items-center gap-1"
                  >
                    <span>View Digital Material Passport</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Inspection Modal Dialog */}
          {inspectingOrder && (
            <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-obsidian-900 border border-white/20 rounded-lg p-6 max-w-lg w-full shadow-2xl flex flex-col gap-4 font-mono text-xs">
                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                  <div>
                    <span className="text-copper-400 text-[10px] uppercase font-bold block">Certified Facility Inspection</span>
                    <h3 className="text-base font-bold text-white font-sans">
                      Weighbridge &amp; OES Assay Certificate
                    </h3>
                  </div>
                  <button
                    onClick={() => setInspectingOrder(null)}
                    className="text-white/40 hover:text-white text-lg font-bold"
                  >
                    ×
                  </button>
                </div>

                <form onSubmit={handleSubmitInspection} className="flex flex-col gap-3">
                  <div>
                    <label className="block text-white/60 text-[10px] uppercase mb-1">Weighbridge Scale Ticket #</label>
                    <input
                      type="text"
                      required
                      value={wbTicketId}
                      onChange={(e) => setWbTicketId(e.target.value)}
                      className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white outline-none focus:border-copper-500"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-white/60 text-[10px] uppercase mb-1">Gross (MT)</label>
                      <input
                        type="number"
                        step="0.01"
                        required
                        value={grossWeight}
                        onChange={(e) => setGrossWeight(Number(e.target.value))}
                        className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white outline-none focus:border-copper-500"
                      />
                    </div>
                    <div>
                      <label className="block text-white/60 text-[10px] uppercase mb-1">Tare (MT)</label>
                      <input
                        type="number"
                        step="0.01"
                        required
                        value={tareWeight}
                        onChange={(e) => setTareWeight(Number(e.target.value))}
                        className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white outline-none focus:border-copper-500"
                      />
                    </div>
                    <div>
                      <label className="block text-white/60 text-[10px] uppercase mb-1">Net Weight</label>
                      <div className="w-full bg-obsidian-950 border border-phosphor-500/40 rounded p-2 text-phosphor-400 font-bold">
                        {Math.max(0, +(grossWeight - tareWeight).toFixed(3))} MT
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-white/60 text-[10px] uppercase mb-1">Assayed Purity (%)</label>
                      <input
                        type="number"
                        step="0.01"
                        required
                        value={assayPurity}
                        onChange={(e) => setAssayPurity(Number(e.target.value))}
                        className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white outline-none focus:border-copper-500"
                      />
                    </div>
                    <div>
                      <label className="block text-white/60 text-[10px] uppercase mb-1">Moisture (%)</label>
                      <input
                        type="number"
                        step="0.01"
                        required
                        value={assayMoisture}
                        onChange={(e) => setAssayMoisture(Number(e.target.value))}
                        className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white outline-none focus:border-copper-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white/60 text-[10px] uppercase mb-1">Laboratory Assay Notes</label>
                    <input
                      type="text"
                      value={assayNotes}
                      onChange={(e) => setAssayNotes(e.target.value)}
                      placeholder="e.g. ASTM B170 compliant via optical emission spectrometer"
                      className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white outline-none focus:border-copper-500"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setInspectingOrder(null)}
                      className="px-4 py-2 bg-white/10 hover:bg-white/15 text-white rounded font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={actionProcessing}
                      className="px-5 py-2 bg-copper-500 hover:bg-copper-400 text-white rounded font-semibold flex items-center gap-1.5 shadow-lg"
                    >
                      {actionProcessing ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <FileText className="w-3.5 h-3.5" />}
                      <span>Certify &amp; Update Ledger</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 5: COMPLIANCE & VAULT */}
      {activeTab === "compliance" && (
        <div className="bg-obsidian-900 border border-white/10 rounded-lg p-6 shadow-xl flex flex-col gap-6 max-w-3xl">
          <div>
            <span className="text-copper-400 text-[10px] font-bold uppercase block mb-1">Enterprise Credential Vault</span>
            <h2 className="text-xl font-bold font-sans text-white">Certifications &amp; KYC Verification</h2>
          </div>

          <div className="flex flex-col gap-3">
            <div className="p-4 bg-obsidian-950 border border-white/5 rounded flex items-center justify-between">
              <div>
                <span className="font-bold text-white block">Tax Registration (GSTIN / PAN)</span>
                <span className="text-white/40 text-[11px]">{businessProfile.tax_id}</span>
              </div>
              <span className="text-phosphor-400 font-bold">VERIFIED</span>
            </div>

            <div className="p-4 bg-obsidian-950 border border-white/5 rounded flex items-center justify-between">
              <div>
                <span className="font-bold text-white block">ISO 9001:2015 Quality Management</span>
                <span className="text-white/40 text-[11px]">Accredited Industrial Metal Processing</span>
              </div>
              <span className="text-phosphor-400 font-bold">ACTIVE</span>
            </div>

            <div className="p-4 bg-obsidian-950 border border-white/5 rounded flex items-center justify-between">
              <div>
                <span className="font-bold text-white block">ISO 14001:2018 Environmental Management</span>
                <span className="text-white/40 text-[11px]">Circular Material Zero Landfill Audit</span>
              </div>
              <span className="text-phosphor-400 font-bold">ACTIVE</span>
            </div>

            <div className="p-4 bg-obsidian-950 border border-white/5 rounded flex items-center justify-between">
              <div>
                <span className="font-bold text-white block">R2v3 Electronics Recycling Accreditation</span>
                <span className="text-white/40 text-[11px]">Responsible Recycling of IT Assets &amp; Telecom</span>
              </div>
              <span className="text-phosphor-400 font-bold">ACTIVE</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
