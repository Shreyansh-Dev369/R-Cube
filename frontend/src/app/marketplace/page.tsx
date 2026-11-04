"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { fetchListings, fetchCategories, Listing, Category } from "@/lib/api";
import { INDUSTRIAL_MATERIAL_CATALOG, getCategoryFallbackImage } from "@/lib/materialImages";
import { MaterialCard } from "@/components/ui/MaterialCard";
import { RFQModal } from "@/components/ui/RFQModal";
import { 
  Search, 
  ArrowUpDown, 
  RefreshCw,
  PlusCircle,
  ShieldCheck,
  Layers, 
  ArrowRight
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
    <div className="w-full min-h-screen bg-[#F3F0E8] text-[#181B19] pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Marketplace Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 pb-8 border-b border-[#E2DDD1] gap-6">
        <div>
          <div className="inline-flex items-center gap-2 text-[#183D30] font-mono text-xs font-bold uppercase tracking-wider mb-2.5">
            <span className="w-2 h-2 rounded-full bg-[#183D30] animate-pulse" />
            <span>LIVE COMMODITY CATALOG · 48 ACTIVE LOTS</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-display font-extrabold uppercase tracking-tight text-[#181B19] leading-[0.94]">
            MATERIALS MARKETPLACE
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#6E706A] max-w-2xl mt-3 leading-relaxed">
            Secondary industrial raw materials, alloy off-cuts, and circular polymers audited with accredited laboratory assays, digital weighbridge ticketing, and 100% escrow settlement.
          </p>
        </div>

        {/* Top Actions: Buyer / Seller Entry Points */}
        <div className="flex flex-wrap items-center gap-3 shrink-0 font-mono text-xs">
          <Link
            href="/register"
            className="px-5 py-2.5 bg-[#D47C5C] hover:bg-[#E08B6D] text-white font-bold rounded-full transition-all flex items-center gap-2 shadow-sm hover:shadow active:scale-95"
          >
            <PlusCircle className="w-4 h-4" />
            <span>List Materials</span>
          </Link>
          <Link
            href="/buyers"
            className="px-5 py-2.5 bg-[#FBFAF6] hover:bg-white border border-[#E2DDD1] text-[#181B19] font-semibold rounded-full transition-all flex items-center gap-2 shadow-sm"
          >
            <span>Bespoke Sourcing</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#D47C5C]" />
          </Link>
        </div>
      </div>

      {/* Visual Commodity Gallery Carousel */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3 font-mono text-xs">
          <div className="flex items-center gap-2 text-[#181B19]">
            <span className="w-2 h-2 rounded-full bg-[#D47C5C]" />
            <span className="uppercase font-bold tracking-wider">VISUAL COMMODITY DISCOVERY</span>
          </div>
          <span className="text-[#6E706A] text-[11px] hidden sm:inline">
            14 Industrial Material Classes · Instant Filter
          </span>
        </div>

        <div className="flex items-stretch gap-3 overflow-x-auto pb-3 scrollbar-thin">
          {/* All Commodities Card */}
          <button
            onClick={() => setSelectedCategory("")}
            className={`flex flex-col justify-between p-3 min-w-[140px] w-[140px] rounded-[16px] border transition-all text-left shrink-0 cursor-pointer ${
              selectedCategory === ""
                ? "bg-[#E9E5DA] border-[#D47C5C] text-[#181B19] shadow-md ring-2 ring-[#D47C5C]/30"
                : "bg-[#FBFAF6] border-[#E2DDD1] text-[#6E706A] hover:border-[#D47C5C]/50 hover:text-[#181B19] shadow-sm"
            }`}
          >
            <div className="w-full h-16 bg-[#F3F0E8] border border-[#E2DDD1] flex flex-col items-center justify-center mb-2 overflow-hidden rounded-[10px]">
              <Layers className={`w-6 h-6 mb-1 ${selectedCategory === "" ? "text-[#D47C5C]" : "text-[#6E706A]"}`} />
              <span className="font-mono text-[9px] text-[#6E706A] font-semibold">ALL COMMODITIES</span>
            </div>
            <div>
              <span className="font-mono text-[9px] text-[#D47C5C] font-bold block uppercase">
                ALL LOTS
              </span>
              <span className="font-sans font-bold text-xs text-[#181B19] block truncate">
                All Materials
              </span>
              <span className="font-mono text-[10px] text-[#6E706A] block mt-0.5">
                48 Verified Lots
              </span>
            </div>
          </button>

          {/* Individual Categories from Catalog */}
          {(categories.length > 0 ? categories : INDUSTRIAL_MATERIAL_CATALOG).map((cat) => {
            const isSelected = selectedCategory === cat.slug;
            const benchmarkPrice = (cat as any).subcategories?.[0]?.reference_benchmark_price;
            const pricingUnit = (cat as any).subcategories?.[0]?.pricing_unit || "MT";
            const heroImg = getCategoryFallbackImage(cat.slug) || (cat as any).heroImage || (cat as any).image_url || INDUSTRIAL_MATERIAL_CATALOG[0].heroImage;

            return (
              <button
                key={cat.slug}
                onClick={() => setSelectedCategory(isSelected ? "" : cat.slug)}
                className={`flex flex-col justify-between p-3 min-w-[160px] w-[160px] rounded-[16px] border transition-all text-left shrink-0 cursor-pointer group ${
                  isSelected
                    ? "bg-[#E9E5DA] border-[#D47C5C] text-[#181B19] shadow-md ring-2 ring-[#D47C5C]/30"
                    : "bg-[#FBFAF6] border-[#E2DDD1] text-[#6E706A] hover:border-[#D47C5C]/50 hover:text-[#181B19] shadow-sm"
                }`}
              >
                <div className="relative w-full h-16 bg-[#F3F0E8] overflow-hidden mb-2 rounded-[10px] border border-[#E2DDD1]">
                  <img
                    src={heroImg}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-1 left-1 bg-[#131715]/85 backdrop-blur-sm px-1.5 py-0.5 text-[9px] font-mono text-white font-bold rounded">
                    {(cat as any).code || "COMM"}
                  </div>
                  {isSelected && (
                    <div className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-[#D47C5C] ring-2 ring-white animate-pulse" />
                  )}
                </div>
                <div>
                  <span className="font-sans font-bold text-xs text-[#181B19] block truncate group-hover:text-[#D47C5C] transition-colors">
                    {cat.name}
                  </span>
                  {benchmarkPrice ? (
                    <span className="font-mono text-[10px] text-[#D47C5C] font-semibold block mt-0.5 tabular-nums">
                      ${Number(benchmarkPrice).toLocaleString()} /{pricingUnit}
                    </span>
                  ) : (
                    <span className="font-mono text-[10px] text-[#6E706A] block mt-0.5">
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
      <div className="bg-[#FBFAF6] border border-[#E2DDD1] p-6 rounded-[20px] mb-10 shadow-warm space-y-5">
        
        {/* Search Bar Row */}
        <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-grow">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6E706A]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by material title, alloy grade (e.g. 6063, 316L), ISRI standard, or facility location..."
              className="w-full bg-white border border-[#E2DDD1] rounded-full py-2.5 pl-10 pr-4 text-[#181B19] placeholder-[#6E706A]/60 text-xs sm:text-sm focus:border-[#D47C5C] focus:ring-1 focus:ring-[#D47C5C] outline-none font-sans shadow-sm"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-2.5 bg-[#D47C5C] hover:bg-[#E08B6D] text-white font-mono text-xs font-bold rounded-full transition-colors shrink-0 cursor-pointer shadow-sm active:scale-95"
          >
            Search Catalog
          </button>
        </form>

        {/* Filter Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E2DDD1] font-mono text-xs">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
            <span className="text-[#6E706A] text-[11px] mr-1 uppercase font-semibold">Category:</span>
            <button
              onClick={() => setSelectedCategory("")}
              className={`px-3 py-1.5 rounded-full text-xs transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === ""
                  ? "bg-[#181B19] text-white font-bold shadow-sm"
                  : "bg-white text-[#6E706A] hover:text-[#181B19] border border-[#E2DDD1]"
              }`}
            >
              All Lots
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`px-3 py-1.5 rounded-full text-xs transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.slug
                    ? "bg-[#181B19] text-white font-bold shadow-sm"
                    : "bg-white text-[#6E706A] hover:text-[#181B19] border border-[#E2DDD1]"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Right Filters: Sort & Assay Checkbox */}
          <div className="flex items-center gap-4 ml-auto">
            
            <label className="flex items-center gap-2 cursor-pointer text-[#6E706A] hover:text-[#181B19] text-[11px] select-none font-medium">
              <input
                type="checkbox"
                checked={onlyAssayed}
                onChange={(e) => setOnlyAssayed(e.target.checked)}
                className="accent-[#D47C5C] w-3.5 h-3.5 rounded"
              />
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#183D30]" />
                <span>Assayed Only</span>
              </span>
            </label>

            <div className="flex items-center gap-2 text-[#6E706A] text-[11px]">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#6E706A]" />
              <span>Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white border border-[#E2DDD1] text-[#181B19] rounded-full px-3 py-1 text-xs focus:border-[#D47C5C] outline-none cursor-pointer shadow-sm"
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
          <RefreshCw className="w-8 h-8 text-[#D47C5C] animate-spin mb-3" />
          <span className="text-[#181B19] text-sm font-semibold">Querying verified material catalog...</span>
          <span className="text-[#6E706A] text-xs mt-1">Verifying cryptographic batch hashes & assays</span>
        </div>
      ) : listings.length === 0 ? (
        <div className="py-20 text-center bg-[#FBFAF6] border border-[#E2DDD1] rounded-[20px] p-8 shadow-warm">
          <Layers className="w-12 h-12 text-[#6E706A] mx-auto mb-3" />
          <h3 className="font-sans font-bold text-[#181B19] text-lg">No material lots matched your criteria</h3>
          <p className="font-sans text-xs text-[#6E706A] max-w-md mx-auto mt-1 mb-6">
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
            className="px-5 py-2.5 bg-[#D47C5C] hover:bg-[#E08B6D] text-white font-mono text-xs font-bold rounded-full cursor-pointer shadow-sm"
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
              variant="light"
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
