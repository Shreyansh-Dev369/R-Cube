import React, { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star, Building2, UserCheck } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      quote:
        'Recykal has completely modernized how we manage Extended Producer Responsibility (EPR). Their cloud portal provides instant visibility into state-by-state fulfillment, authentic CPCB documentation, and complete audit readiness.',
      author: 'Vikram Sengupta',
      role: 'Head of Sustainable Packaging & ESG',
      company: 'Leading Multi-National FMCG Corporation',
      rating: 5,
    },
    {
      quote:
        'As an industrial recycler, consistent quality scrap was always our biggest headache. The Recykal Marketplace has given us transparent price discovery, verified purity grades, and direct contracts with global consumer brands.',
      author: 'Rajesh Agarwal',
      role: 'Managing Director',
      company: 'EcoPolymer Industries (Gujarat)',
      rating: 5,
    },
    {
      quote:
        'The Char Dham Deposit Refund System (DRS) implemented by Recykal transformed the Kedarnath pilgrimage trail. A 98% bottle return rate in high-altitude conditions was previously unimaginable without their digital QR architecture.',
      author: 'Pooja Bhatt',
      role: 'Nodal Officer — Clean Tourism Initiative',
      company: 'State Eco-Tourism & Waste Management Board',
      rating: 5,
    },
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const t = testimonials[currentIndex];

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs font-bold text-recykal-700 uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full">
              Voices of the Ecosystem
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
              Trusted by Sustainability Leaders & Recyclers
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              aria-label="Previous Testimonial"
              className="w-10 h-10 rounded-full bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next Testimonial"
              className="w-10 h-10 rounded-full bg-recykal-500 text-white hover:bg-recykal-600 flex items-center justify-center transition-colors shadow-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Active Testimonial Card */}
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-xl shadow-slate-200/50 relative overflow-hidden">
          <Quote className="w-16 h-16 text-emerald-100 absolute top-6 right-8 pointer-events-none" />

          <div className="relative z-10 max-w-4xl space-y-6">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(t.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>

            <p className="text-lg sm:text-2xl text-slate-800 font-medium leading-relaxed italic">
              "{t.quote}"
            </p>

            <div className="pt-4 border-t border-slate-100 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-recykal-700 flex items-center justify-center font-bold text-lg">
                {t.author.charAt(0)}
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900">{t.author}</h4>
                <p className="text-xs text-slate-500 font-medium">{t.role}</p>
                <p className="text-xs font-semibold text-recykal-700">{t.company}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
