import React, { useState } from 'react';
import {
  TrendingUp,
  Filter,
  MapPin,
  CheckCircle,
  Truck,
  Leaf,
  ArrowRight,
  Sparkles,
  Info,
  DollarSign,
  PackageCheck
} from 'lucide-react';

interface MaterialItem {
  id: string;
  name: string;
  category: 'plastics' | 'flexibles' | 'paper' | 'ewaste' | 'metals';
  polymerCode: string;
  purity: string;
  pricePerKg: string;
  lotSize: string;
  location: string;
  verifiedRecycler: string;
  carbonSavedPerTon: string;
  badge?: string;
}

interface MarketplaceSimulatorProps {
  onOpenDemo: (itemName?: string) => void;
}

export const MarketplaceSimulator: React.FC<MarketplaceSimulatorProps> = ({ onOpenDemo }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialItem | null>(null);
  const [orderQuantity, setOrderQuantity] = useState<number>(20);
  const [quoteSuccess, setQuoteSuccess] = useState<boolean>(false);

  const materials: MaterialItem[] = [
    {
      id: 'm1',
      name: 'Hot-Washed rPET Flakes (Clear/Blue)',
      category: 'plastics',
      polymerCode: 'PET 1',
      purity: '99.5% Pure Flakes, <50ppm PVC',
      pricePerKg: '₹68 - ₹74 / kg',
      lotSize: '24 MT (1 Truckload)',
      location: 'Vapi, Gujarat',
      verifiedRecycler: 'EcoPlast Industries (CPCB Certified)',
      carbonSavedPerTon: '1.45 Tonnes CO₂',
      badge: 'Food-Grade Ready',
    },
    {
      id: 'm2',
      name: 'Recycled HDPE Blow-Moulding Granules',
      category: 'plastics',
      polymerCode: 'HDPE 2',
      purity: 'High Melt Index (0.3 - 0.7 g/10min)',
      pricePerKg: '₹78 - ₹85 / kg',
      lotSize: '18 MT',
      location: 'Hyderabad, Telangana',
      verifiedRecycler: 'Deccan Circular Polymers',
      carbonSavedPerTon: '1.62 Tonnes CO₂',
      badge: 'Certified PCR',
    },
    {
      id: 'm3',
      name: 'rPP Natural Injection Grade Pellets',
      category: 'plastics',
      polymerCode: 'PP 5',
      purity: 'Pre-filtered, Zero Odour Formulation',
      pricePerKg: '₹82 - ₹89 / kg',
      lotSize: '20 MT',
      location: 'Pune, Maharashtra',
      verifiedRecycler: 'Western Polymer Solutions',
      carbonSavedPerTon: '1.38 Tonnes CO₂',
    },
    {
      id: 'm4',
      name: 'Baled OCC Corrugated Cardboard Scrap',
      category: 'paper',
      polymerCode: 'PAP 20',
      purity: 'Grade A, Moisture < 10%',
      pricePerKg: '₹14 - ₹17 / kg',
      lotSize: '40 MT',
      location: 'Greater Noida, NCR',
      verifiedRecycler: 'Apex Paper Mills Ltd',
      carbonSavedPerTon: '0.95 Tonnes CO₂',
      badge: 'FSC Traceable',
    },
    {
      id: 'm5',
      name: 'High-Purity Aluminium UBC Cans (Shredded)',
      category: 'metals',
      polymerCode: 'ALU 41',
      purity: '98.2% Metal Yield, De-lacquered',
      pricePerKg: '₹142 - ₹155 / kg',
      lotSize: '15 MT',
      location: 'Chennai, Tamil Nadu',
      verifiedRecycler: 'Coromandel Metal Smelters',
      carbonSavedPerTon: '8.40 Tonnes CO₂',
      badge: 'Infinite Recyclability',
    },
    {
      id: 'm6',
      name: 'Printed Circuit Boards (Grade B E-Waste)',
      category: 'ewaste',
      polymerCode: 'PCB-W',
      purity: 'Depopulated Motherboards & Server Cards',
      pricePerKg: '₹340 - ₹410 / kg',
      lotSize: '5 MT',
      location: 'Bengaluru, Karnataka',
      verifiedRecycler: 'GreenTech Asset Recovery',
      carbonSavedPerTon: '4.10 Tonnes CO₂',
      badge: 'RoHS Compliant',
    },
    {
      id: 'm7',
      name: 'Clean LDPE Transparent Film Scrap',
      category: 'flexibles',
      polymerCode: 'LDPE 4',
      purity: '97% Clean Post-Industrial Shrink Wrap',
      pricePerKg: '₹52 - ₹58 / kg',
      lotSize: '22 MT',
      location: 'Ahmedabad, Gujarat',
      verifiedRecycler: 'Shree Sai Polyfilm Aggregators',
      carbonSavedPerTon: '1.20 Tonnes CO₂',
    },
    {
      id: 'm8',
      name: 'Multi-Layer Plastic (MLP) Agglomerate',
      category: 'flexibles',
      polymerCode: 'MLP 7',
      purity: 'Dense Pellets for Road Construction / Fuel',
      pricePerKg: '₹18 - ₹22 / kg',
      lotSize: '30 MT',
      location: 'Jaipur, Rajasthan',
      verifiedRecycler: 'EcoRoads Infrastructure',
      carbonSavedPerTon: '0.80 Tonnes CO₂',
      badge: 'EPR Category III',
    },
  ];

  const filteredMaterials = materials.filter((item) => {
    const matchesCategory =
      selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.polymerCode.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleRequestQuote = (item: MaterialItem) => {
    setSelectedMaterial(item);
    setQuoteSuccess(false);
  };

  const handleConfirmQuote = (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteSuccess(true);
    setTimeout(() => {
      setQuoteSuccess(false);
      setSelectedMaterial(null);
    }, 2800);
  };

  return (
    <section id="marketplace" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-recykal-800 text-xs font-bold uppercase tracking-wider mb-3">
              <TrendingUp className="w-3.5 h-3.5 text-recykal-600" />
              Live Scrap Commerce Engine
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Recykal B2B Marketplace Explorer
            </h2>
            <p className="text-slate-600 text-base mt-2">
              Browse live feedstock and secondary raw materials. Connect directly with vetted sellers, inspect test reports, and lock in transparent pan-India pricing.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500 font-medium">Daily Pan-India Volume:</span>
            <span className="text-sm font-extrabold text-recykal-600 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
              1,500+ MT Trading Today
            </span>
          </div>
        </div>

        {/* Filter Pills & Search */}
        <div className="bg-slate-50 rounded-2xl p-4 mb-8 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 w-full md:w-auto">
            {[
              { id: 'all', label: 'All Materials' },
              { id: 'plastics', label: 'Rigid Plastics' },
              { id: 'flexibles', label: 'Flexibles & Films' },
              { id: 'paper', label: 'Paper & OCC' },
              { id: 'metals', label: 'Metals & UBC' },
              { id: 'ewaste', label: 'E-Waste' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-recykal-500 text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="w-full md:w-72">
            <input
              type="text"
              placeholder="Search grade, location, polymer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-recykal-500 bg-white"
            />
          </div>
        </div>

        {/* Material Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredMaterials.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 hover:border-recykal-400 p-5 shadow-xs hover:shadow-card transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Top Badge & Code */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono font-bold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-md border border-slate-200">
                    {item.polymerCode}
                  </span>
                  {item.badge && (
                    <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-slate-900 group-hover:text-recykal-600 transition-colors leading-snug mb-2">
                  {item.name}
                </h3>

                {/* Purity & Lot */}
                <div className="space-y-1.5 text-xs text-slate-600 mb-4">
                  <div className="flex items-start gap-1.5">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span>{item.purity}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    <span>{item.location}</span>
                  </div>
                </div>

                {/* Seller */}
                <div className="text-[11px] text-slate-500 bg-slate-50 p-2 rounded-lg border border-slate-100 mb-4">
                  <span className="font-semibold text-slate-700">Verified Seller: </span>
                  {item.verifiedRecycler}
                </div>
              </div>

              {/* Bottom Price & Action */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-slate-500 font-medium">Spot Price:</span>
                  <span className="text-base font-extrabold text-slate-900 font-mono">
                    {item.pricePerKg}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[11px] text-emerald-700 font-medium bg-emerald-50/70 px-2 py-1 rounded">
                  <span className="flex items-center gap-1">
                    <Leaf className="w-3 h-3 text-emerald-600" /> Carbon Offset:
                  </span>
                  <span className="font-bold">{item.carbonSavedPerTon}</span>
                </div>

                <button
                  onClick={() => handleRequestQuote(item)}
                  className="w-full py-2.5 text-xs font-bold text-slate-800 hover:text-white bg-slate-100 hover:bg-recykal-500 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <span>Request Spot Quotation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 bg-gradient-to-r from-recykal-forest to-slate-900 rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-lg font-bold text-white flex items-center justify-center md:justify-start gap-2">
              <PackageCheck className="w-5 h-5 text-emerald-400" />
              Need a Custom Secondary Material Grade or Large Contract?
            </h4>
            <p className="text-xs text-slate-300">
              Our commodity desk connects you with verified recyclers across 28 states with guaranteed quality testing.
            </p>
          </div>
          <button
            onClick={() => onOpenDemo('Commodity Desk Sourcing')}
            className="px-6 py-3 text-xs sm:text-sm font-bold text-slate-900 bg-emerald-400 hover:bg-emerald-300 rounded-full transition-all flex-shrink-0 shadow-md"
          >
            Speak to a Material Specialist
          </button>
        </div>
      </div>

      {/* Instant Quotation Drawer / Modal */}
      {selectedMaterial && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-recykal-600 uppercase tracking-wider">
                  B2B Order Enquiry
                </span>
                <h3 className="text-lg font-bold text-slate-900">
                  {selectedMaterial.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedMaterial(null)}
                className="text-slate-400 hover:text-slate-600 text-xl font-bold p-1"
              >
                ✕
              </button>
            </div>

            {quoteSuccess ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-100 text-recykal-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-7 h-7" />
                </div>
                <h4 className="text-base font-bold text-slate-900">
                  Quotation Sent to Recycler!
                </h4>
                <p className="text-xs text-slate-600 max-w-sm mx-auto">
                  The verified seller at {selectedMaterial.location} has received your requirement for {orderQuantity} MT. A commercial invoice and freight estimate has been sent to your work email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleConfirmQuote} className="space-y-4 pt-4">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Purity Grade:</span>
                    <span className="font-semibold text-slate-800">{selectedMaterial.purity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Indicative Price:</span>
                    <span className="font-bold text-recykal-700">{selectedMaterial.pricePerKg}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Estimated Carbon Offset:</span>
                    <span className="font-semibold text-emerald-600">
                      {(parseFloat(selectedMaterial.carbonSavedPerTon) * orderQuantity).toFixed(1)} MT CO₂
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Requirement Volume (Metric Tonnes): {orderQuantity} MT
                  </label>
                  <input
                    type="range"
                    min="5"
                    max="100"
                    step="5"
                    value={orderQuantity}
                    onChange={(e) => setOrderQuantity(Number(e.target.value))}
                    className="w-full accent-recykal-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Company / Mill Name
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Apex Packaging"
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-recykal-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Delivery Pincode
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. 400001"
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-recykal-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Work Email Address
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="procurement@company.com"
                    className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-recykal-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-recykal-500 hover:bg-recykal-600 text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md mt-2"
                >
                  Submit Instant Quotation Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
