import React from 'react';
import { Award, Trophy, Star, ShieldCheck, Globe } from 'lucide-react';

export const AwardsAndPartners: React.FC = () => {
  const awards = [
    {
      title: 'Technology Pioneer',
      issuer: 'World Economic Forum',
      year: 'WEF 2022',
      desc: 'Selected among the world’s most innovative scale-ups transforming global circular supply chains.',
      icon: Globe,
    },
    {
      title: 'Digital India Platinum Award',
      issuer: 'Ministry of Electronics & IT',
      year: 'Govt of India',
      desc: 'Recognized for pioneering digital governance in waste commerce and DRS nationwide.',
      icon: Trophy,
    },
    {
      title: 'Google for Startups Accelerator',
      issuer: 'Google',
      year: 'Circular Economy',
      desc: 'Collaborated on AI computer-vision algorithms to classify complex plastic polymers in real time.',
      icon: Star,
    },
    {
      title: 'Impact Capital Backed',
      issuer: 'Circulate Capital Ocean Fund',
      year: 'Global Investor',
      desc: 'Institutional backing to prevent ocean-bound plastics and scale circular infrastructure across Asia.',
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="py-16 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-recykal-700 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Global Recognition
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
            Validated by Global Leaders & Governments
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {awards.map((award, i) => {
            const Icon = award.icon;
            return (
              <div
                key={i}
                className="p-6 rounded-2xl bg-slate-50/70 border border-slate-200 hover:border-emerald-300 transition-all hover:shadow-card group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white text-recykal-600 border border-slate-200 flex items-center justify-center group-hover:bg-recykal-500 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                    {award.year}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 mb-0.5">
                  {award.title}
                </h3>
                <div className="text-xs font-semibold text-recykal-700 mb-2">
                  {award.issuer}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {award.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
