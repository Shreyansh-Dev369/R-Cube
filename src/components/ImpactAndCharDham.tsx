import React from 'react';
import {
  Mountain,
  CheckCircle,
  TrendingUp,
  Heart,
  Users,
  Award,
  ArrowRight,
  Globe,
  ShieldCheck,
  Compass
} from 'lucide-react';

interface ImpactProps {
  onOpenDemo: () => void;
}

export const ImpactAndCharDham: React.FC<ImpactProps> = ({ onOpenDemo }) => {
  return (
    <section id="char-dham" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Decorative Blur Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider mb-3">
            <Mountain className="w-3.5 h-3.5 text-emerald-400" />
            Landmark Himalayan Mission
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            How Recykal DRS Saved the Kedarnath & Char Dham Pilgrimage Trail
          </h2>
          <p className="text-slate-300 text-base sm:text-lg mt-3 leading-relaxed">
            Prior to 2022, millions of single-use plastic bottles polluted the sacred high-altitude rivers and fragile valleys of the Himalayas. Recykal’s QR-driven Deposit Refund System reversed the trend, turning plastic waste into a refundable asset.
          </p>
        </div>

        {/* 3 Key Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Card 1 */}
          <div className="bg-slate-800/60 border border-slate-700 rounded-3xl p-6 hover:border-emerald-500/50 transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Mountain className="w-6 h-6" />
            </div>
            <div className="text-3xl font-extrabold text-white font-mono mb-1">
              42+ Metric Tonnes
            </div>
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">
              Plastic Collected at High Altitudes
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Bottles were gathered, sorted, compressed in solar-powered balers, and transported to certified recyclers in the plains.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-slate-800/60 border border-slate-700 rounded-3xl p-6 hover:border-emerald-500/50 transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div className="text-3xl font-extrabold text-white font-mono mb-1">
              98.2% Return Rate
            </div>
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">
              Behavioral Shift in Kedarnath Valley
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              The ₹10 refundable deposit encouraged pilgrims to bring empty containers back down the 16km trek to base deposit booths.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-slate-800/60 border border-slate-700 rounded-3xl p-6 hover:border-emerald-500/50 transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Users className="w-6 h-6" />
            </div>
            <div className="text-3xl font-extrabold text-white font-mono mb-1">
              180+ Local Jobs
            </div>
            <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">
              Mountain Community Empowerment
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Local youths and women were hired and trained as DRS operators, earning direct stipends and operating digital scanner devices.
            </p>
          </div>
        </div>

        {/* Deep Dive Banner with Quotes */}
        <div className="bg-gradient-to-r from-recykal-forest to-slate-950 border border-emerald-500/30 rounded-3xl p-8 sm:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-400" />
                Featured in World Economic Forum & Google Case Studies
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                "A Masterclass in Turning Policy into Digital Behavioral Change"
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                By providing a frictionless digital mechanism where consumers receive their deposit instantly via UPI without needing expensive reverse vending hardware, Recykal established a reproducible blueprint for smart tourism and fragile ecosystems across the globe.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-6 text-xs text-slate-400">
                <span className="flex items-center gap-1.5 text-white">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> Uttarakhand State Govt Recognized
                </span>
                <span className="flex items-center gap-1.5 text-white">
                  <Compass className="w-4 h-4 text-emerald-400" /> Expanding to Mussoorie & Nilgiris
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center">
              <button
                onClick={onOpenDemo}
                className="px-6 py-3.5 bg-recykal-500 hover:bg-recykal-600 text-white font-bold text-sm rounded-full shadow-lg shadow-recykal-500/25 transition-all flex items-center gap-2"
              >
                <span>Deploy DRS in Your Region</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-[11px] text-slate-400 mt-2">
                Turnkey municipal & tourist deployment
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
