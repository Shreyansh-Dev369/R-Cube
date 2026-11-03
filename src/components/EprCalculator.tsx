import React, { useState } from 'react';
import {
  ShieldCheck,
  Calculator,
  Download,
  CheckCircle2,
  AlertCircle,
  Leaf,
  Trees,
  CloudRain,
  Building,
  HelpCircle,
  ArrowRight
} from 'lucide-react';

interface EprCalculatorProps {
  onOpenDemo: (notes?: string) => void;
}

export const EprCalculator: React.FC<EprCalculatorProps> = ({ onOpenDemo }) => {
  const [wasteType, setWasteType] = useState<string>('cat1');
  const [annualTonnage, setAnnualTonnage] = useState<number>(350);
  const [financialYear, setFinancialYear] = useState<string>('2025-26');
  const [isCalculated, setIsCalculated] = useState<boolean>(true);

  // Compliance rules based on CPCB guidelines
  const getComplianceFactors = () => {
    switch (wasteType) {
      case 'cat1': // Rigid Plastic
        return {
          name: 'Category I: Rigid Plastic Packaging',
          targetRate: financialYear === '2024-25' ? 0.70 : financialYear === '2025-26' ? 0.80 : 1.00,
          pcrMandate: financialYear === '2024-25' ? 0.30 : 0.50,
          co2Factor: 1.55,
          treesFactor: 24,
          landfillFactor: 3.2,
          notes: 'High recycling potential. Mandatory 50% PCR content enforcement kicks in next fiscal.',
        };
      case 'cat2': // Flexible Plastic
        return {
          name: 'Category II: Flexible Plastic Packaging',
          targetRate: financialYear === '2024-25' ? 0.70 : financialYear === '2025-26' ? 0.80 : 0.90,
          pcrMandate: 0.20,
          co2Factor: 1.25,
          treesFactor: 18,
          landfillFactor: 4.8,
          notes: 'Requires specialized collection tie-ups with verified mechanical recyclers.',
        };
      case 'cat3': // Multi-Layered Plastic
        return {
          name: 'Category III: Multi-Layered Plastic (MLP)',
          targetRate: financialYear === '2024-25' ? 0.60 : financialYear === '2025-26' ? 0.70 : 0.85,
          pcrMandate: 0.10,
          co2Factor: 0.95,
          treesFactor: 14,
          landfillFactor: 5.1,
          notes: 'Can be channeled to cement co-processing or waste-to-oil pyrolytic plants.',
        };
      case 'ewaste': // E-Waste
        return {
          name: 'E-Waste (IT, Consumer Electronics)',
          targetRate: financialYear === '2024-25' ? 0.70 : 0.80,
          pcrMandate: 0.0,
          co2Factor: 3.80,
          treesFactor: 45,
          landfillFactor: 2.1,
          notes: 'Covered under E-Waste Management Rules with strict precious metals recovery audit.',
        };
      default:
        return {
          name: 'Rigid Plastics',
          targetRate: 0.8,
          pcrMandate: 0.3,
          co2Factor: 1.4,
          treesFactor: 20,
          landfillFactor: 3.0,
          notes: 'General plastic waste streams.',
        };
    }
  };

  const factors = getComplianceFactors();
  const mandatoryRecyclingTarget = Math.round(annualTonnage * factors.targetRate);
  const pcrRequirement = Math.round(annualTonnage * factors.pcrMandate);
  const co2Avoided = Math.round(mandatoryRecyclingTarget * factors.co2Factor);
  const treesSaved = Math.round(mandatoryRecyclingTarget * factors.treesFactor);
  const landfillSaved = Math.round(mandatoryRecyclingTarget * factors.landfillFactor);

  return (
    <section id="epr-calculator" className="py-20 bg-emerald-900/10 border-y border-emerald-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-recykal-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5 text-recykal-600" />
            Statutory Compliance Engine
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            CPCB Extended Producer Responsibility (EPR) Calculator
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-3">
            Estimate your mandatory recycling quota, required post-consumer recycled (PCR) content, and carbon offsets according to official Ministry of Environment & CPCB schedules.
          </p>
        </div>

        {/* Calculator Main Box */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Form Controls */}
            <div className="lg:col-span-6 p-6 sm:p-10 border-b lg:border-b-0 lg:border-r border-slate-200 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Select Parameters
                </span>
                <span className="text-xs font-semibold text-recykal-700 bg-recykal-50 px-2.5 py-1 rounded-full border border-recykal-200">
                  Updated for 2025-26 Rules
                </span>
              </div>

              {/* Waste Stream Buttons */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  Waste Material Stream
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'cat1', label: 'Cat I: Rigid Plastic' },
                    { id: 'cat2', label: 'Cat II: Flexible Plastic' },
                    { id: 'cat3', label: 'Cat III: Multi-Layer (MLP)' },
                    { id: 'ewaste', label: 'E-Waste & Electronics' },
                  ].map((stream) => (
                    <button
                      key={stream.id}
                      type="button"
                      onClick={() => setWasteType(stream.id)}
                      className={`p-3 text-xs font-bold rounded-xl border text-left transition-all ${
                        wasteType === stream.id
                          ? 'bg-recykal-50 border-recykal-500 text-recykal-800 ring-2 ring-recykal-500/20'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {stream.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Financial Year Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  Compliance Assessment Year
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['2024-25', '2025-26', '2026-27'].map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => setFinancialYear(yr)}
                      className={`py-2 text-xs font-bold rounded-xl border text-center transition-all ${
                        financialYear === yr
                          ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      FY {yr}
                    </button>
                  ))}
                </div>
              </div>

              {/* Volume Slider */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-700">
                    Annual Packaging / Product Volume
                  </label>
                  <span className="text-sm font-extrabold text-recykal-700 font-mono bg-recykal-50 px-2 py-0.5 rounded border border-recykal-200">
                    {annualTonnage.toLocaleString()} MT
                  </span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="5000"
                  step="50"
                  value={annualTonnage}
                  onChange={(e) => setAnnualTonnage(Number(e.target.value))}
                  className="w-full accent-recykal-500"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>50 MT (SME Brand)</span>
                  <span>1,500 MT</span>
                  <span>5,000 MT (Large FMCG)</span>
                </div>
              </div>

              {/* Regulatory Notice */}
              <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong className="font-semibold">CPCB Mandate Note: </strong>
                  {factors.notes}
                </p>
              </div>
            </div>

            {/* Right Column: Calculated Audit Results */}
            <div className="lg:col-span-6 bg-gradient-to-br from-recykal-forest to-slate-900 text-white p-6 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                      Audit Calculation Output
                    </span>
                    <h3 className="text-xl font-extrabold text-white">
                      EPR Statutory Liability
                    </h3>
                  </div>
                  <span className="text-xs font-mono bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2.5 py-1 rounded-full">
                    Target: {(factors.targetRate * 100).toFixed(0)}%
                  </span>
                </div>

                {/* Primary Metric: Recycling Target */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6">
                  <div className="text-xs font-medium text-slate-300 mb-1">
                    Mandatory Recycling Quota (FY {financialYear})
                  </div>
                  <div className="text-4xl sm:text-5xl font-extrabold text-emerald-400 font-mono tracking-tight">
                    {mandatoryRecyclingTarget.toLocaleString()}{' '}
                    <span className="text-xl font-normal text-white">MT</span>
                  </div>
                  <div className="text-xs text-slate-300 mt-2 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    CPCB certificates must be procured from verified recyclers
                  </div>
                </div>

                {/* Secondary Grid of Calculated Benefits */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                    <div className="text-xs text-slate-300 mb-1 flex items-center gap-1">
                      <Leaf className="w-3.5 h-3.5 text-emerald-400" /> CO₂ Emissions Avoided
                    </div>
                    <div className="text-xl font-extrabold text-white font-mono">
                      {co2Avoided.toLocaleString()} MT
                    </div>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                    <div className="text-xs text-slate-300 mb-1 flex items-center gap-1">
                      <Trees className="w-3.5 h-3.5 text-emerald-400" /> Equivalent Trees Saved
                    </div>
                    <div className="text-xl font-extrabold text-white font-mono">
                      {treesSaved.toLocaleString()}
                    </div>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                    <div className="text-xs text-slate-300 mb-1">
                      Mandatory PCR Usage
                    </div>
                    <div className="text-xl font-extrabold text-white font-mono">
                      {pcrRequirement.toLocaleString()} MT
                    </div>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-xl p-3.5">
                    <div className="text-xs text-slate-300 mb-1">
                      Landfill Volume Spared
                    </div>
                    <div className="text-xl font-extrabold text-white font-mono">
                      {landfillSaved.toLocaleString()} m³
                    </div>
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() =>
                    onOpenDemo(
                      `EPR Consultation for ${factors.name} (${annualTonnage} MT in FY ${financialYear})`
                    )
                  }
                  className="w-full sm:w-auto flex-1 py-3 px-5 bg-recykal-500 hover:bg-recykal-600 text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <span>Fulfill This Quota with Recykal</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() =>
                    alert(
                      `Audit summary generated for ${factors.name}: ${mandatoryRecyclingTarget} MT recycling target required for FY ${financialYear}. Contact Recykal to obtain certified EPR credits.`
                    )
                  }
                  className="w-full sm:w-auto py-3 px-4 bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white font-semibold text-xs rounded-xl border border-white/15 transition-colors flex items-center justify-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Audit Slip</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
