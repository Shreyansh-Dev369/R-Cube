import React from 'react';
import { Target, Compass, Sparkles, Award, Shield, Users, Globe2, ArrowRight } from 'lucide-react';

interface AboutProps {
  onOpenDemo: () => void;
}

export const AboutRecykal: React.FC<AboutProps> = ({ onOpenDemo }) => {
  return (
    <section id="about-recykal" className="py-20 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Mission Story */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-recykal-800 text-xs font-bold uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5 text-recykal-600" />
              Our Mission & Story
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Pioneering Asia’s Digital Circular Economy
            </h2>

            <p className="text-slate-600 text-base leading-relaxed">
              Founded in Hyderabad, India, Recykal was born from a fundamental realization: the global waste crisis is primarily an information and logistics failure. Millions of tonnes of recyclable plastic, fiber, and metals were ending up in landfills and oceans simply because waste generators, informal scrap collectors, and certified recyclers lacked a unified, transparent operating system.
            </p>

            <p className="text-slate-600 text-base leading-relaxed">
              Today, Recykal is Asia's leading cloud technology platform for the circular economy. We power end-to-end material traceability, B2B scrap commerce, Extended Producer Responsibility (EPR), and Deposit Refund Systems (DRS) across 1,200+ towns and cities.
            </p>

            {/* 3 Value Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-recykal-600 flex items-center justify-center font-bold mb-2">
                  <Globe2 className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 mb-1">
                  Environmental
                </h4>
                <p className="text-[11px] text-slate-500">
                  Over 1.24M+ metric tonnes diverted from fragile water bodies and landfills.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-recykal-600 flex items-center justify-center font-bold mb-2">
                  <Shield className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 mb-1">
                  Economic
                </h4>
                <p className="text-[11px] text-slate-500">
                  Fair price discovery, verified purity testing, and zero middleman leakages.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-recykal-600 flex items-center justify-center font-bold mb-2">
                  <Users className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 mb-1">
                  Social Equity
                </h4>
                <p className="text-[11px] text-slate-500">
                  Formalizing 15,000+ Safai Mitras with direct bank accounts and healthcare.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Infographic Card */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-br from-recykal-forest to-slate-900 text-white rounded-3xl p-8 border border-recykal-800 shadow-2xl relative overflow-hidden">
              <div className="space-y-6 relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    Recykal Leadership & Hubs
                  </span>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-mono">
                    Est. 2017
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="border-b border-white/10 pb-3">
                    <span className="text-xs text-slate-400">Headquarters</span>
                    <div className="text-sm font-bold text-white">
                      Hyderabad, Financial District, India
                    </div>
                  </div>

                  <div className="border-b border-white/10 pb-3">
                    <span className="text-xs text-slate-400">Regional Technology Hubs</span>
                    <div className="text-sm font-bold text-white">
                      New Delhi • Mumbai • Bengaluru • Dehradun
                    </div>
                  </div>

                  <div className="border-b border-white/10 pb-3">
                    <span className="text-xs text-slate-400">Key Institutional Backers</span>
                    <div className="text-sm font-bold text-white">
                      Circulate Capital Ocean Fund • Morgan Stanley Impact • WEF
                    </div>
                  </div>

                  <div>
                    <span className="text-xs text-slate-400">Core Mission Goal 2030</span>
                    <div className="text-base font-extrabold text-emerald-400">
                      5,000,000 MT Recycled & 100,000 Jobs Formalized
                    </div>
                  </div>
                </div>

                <button
                  onClick={onOpenDemo}
                  className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
                >
                  <span>Connect With Our Team</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
