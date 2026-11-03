import React from 'react';
import {
  Heart,
  ShieldCheck,
  CreditCard,
  Scale,
  Sparkles,
  CheckCircle2,
  Users
} from 'lucide-react';

export const SocialImpact: React.FC = () => {
  const pillars = [
    {
      title: 'Digital Weighing Integrity',
      icon: Scale,
      desc: 'Smart Bluetooth weigh scales log exact scrap weights directly into the Recykal Cloud app, preventing middleman deductions and fraud.',
    },
    {
      title: 'Direct Bank Transfers (Jan Dhan)',
      icon: CreditCard,
      desc: 'Immediate UPI and bank account payouts ensure waste pickers receive 100% of their earnings without cash delays or cuts.',
    },
    {
      title: 'Healthcare & Protective Gear',
      icon: ShieldCheck,
      desc: 'Distribution of heavy-duty safety gloves, boots, high-visibility jackets, plus regular medical health checkup camps.',
    },
    {
      title: 'Formal Dignity & Identity Cards',
      icon: Users,
      desc: 'Issuing verifiable digital identity credentials, elevating informal scrap collectors into recognized municipal green champions.',
    },
  ];

  return (
    <section id="impact" className="py-20 bg-emerald-50/40 border-b border-emerald-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-recykal-800 text-xs font-bold uppercase tracking-wider">
              <Heart className="w-3.5 h-3.5 text-recykal-600" />
              Social Inclusion & ESG
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Empowering the Unsung Heroes: Formalizing 15,000+ Safai Mitras
            </h2>

            <p className="text-slate-600 text-base leading-relaxed">
              India's circular economy stands on the shoulders of millions of informal waste workers. Recykal bridges the informal-formal divide by bringing transparency, financial inclusion, and dignity of labor to every aggregator and waste collector.
            </p>

            <div className="bg-white p-5 rounded-2xl border border-emerald-200/80 shadow-xs space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Inclusive Economic Growth</span>
                <span className="font-bold text-recykal-600">35% Income Surge</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-recykal-500 h-full w-[85%] rounded-full" />
              </div>
              <p className="text-[11px] text-slate-500 pt-1">
                Safai Mitras report an average 35% rise in take-home income through accurate digital scales and direct mill procurement.
              </p>
            </div>
          </div>

          {/* Right Column: 4 Inclusion Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-2xl border border-slate-200/80 hover:border-emerald-300 shadow-xs hover:shadow-card transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-recykal-600 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
