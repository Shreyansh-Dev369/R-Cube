"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { fetchListings, fetchCategories, Listing, Category } from "@/lib/api";
import { INDUSTRIAL_MATERIAL_CATALOG } from "@/lib/materialImages";
import { MaterialCard } from "@/components/ui/MaterialCard";
import { RFQModal } from "@/components/ui/RFQModal";
import { 
  Search, 
  Filter, 
  SlidersHorizontal, 
  ArrowUpDown, 
  RefreshCw,
  PlusCircle,
  ShieldCheck,
  Building2,
  Layers,
  ArrowRight,
  TrendingUp,
  MapPin,
  Sparkles,
  FileCheck2
} from "lucide-react";

export default function MarketplacePage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedForm, setSelectedForm] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("newest");
  const [onlyAssayed, setOnlyAssayed] = useState(false);

  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [isRFQModalOpen, setIsRFQModalOpen] = useState(false);

  useEffect(() => {
    fetchCategories().then(setCategories);
  }, []);

  const loadListings = async () => {
    setLoading(true);
    const params: Record<string, any> = {};
    if (searchQuery) params.q = searchQuery;
    if (selectedCategory) params.category = selectedCategory;
    if (selectedForm) params.form = selectedForm;
    if (sortBy) params.sort_by = sortBy;

    const data = await fetchListings(params);
    let result = data;
    if (onlyAssayed) {
      result = result.filter((l) => l.has_laboratory_assay);
    }
    setListings(result);
    setLoading(false);
  };

  useEffect(() => {
    loadListings();
  }, [selectedCategory, selectedForm, sortBy, onlyAssayed]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loadListings();
  };

  const handleOpenRFQ = (item: Listing) => {
    setSelectedListing(item);
    setIsRFQModalOpen(true);
  };

  return (
    <div className="w-full min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Marketplace Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 pb-8 border-b border-white/10 gap-6">
        <div>
          <div className="inline-flex items-center gap-2 text-copper-400 font-mono text-xs font-bold uppercase tracking-wider mb-2">
            <span className="w-2 h-2 rounded-full bg-phosphor-400 animate-pulse" />
            <span>LIVE COMMODITY CATALOG · 48 ACTIVE LOTS</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-display font-extrabold uppercase tracking-tight text-white leading-[0.94]">
            MATERIALS MARKETPLACE
          </h1>
          <p className="font-sans text-sm sm:text-base text-white/60 max-w-2xl mt-3 leading-relaxed">
            Secondary industrial raw materials, alloy off-cuts, and circular polymers audited with accredited laboratory assays, digital weighbridge ticketing, and 100% escrow settlement.
          </p>
        </div>

        {/* Top Actions: Buyer / Seller Entry Points */}
        <div className="flex flex-wrap items-center gap-3 shrink-0 font-mono text-xs">
          <Link
            href="/register"
            className="px-5 py-2.5 bg-copper-500 hover:bg-copper-400 text-white font-bold rounded-full transition-all flex items-center gap-2 shadow-lg"
          >
            <PlusCircle className="w-4 h-4" />
            <span>List Materials</span>
          </Link>
          <Link
            href="/buyers"
            className="px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-full transition-all flex items-center gap-2"
          >
            <span>Bespoke Sourcing</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Visual Commodity Gallery Carousel */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3 font-mono text-xs">
          <div className="flex items-center gap-2 text-white/70">
            <span className="w-2 h-2 rounded-full bg-copper-400" />
            <span className="uppercase font-bold tracking-wider">VISUAL COMMODITY DISCOVERY</span>
          </div>
          <span className="text-white/40 text-[11px] hidden sm:inline">
            14 Industrial Material Classes · Instant Filter
          </span>
        </div>

        <div className="flex items-stretch gap-3 overflow-x-auto pb-3 scrollbar-thin">
          {/* All Commodities Card */}
          <button
            onClick={() => setSelectedCategory("")}
            className={`flex flex-col justify-between p-3 min-w-[135px] w-[135px] rounded border transition-all text-left shrink-0 cursor-pointer ${
              selectedCategory === ""
                ? "bg-copper-500/20 border-copper-500 text-white shadow-lg ring-1 ring-copper-500"
                : "bg-[#141820] border-white/10 text-white/70 hover:border-white/25 hover:text-white"
            }`}
          >
            <div className="w-full h-16 bg-[#090A0D] border border-white/10 flex flex-col items-center justify-center mb-2 overflow-hidden rounded-sm">
              <Layers className={`w-6 h-6 mb-1 ${selectedCategory === "" ? "text-copper-400" : "text-white/40"}`} />
              <span className="font-mono text-[9px] text-white/50">ALL COMMODITIES</span>
            </div>
            <div>
              <span className="font-mono text-[9px] text-copper-400 font-bold block uppercase">
                ALL LOTS
              </span>
              <span className="font-sans font-bold text-xs text-white block truncate">
                All Materials
              </span>
              <span className="font-mono text-[10px] text-white/40 block mt-0.5">
                48 Verified Lots
              </span>
            </div>
          </button>

          {/* Individual Categories from Catalog */}
          {(categories.length > 0 ? categories : INDUSTRIAL_MATERIAL_CATALOG).map((cat) => {
            const isSelected = selectedCategory === cat.slug;
            const benchmarkPrice = (cat as any).subcategories?.[0]?.reference_benchmark_price;
            const pricingUnit = (cat as any).subcategories?.[0]?.pricing_unit || "MT";
            const heroImg = (cat as any).heroImage || (cat as any).image_url || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80";

            return (
              <button
                key={cat.slug}
                onClick={() => setSelectedCategory(isSelected ? "" : cat.slug)}
                className={`flex flex-col justify-between p-3 min-w-[155px] w-[155px] rounded border transition-all text-left shrink-0 cursor-pointer group ${
                  isSelected
                    ? "bg-copper-500/20 border-copper-500 text-white shadow-lg ring-1 ring-copper-500"
                    : "bg-[#141820] border-white/10 text-white/70 hover:border-white/25 hover:text-white"
                }`}
              >
                <div className="relative w-full h-16 bg-[#090A0D] overflow-hidden mb-2 rounded-sm border border-white/5">
                  <img
                    src={heroImg}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 filter brightness-90"
                    loading="lazy"
                  />
                  <div className="absolute top-1 left-1 bg-[#090A0D]/80 backdrop-blur-sm px-1.5 py-0.5 text-[9px] font-mono text-white/90 font-bold">
                    {(cat as any).code || "COMM"}
                  </div>
                  {isSelected && (
                    <div className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-copper-400 ring-2 ring-[#090A0D] animate-pulse" />
                  )}
                </div>
                <div>
                  <span className="font-sans font-bold text-xs text-white block truncate group-hover:text-copper-400 transition-colors">
                    {cat.name}
                  </span>
                  {benchmarkPrice ? (
                    <span className="font-mono text-[10px] text-copper-400 font-semibold block mt-0.5">
                      ${Number(benchmarkPrice).toLocaleString()} /{pricingUnit}
                    </span>
                  ) : (
                    <span className="font-mono text-[10px] text-white/40 block mt-0.5">
                      Accredited Lots
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Prominent Search & Filter Architecture */}
      <div className="bg-[#141820] border border-white/15 p-6 rounded-md mb-10 shadow-2xl space-y-5">
        
        {/* Search Bar Row */}
        <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-grow">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by material title, alloy grade (e.g. 6063, 316L), ISRI standard, or facility location..."
              className="w-full bg-[#090A0D] border border-white/10 rounded py-2.5 pl-10 pr-4 text-white placeholder-white/30 text-xs sm:text-sm focus:border-copper-500 outline-none font-sans"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-2.5 bg-copper-500 hover:bg-copper-400 text-white font-mono text-xs font-bold rounded transition-colors shrink-0 cursor-pointer"
          >
            Search Catalog
          </button>
        </form>

        {/* Filter Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10 font-mono text-xs">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
            <span className="text-white/40 text-[11px] mr-1 uppercase">Category:</span>
            <button
              onClick={() => setSelectedCategory("")}
              className={`px-3 py-1 rounded text-xs transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === ""
                  ? "bg-copper-500 text-white font-bold"
                  : "bg-[#090A0D] text-white/70 hover:text-white border border-white/10"
              }`}
            >
              All Lots
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-3 py-1 rounded text-xs transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.slug
                    ? "bg-copper-500 text-white font-bold"
                    : "bg-[#090A0D] text-white/70 hover:text-white border border-white/10"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Right Filters: Sort & Assay Checkbox */}
          <div className="flex items-center gap-4 ml-auto">
            
            <label className="flex items-center gap-2 cursor-pointer text-white/70 hover:text-white text-[11px]">
              <input
                type="checkbox"
                checked={onlyAssayed}
                onChange={(e) => setOnlyAssayed(e.target.checked)}
                className="accent-copper-500"
              />
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-copper-400" />
                <span>Assayed Only</span>
              </span>
            </label>

            <div className="flex items-center gap-2 text-white/70 text-[11px]">
              <ArrowUpDown className="w-3.5 h-3.5 text-white/40" />
              <span>Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#090A0D] border border-white/15 text-white rounded px-2.5 py-1 text-xs focus:border-copper-500 outline-none cursor-pointer"
              >
                <option value="newest">Newest Certified Lots</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="purity">Highest Chemical Purity</option>
              </select>
            </div>

          </div>

        </div>

      </div>

      {/* Catalog Results Grid */}
      {loading ? (
        <div className="py-24 text-center flex flex-col items-center justify-center font-mono">
          <RefreshCw className="w-8 h-8 text-copper-400 animate-spin mb-3" />
          <span className="text-white/70 text-sm">Querying verified material catalog...</span>
          <span className="text-white/40 text-xs mt-1">Verifying cryptographic batch hashes & assays</span>
        </div>
      ) : listings.length === 0 ? (
        <div className="py-20 text-center bg-[#141820] border border-white/10 rounded-md p-8">
          <Layers className="w-12 h-12 text-white/30 mx-auto mb-3" />
          <h3 className="font-sans font-bold text-white text-lg">No material lots matched your criteria</h3>
          <p className="font-sans text-xs text-white/50 max-w-md mx-auto mt-1 mb-6">
            Try adjusting your search terms or selecting a different category.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("");
              setSelectedForm("");
              setOnlyAssayed(false);
              loadListings();
            }}
            className="px-5 py-2.5 bg-copper-500 text-white font-mono text-xs font-bold rounded cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {listings.map((item) => (
            <MaterialCard
              key={item.id}
              listing={item}
              onOpenRFQ={handleOpenRFQ}
            />
          ))}
        </div>
      )}

      {/* Working RFQ Submission Modal */}
      <RFQModal
        listing={selectedListing}
        isOpen={isRFQModalOpen}
        onClose={() => setIsRFQModalOpen(false)}
      />

    </div>
  );
}
