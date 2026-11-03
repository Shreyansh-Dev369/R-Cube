import React, { useState } from 'react';
import {
  ArrowRight,
  ShieldCheck,
  Award,
  ChevronRight,
  TrendingUp,
  RefreshCw,
  Building,
  Truck,
  Factory,
  Boxes,
  CheckCircle2,
  Sparkles,
  Play
} from 'lucide-react';

interface HeroProps {
  onOpenDemo: () => void;
  onExploreMarketplace: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDemo, onExploreMarketplace }) => {
  const [activeStage, setActiveStage] = useState<number>(0);

  const stages = [
    {
      id: 0,
      title: 'Waste Generators',
      subtitle: 'FMCG, Tech Parks & Communities',
      icon: Building,
      desc: 'Corporates, packaging producers, and consumers generate recyclable waste streams logged via Recykal Cloud.',
      metrics: '450+ Enterprise Brands • 1,200+ Cities',
      color: 'from-emerald-500 to-green-600',
    },
    {
      id: 1,
      title: 'Digital Aggregation',
      subtitle: 'Safai Mitras & Scrap Dealers',
      icon: Truck,
      desc: 'Informal collectors and scrap dealers weigh, tag, and receive instant digital payments with zero middleman deductions.',
      metrics: '4,500+ Aggregators • Instant UPI Payouts',
      color: 'from-teal-500 to-emerald-600',
    },
    {
      id: 2,
      title: 'Smart MRF Sorting',
      subtitle: 'Material Recovery Facilities',
      icon: Boxes,
      desc: 'AI-assisted optical inspection and automated baling sort plastic, fiber, e-waste, and metal into certified grades.',
      metrics: '40+ Material Grades • 99.4% Purity Verified',
      color: 'from-cyan-600 to-teal-600',
    },
    {
      id: 3,
      title: 'Certified Recyclers',
      subtitle: 'Secondary Raw Materials (rPET / rPP)',
      icon: Factory,
      desc: 'Pre-processed recyclates convert into high-grade PCR granules, creating bottle-to-bottle closed circular loops.',
      metrics: '1.24M+ MT Diverted from Landfills',
      color: 'from-green-600 to-emerald-700',
    },
  ];

  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 bg-gradient-to-b from-recykal-mint/30 via-white to-slate-50 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-emerald-100/40 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-0 -ml-20 w-80 h-80 rounded-full bg-recykal-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Hero Text Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Top Innovation Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-300 text-recykal-800 text-xs sm:text-sm font-semibold shadow-xs">
              <span className="w-2 h-2 rounded-full bg-recykal-500 animate-ping" />
              <span>Asia's Largest Circular Economy Platform</span>
              <Award className="w-4 h-4 text-emerald-600 ml-0.5" />
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
              Transforming Waste into Value with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-recykal-600 to-emerald-500">
                Intelligent Circular Tech
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-slate-600 leading-relaxed font-normal max-w-2xl">
              Powering the circular economy through Asia’s most comprehensive cloud ecosystem. Connecting brands, recyclers, and waste aggregators through our{' '}
              <strong className="text-slate-900 font-semibold">B2B Marketplace</strong>,{' '}
              <strong className="text-slate-900 font-semibold">EPR Compliance Suite</strong>, and{' '}
              <strong className="text-slate-900 font-semibold">Deposit Refund Systems (DRS)</strong>.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                onClick={onOpenDemo}
                className="px-6 py-3.5 text-base font-bold text-white bg-recykal-500 hover:bg-recykal-600 rounded-full shadow-lg shadow-recykal-500/25 hover:shadow-recykal-500/40 hover:-translate-y-0.5 transition-all flex items-center gap-2 group"
              >
                <span>Request Platform Demo</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreMarketplace}
                className="px-6 py-3.5 text-base font-bold text-slate-700 hover:text-recykal-700 bg-white hover:bg-emerald-50/50 border border-slate-300 hover:border-recykal-400 rounded-full transition-all shadow-xs flex items-center gap-2"
              >
                <span>Explore Marketplace</span>
                <TrendingUp className="w-4 h-4 text-recykal-600" />
              </button>

              <a
                href="#epr-calculator"
                className="px-5 py-3.5 text-sm font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 transition-colors underline underline-offset-4 decoration-emerald-300 hover:decoration-recykal-500"
              >
                Calculate EPR Targets
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>

            {/* Trust Markers Bar */}
            <div className="pt-6 border-t border-slate-200/80">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Recognized & Trusted Globally By
              </p>
              <div className="flex flex-wrap items-center gap-6 sm:gap-8 opacity-80">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                    W
                  </div>
                  <span className="text-xs font-bold text-slate-700">WEF Tech Pioneer</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                    G
                  </div>
                  <span className="text-xs font-bold text-slate-700">Google for Startups</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-emerald-700 text-white flex items-center justify-center font-bold text-xs">
                    C
                  </div>
                  <span className="text-xs font-bold text-slate-700">Circulate Capital</span>
                </div>

                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-recykal-600" />
                  <span className="text-xs font-bold text-slate-700">CPCB Registered Portal</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Circular Value Engine */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-xl shadow-slate-200/60 border border-slate-200 relative">
              {/* Header inside card */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-recykal-700 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Interactive Architecture
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    Recykal Circular Ecosystem
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-full border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  Live Sync
                </span>
              </div>

              {/* 4 Clickable Workflow Nodes */}
              <div className="grid grid-cols-2 gap-2.5 my-4">
                {stages.map((stage) => {
                  const Icon = stage.icon;
                  const isActive = activeStage === stage.id;
                  return (
                    <button
                      key={stage.id}
                      onClick={() => setActiveStage(stage.id)}
                      className={`text-left p-3 rounded-2xl border transition-all text-xs ${
                        isActive
                          ? 'bg-recykal-50 border-recykal-500 ring-2 ring-recykal-500/20 shadow-sm'
                          : 'bg-slate-50/70 border-slate-200 hover:bg-slate-100/70'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <div
                          className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                            isActive
                              ? 'bg-recykal-500 text-white'
                              : 'bg-white text-slate-600 border border-slate-200'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="font-bold text-slate-900 truncate">
                          {stage.title}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 line-clamp-1">
                        {stage.subtitle}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Stage Details Banner */}
              <div className="bg-gradient-to-br from-slate-900 to-recykal-dark text-white rounded-2xl p-4.5 sm:p-5 relative overflow-hidden">
                <div className="relative z-10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold tracking-wider uppercase text-emerald-400 flex items-center gap-1">
                      <RefreshCw className="w-3 h-3 animate-spin" />
                      Stage {stages[activeStage].id + 1} of 4: Active Loop
                    </span>
                    <span className="text-xs bg-emerald-500/20 border border-emerald-400/30 px-2 py-0.5 rounded text-emerald-300 font-mono">
                      100% Traceable
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-white flex items-center gap-2">
                    {stages[activeStage].title}
                  </h4>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {stages[activeStage].desc}
                  </p>

                  <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="text-emerald-300 font-medium">Impact Marker:</span>
                    <span className="font-semibold text-white">
                      {stages[activeStage].metrics}
                    </span>
                  </div>
                </div>
              </div>

              {/* Live Scrap Stream Ticker */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1.5 text-slate-700 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  E-Way Bills & GST Invoicing Automated
                </span>
                <a
                  href="#marketplace"
                  className="text-recykal-600 font-bold hover:underline"
                >
                  View Material Flow →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
