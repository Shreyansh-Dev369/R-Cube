import React from 'react';
import {
  TrendingUp,
  Building2,
  Recycle,
  MapPin,
  QrCode,
  HeartHandshake
} from 'lucide-react';

export const StatsCounter: React.FC = () => {
  const stats = [
    {
      label: 'Diverted from Landfills',
      value: '1.24M+',
      unit: 'Metric Tonnes',
      icon: Recycle,
      description: 'Plastic, paper, e-waste, and metal redirected to certified recyclers.',
    },
    {
      label: 'Global Enterprise Brands',
      value: '450+',
      unit: 'Corporates',
      icon: Building2,
      description: 'FMCG, automotive, and tech giants meeting compliance with Recykal.',
    },
    {
      label: 'Aggregators & Recyclers',
      value: '4,500+',
      unit: 'Verified Partners',
      icon: TrendingUp,
      description: 'Pan-India network of certified recyclers and formal scrap processors.',
    },
    {
      label: 'Cities & Pincodes Covered',
      value: '1,200+',
      unit: 'Locations in India',
      icon: MapPin,
      description: 'From metros to high-altitude pilgrimage routes like Kedarnath.',
    },
    {
      label: 'Containers Tracked via DRS',
      value: '350M+',
      unit: 'Packagings Logged',
      icon: QrCode,
      description: 'Unique serialized QR codes powering deposit return schemes.',
    },
    {
      label: 'Safai Mitras Formalized',
      value: '15,000+',
      unit: 'Waste Workers',
      icon: HeartHandshake,
      description: 'Empowered with fair digital scales, bank accounts, and dignity of work.',
    },
  ];

  return (
    <section className="relative -mt-6 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-recykal-forest rounded-3xl p-6 sm:p-10 shadow-2xl border border-recykal-800 text-white relative overflow-hidden">
        {/* Decorative Grid Light */}
        <div className="absolute inset-0 bg-dot-pattern opacity-10 pointer-events-none" />
        <div className="absolute -right-24 -bottom-24 w-80 h-80 rounded-full bg-recykal-500/20 blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-6 border-b border-recykal-800/80 gap-4">
            <div>
              <div className="text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Real Scale, Measurable Results
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Circularity at Industrial Scale
              </h2>
            </div>
            <p className="text-slate-300 text-sm max-w-md">
              Data-backed accountability that transforms regulatory obligations into measurable corporate ESG advantage.
            </p>
          </div>

          {/* Grid of 6 Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-none mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1.5">
                    {stat.unit}
                  </div>
                  <div className="text-xs font-medium text-slate-300 line-clamp-2">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
