import React from 'react';

export const ClientLogos: React.FC = () => {
  const brands = [
    { name: 'Coca-Cola', logo: 'Coca-Cola', tag: 'Beverages' },
    { name: 'Nestlé', logo: 'Nestlé', tag: 'FMCG' },
    { name: 'Unilever', logo: 'Unilever', tag: 'Consumer Goods' },
    { name: 'Dabur', logo: 'Dabur', tag: 'Healthcare' },
    { name: 'Marico', logo: 'Marico', tag: 'Personal Care' },
    { name: 'Tata Consumer', logo: 'Tata Consumer', tag: 'Beverages & Foods' },
    { name: 'Panasonic', logo: 'Panasonic', tag: 'E-Waste EPR' },
    { name: 'Bisleri', logo: 'Bisleri', tag: 'Water & DRS' },
    { name: 'Pidilite', logo: 'Pidilite', tag: 'Chemicals & Adhesives' },
    { name: 'Flipkart', logo: 'Flipkart', tag: 'Packaging Waste' },
    { name: 'Godrej', logo: 'Godrej', tag: 'Consumer Care' },
    { name: 'Pepsico', logo: 'PepsiCo', tag: 'Circular Solutions' },
  ];

  return (
    <section className="py-12 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">
          Powering Circularity & EPR Compliance For 450+ Industry Giants
        </p>

        {/* Brand Grid / Marquee style */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
          {brands.map((brand, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl bg-slate-50/70 hover:bg-emerald-50/50 border border-slate-200/70 hover:border-emerald-200 transition-all duration-200 group"
            >
              <span className="text-base sm:text-lg font-extrabold text-slate-700 group-hover:text-recykal-600 transition-colors tracking-tight">
                {brand.logo}
              </span>
              <span className="text-[10px] text-slate-400 group-hover:text-slate-600 transition-colors font-medium mt-0.5">
                {brand.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
