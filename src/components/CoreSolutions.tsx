import React, { useState } from 'react';
import {
  TrendingUp,
  ShieldCheck,
  QrCode,
  Layers,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  BarChart3,
  FileText,
  Smartphone,
  Truck,
  RotateCcw,
  Zap,
  Lock,
  ChevronRight
} from 'lucide-react';

interface CoreSolutionsProps {
  onOpenDemo: (solutionName?: string) => void;
  onExploreMarketplace: () => void;
}

export const CoreSolutions: React.FC<CoreSolutionsProps> = ({
  onOpenDemo,
  onExploreMarketplace,
}) => {
  const [activeTab, setActiveTab] = useState<'marketplace' | 'epr' | 'drs' | 'retrace'>('marketplace');

  const tabs = [
    {
      id: 'marketplace',
      label: 'Recykal Marketplace',
      tag: 'B2B Scrap Commerce',
      icon: TrendingUp,
      title: 'Asia’s Largest B2B Digital Waste Commerce Hub',
      badge: 'w-Commerce Platform',
      description:
        'Bridge the gap between waste generators, informal aggregators, and certified recyclers. Trade secondary raw materials, industrial scrap, and post-consumer recyclates with transparent pricing and full GST compliance.',
      features: [
        'Live dynamic price discovery across 40+ material grades',
        'Verified recycler network with audited processing capacities',
        'End-to-end logistics coordination with automated E-Way bills',
        'Secured escrow & milestone-based digital payments',
        'Secondary raw materials catalog (rPET flakes, rHDPE, rPP pellets)',
      ],
      stats: [
        { label: 'Active Monthly Tonnage', value: '45,000+ MT' },
        { label: 'Verified Sellers & Buyers', value: '4,500+' },
        { label: 'Material Purity Verification', value: '99.4%' },
      ],
      ctaText: 'Explore Live Marketplace',
      ctaAction: 'marketplace',
    },
    {
      id: 'epr',
      label: 'Sustainability Suite',
      tag: 'EPR & Compliance',
      icon: ShieldCheck,
      title: 'End-to-End Extended Producer Responsibility (EPR) Cloud',
      badge: 'CPCB & SPCB Compliant',
      description:
        'Help Producers, Importers, and Brand Owners (PIBOs) effortlessly fulfill statutory recycling targets. Manage Plastic, E-Waste, Battery, and Tyre waste rules with tamper-proof digital certificates.',
      features: [
        'Automated quota liability calculators per Central Pollution Control Board (CPCB) rules',
        '100% audit-proof digital credit documentation & invoice reconciliation',
        'State-wise fulfillment tracking across Category I, II, III, and IV plastics',
        'Zero regulatory penalties with real-time deadline alert matrix',
        'Seamless integration with corporate ESG and GRI reporting standards',
      ],
      stats: [
        { label: 'CPCB Compliance Rate', value: '100%' },
        { label: 'Brands Supported', value: '450+' },
        { label: 'Audit Inquiries Defended', value: '1,200+' },
      ],
      ctaText: 'Calculate Your EPR Quotas',
      ctaAction: 'epr',
    },
    {
      id: 'drs',
      label: 'Deposit Refund System',
      tag: 'Digital DRS & Smart Kiosks',
      icon: QrCode,
      title: 'Next-Gen Smartphone-Compatible Deposit Return Scheme',
      badge: 'Behavioral Change Engine',
      description:
        'Pioneering software-first DRS that incentivizes consumers to return post-consumer packaging like PET bottles and aluminium cans. Driving return rates above 98% in tourist hotspots, smart cities, and hill stations.',
      features: [
        'Unique serialized GS1 digital QR codes on each packaging unit',
        'Zero heavy hardware dependency: works with smartphones & smart kiosks',
        'Instant consumer UPI or digital wallet refunds upon container return',
        'Real-time fraud prevention engine stops duplicate scans & claims',
        'Deployed successfully in Char Dham (Kedarnath / Badrinath) & Mussoorie',
      ],
      stats: [
        { label: 'Container Return Rate', value: '98%' },
        { label: 'Pilgrimage Plastic Diverted', value: '40+ MT' },
        { label: 'Direct Citizen Payouts', value: '₹2.8 Cr+' },
      ],
      ctaText: 'See DRS Case Study',
      ctaAction: 'drs',
    },
    {
      id: 'retrace',
      label: 'ReTrace™ Platform',
      tag: 'SKU Serialization',
      icon: Layers,
      title: 'SKU-Level Packaging Serialization & Digital Material Passports',
      badge: 'Traceability & Verification',
      description:
        'Empower consumers and brand owners with cradle-to-cradle transparency. Trace every package from initial resin extrusion to post-consumer recovery and recycling into new PCR packaging.',
      features: [
        'Dynamic Unique Serial Identifier (USI) codes printed at production line speeds',
        'Consumer scan engagement: shows carbon footprint and recycling centers nearby',
        'Batch-level PCR (Post-Consumer Recycled) content verification',
        'Blockchain-anchored verifiable proof for green claims & ESG audits',
        'Anti-counterfeit and supply chain leak prevention',
      ],
      stats: [
        { label: 'Serialized Packs Tracked', value: '350M+' },
        { label: 'Consumer Engagement Rate', value: '34%' },
        { label: 'Brand Trust Score', value: '9.8 / 10' },
      ],
      ctaText: 'Request ReTrace Demo',
      ctaAction: 'retrace',
    },
  ];

  const currentTab = tabs.find((t) => t.id === activeTab) || tabs[0];
  const TabIcon = currentTab.icon;

  return (
    <section id="solutions" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-recykal-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-recykal-600" />
            Comprehensive Platform Stack
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            One Integrated Platform for Every Circular Economy Need
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-3">
            From trading scrap materials to meeting CPCB regulations and driving consumer packaging returns, Recykal powers the complete circular lifecycle.
          </p>
        </div>

        {/* Tab Selection Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2.5 px-4 sm:px-6 py-3 rounded-2xl text-sm font-bold transition-all ${
                  isSelected
                    ? 'bg-recykal-forest text-white shadow-lg shadow-recykal-900/20 scale-[1.02]'
                    : 'bg-white text-slate-700 hover:text-slate-900 hover:bg-slate-100/80 border border-slate-200'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center ${
                    isSelected ? 'bg-recykal-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    isSelected
                      ? 'bg-recykal-500/30 text-emerald-300'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {tab.tag}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Solution Showcase Card */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xl shadow-slate-200/50">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Solution Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold bg-emerald-100 text-recykal-800 px-3 py-1 rounded-full uppercase tracking-wider">
                  {currentTab.badge}
                </span>
                <span className="text-xs text-slate-500 font-medium">Enterprise Ready</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {currentTab.title}
              </h3>

              <p className="text-slate-600 text-base leading-relaxed">
                {currentTab.description}
              </p>

              {/* Feature Checklist */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Key Capabilities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {currentTab.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-recykal-500 flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-slate-700 font-medium leading-tight">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-100">
                <button
                  onClick={() => {
                    if (currentTab.ctaAction === 'marketplace') {
                      onExploreMarketplace();
                    } else if (currentTab.ctaAction === 'epr') {
                      const el = document.getElementById('epr-calculator');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    } else if (currentTab.ctaAction === 'drs') {
                      const el = document.getElementById('char-dham');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      onOpenDemo(currentTab.label);
                    }
                  }}
                  className="px-6 py-3 text-sm font-bold text-white bg-recykal-500 hover:bg-recykal-600 rounded-full shadow-md shadow-recykal-500/20 hover:shadow-recykal-500/35 transition-all flex items-center gap-2 group"
                >
                  <span>{currentTab.ctaText}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => onOpenDemo(currentTab.label)}
                  className="px-5 py-3 text-sm font-semibold text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300 rounded-full transition-colors"
                >
                  Schedule Solution Walkthrough
                </button>
              </div>
            </div>

            {/* Right Column: Visual Dashboard / Metrics */}
            <div className="lg:col-span-5">
              <div className="bg-slate-900 text-white rounded-3xl p-6 relative overflow-hidden border border-slate-800">
                {/* Header inside card */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500 text-white flex items-center justify-center">
                      <TabIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">{currentTab.label}</div>
                      <div className="text-[11px] text-emerald-400 font-mono">Status: Production Live</div>
                    </div>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                </div>

                {/* 3 Metrics Cards */}
                <div className="space-y-4 mb-6">
                  {currentTab.stats.map((s, idx) => (
                    <div
                      key={idx}
                      className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between"
                    >
                      <span className="text-xs text-slate-300 font-medium">{s.label}</span>
                      <span className="text-xl font-extrabold text-emerald-400 font-mono">
                        {s.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Interactive Status Footer */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-emerald-400" />
                    CPCB API v2.4 Encrypted
                  </span>
                  <span className="text-emerald-400 font-semibold">99.98% Uptime</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
