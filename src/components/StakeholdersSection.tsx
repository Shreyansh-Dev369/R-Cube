import React, { useState } from 'react';
import {
  Building2,
  Recycle,
  Users,
  Landmark,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Heart,
  Scale
} from 'lucide-react';

interface StakeholdersSectionProps {
  onOpenDemo: (stakeholder: string) => void;
}

export const StakeholdersSection: React.FC<StakeholdersSectionProps> = ({ onOpenDemo }) => {
  const [activeTab, setActiveTab] = useState<'brands' | 'recyclers' | 'aggregators' | 'governments'>('brands');

  const stakeholders = [
    {
      id: 'brands',
      label: 'Brands & PIBOs',
      icon: Building2,
      headline: 'Statutory EPR Compliance, ESG Excellence & PCR Procurement',
      subheading:
        'Trusted by over 450 leading brands including Coca-Cola, Unilever, Nestlé, and Dabur to eliminate compliance risk and source circular packaging materials.',
      benefits: [
        '100% CPCB compliant digital certificate fulfillment for Plastic, E-Waste & Battery rules',
        'Direct procurement of certified food-grade rPET, rHDPE, and rPP pellets',
        'Traceable ESG and Scope 3 carbon reduction metrics ready for BRSR audit',
        'SKU-level consumer engagement through serialized ReTrace™ QR codes',
        'Zero penalties: algorithmic monitoring of state-by-state fulfillment deadlines',
      ],
      metric: '450+ Enterprise Clients Fulfilling Mandates',
      cta: 'Explore Brand Solutions',
    },
    {
      id: 'recyclers',
      label: 'Certified Recyclers',
      icon: Recycle,
      headline: 'Guaranteed Feedstock Supply & Direct Enterprise Off-Take',
      subheading:
        'Join India’s premier recycler network. Get steady access to sorted, high-purity scrap materials and sell your secondary raw materials to blue-chip manufacturers.',
      benefits: [
        'Continuous raw material supply across 40+ verified scrap grades',
        'Assured purity: pre-inspected batches with low moisture and minimal contamination',
        'Direct contracts with global FMCG converters and plastic processors',
        'Automated GST e-invoices, e-way bills, and fast escrow-secured payment settlements',
        'Assistance in CPCB registration, capacity audits, and credits issuance',
      ],
      metric: '4,500+ Verified Recyclers & Processors Connected',
      cta: 'Join Recycler Network',
    },
    {
      id: 'aggregators',
      label: 'Aggregators & Safai Mitras',
      icon: Users,
      headline: 'Fair Market Pricing, Digital Scales & Financial Dignity',
      subheading:
        'Formalizing India’s informal waste ecosystem. Giving scrap dealers, dry waste operators, and waste pickers the tools to build sustainable green businesses.',
      benefits: [
        'Tamper-proof digital weighbridge scales connected directly to the Recykal App',
        'Instant direct-to-bank UPI payouts without predatory middleman commissions',
        'Financial inclusion: bank account setup, working capital loans, and accidental insurance',
        'Supply chain aggregation: sell larger truckload batches at premium industrial rates',
        'Worker safety training, protective gear, and healthcare wellness camps',
      ],
      metric: '15,000+ Safai Mitras Digitally Empowered',
      cta: 'Learn About Social Inclusion',
    },
    {
      id: 'governments',
      label: 'Governments & Smart Cities',
      icon: Landmark,
      headline: 'Swachh Bharat Integration & Tourist Destination Zero-Waste',
      subheading:
        'Partnering with municipal corporations, state pollution boards, and district administrations to deploy smart circular infrastructure and behavioral change.',
      benefits: [
        'Turnkey Deposit Refund Systems (DRS) for hill stations, pilgrimages, and tourist corridors',
        'Cloud automation of Material Recovery Facilities (MRF) and transfer stations',
        'Real-time municipal waste diversion dashboards with GIS location mapping',
        'Proven behavioral incentives that eliminate single-use bottle and pouch littering',
        'Transparent data reporting aligning with national Clean Air & Circular Economy goals',
      ],
      metric: 'Deployed in 1,200+ Cities & Heritage Hubs',
      cta: 'Partner With Recykal',
    },
  ];

  const current = stakeholders.find((s) => s.id === activeTab) || stakeholders[0];
  const Icon = current.icon;

  return (
    <section id="stakeholders" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-recykal-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Scale className="w-3.5 h-3.5 text-recykal-600" />
            Ecosystem Stakeholders
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Designed for Every Player in the Circular Value Chain
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-3">
            Circularity only works when everyone wins. Discover tailored technology solutions built for your operational realities.
          </p>
        </div>

        {/* Stakeholder Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-10 max-w-4xl mx-auto">
          {stakeholders.map((s) => {
            const SIcon = s.icon;
            const isSelected = activeTab === s.id;
            return (
              <button
                key={s.id}
                id={`stakeholders-${s.id}`}
                onClick={() => setActiveTab(s.id as any)}
                className={`flex items-center justify-center gap-2.5 p-4 rounded-2xl font-bold text-sm transition-all ${
                  isSelected
                    ? 'bg-recykal-forest text-white shadow-lg shadow-recykal-900/20 ring-2 ring-emerald-500'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <SIcon className={`w-4 h-4 ${isSelected ? 'text-emerald-400' : 'text-slate-500'}`} />
                <span>{s.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Box */}
        <div className="bg-gradient-to-br from-emerald-50/50 via-white to-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-recykal-700 bg-white px-3 py-1.5 rounded-full border border-emerald-200 shadow-xs">
                <Icon className="w-4 h-4 text-recykal-600" />
                <span>Tailored for {current.label}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {current.headline}
              </h3>

              <p className="text-slate-600 text-base leading-relaxed">
                {current.subheading}
              </p>

              {/* Value List */}
              <div className="space-y-3 pt-2">
                {current.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-recykal-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700 font-medium">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onOpenDemo(current.label)}
                  className="px-6 py-3.5 text-sm font-bold text-white bg-recykal-500 hover:bg-recykal-600 rounded-full shadow-md shadow-recykal-500/25 transition-all flex items-center gap-2"
                >
                  <span>{current.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <span className="text-xs font-bold text-recykal-800 bg-emerald-100/70 border border-emerald-300 px-3 py-2 rounded-full">
                  {current.metric}
                </span>
              </div>
            </div>

            {/* Right Column: Key Takeaway Visual Card */}
            <div className="lg:col-span-5">
              <div className="bg-recykal-forest rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden border border-recykal-800 shadow-xl">
                <div className="relative z-10 space-y-5">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h4 className="text-xl font-bold text-white">
                    Why {current.label} Choose Recykal
                  </h4>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    By eliminating intermediate markups and opaque paperwork, Recykal establishes a high-trust digital environment where regulatory risks are nullified and real commercial value is unlocked.
                  </p>

                  <div className="pt-4 border-t border-recykal-800/80 space-y-2 text-xs">
                    <div className="flex justify-between text-slate-300">
                      <span>Deployment Timeline:</span>
                      <span className="text-emerald-400 font-bold">&lt; 7 Days Onboarding</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Audit Success Rate:</span>
                      <span className="text-emerald-400 font-bold">100% Guaranteed</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span>Platform Availability:</span>
                      <span className="text-emerald-400 font-bold">Pan-India Support</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
