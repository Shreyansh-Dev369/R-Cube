import React, { useState } from 'react';
import {
  QrCode,
  Smartphone,
  CheckCircle,
  RefreshCw,
  Coins,
  MapPin,
  Mountain,
  Award,
  ArrowRight,
  ShieldAlert,
  Sparkles
} from 'lucide-react';

export const DrsInteractiveDemo: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const [isScanning, setIsScanning] = useState<boolean>(false);

  const handleSimulateScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setStep(3);
    }, 1200);
  };

  const handleReset = () => {
    setStep(1);
    setIsScanning(false);
  };

  return (
    <section id="drs" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-recykal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5 text-emerald-400" />
            Digital India Award Winning Solution
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Deposit Refund System (DRS) Simulator
          </h2>
          <p className="text-slate-300 text-base sm:text-lg mt-3">
            Experience how Recykal's smartphone-compatible QR deposit scheme turned Kedarnath into a 98% zero-plastic-waste pilgrimage trail.
          </p>
        </div>

        {/* 2-Column Grid: Interactive Phone Screen + Impact Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Interactive Mobile Mockup */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-sm bg-slate-950 border-4 border-slate-800 rounded-[40px] p-4 shadow-2xl shadow-emerald-500/10 relative">
              {/* Phone Notch */}
              <div className="w-32 h-4 bg-slate-800 rounded-full mx-auto mb-4" />

              {/* Phone Screen Container */}
              <div className="bg-slate-900 rounded-[30px] p-5 border border-slate-800 text-white min-h-[460px] flex flex-col justify-between">
                {/* Top Status */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[11px] font-bold text-slate-300">
                      Recykal DRS Kedarnath
                    </span>
                  </div>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-mono">
                    Token #KD-9821
                  </span>
                </div>

                {/* Dynamic Screen Content */}
                {step === 1 && (
                  <div className="space-y-4 py-4 text-center animate-in fade-in duration-200">
                    <div className="w-20 h-20 mx-auto rounded-2xl bg-slate-800 flex items-center justify-center border border-slate-700 relative">
                      <QrCode className="w-12 h-12 text-emerald-400" />
                      <span className="absolute -top-2 -right-2 bg-emerald-500 text-black text-[10px] font-extrabold px-1.5 py-0.5 rounded-full">
                        ₹10
                      </span>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-white">
                        Deposit Included on Purchase
                      </h4>
                      <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                        Visitor bought beverage at Sonprayag base camp with a ₹10 refundable deposit tag.
                      </p>
                    </div>

                    <div className="bg-slate-800/80 p-3 rounded-xl text-xs space-y-1 text-left border border-slate-700">
                      <div className="flex justify-between text-slate-400">
                        <span>Container:</span>
                        <span className="text-white font-medium">PET 750ml</span>
                      </div>
                      <div className="flex justify-between text-slate-400">
                        <span>Unique Serial:</span>
                        <span className="font-mono text-emerald-400">RCY-842910</span>
                      </div>
                      <div className="flex justify-between text-slate-400">
                        <span>Refundable Value:</span>
                        <span className="text-emerald-400 font-bold">₹10.00</span>
                      </div>
                    </div>

                    <button
                      onClick={() => setStep(2)}
                      className="w-full py-2.5 bg-recykal-500 hover:bg-recykal-600 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
                    >
                      <span>Proceed to Return Counter</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4 py-4 text-center animate-in fade-in duration-200">
                    <div className="w-24 h-24 mx-auto rounded-2xl bg-emerald-950/60 border-2 border-dashed border-emerald-500/80 flex flex-col items-center justify-center p-2">
                      <Smartphone className="w-8 h-8 text-emerald-400 mb-1" />
                      <span className="text-[10px] font-bold text-emerald-300">
                        {isScanning ? 'Verifying QR...' : 'Ready to Scan'}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-white">
                        Deposit Counter: Kedarnath Base
                      </h4>
                      <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                        Visitor deposits the empty bottle at the DRS booth. Staff scans QR to prevent fraud.
                      </p>
                    </div>

                    <button
                      onClick={handleSimulateScan}
                      disabled={isScanning}
                      className="w-full py-3 bg-recykal-500 hover:bg-recykal-600 disabled:opacity-50 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                    >
                      {isScanning ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Validating Serial Code...</span>
                        </>
                      ) : (
                        <>
                          <QrCode className="w-4 h-4" />
                          <span>Tap to Scan Bottle QR</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4 py-4 text-center animate-in zoom-in-95 duration-200">
                    <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-400 flex items-center justify-center">
                      <CheckCircle className="w-9 h-9" />
                    </div>

                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                        Refund Successful
                      </span>
                      <h4 className="text-2xl font-extrabold text-white mt-0.5">
                        ₹10.00 Credited
                      </h4>
                      <p className="text-xs text-slate-300 mt-1">
                        Instant UPI cashback transferred to visitor phone!
                      </p>
                    </div>

                    {/* Instant Bank Notification Mock */}
                    <div className="bg-emerald-950/80 border border-emerald-500/40 p-3 rounded-xl text-left text-xs space-y-1">
                      <div className="flex items-center justify-between text-emerald-300 font-semibold">
                        <span className="flex items-center gap-1">
                          <Coins className="w-3.5 h-3.5" /> UPI Auto-Credit
                        </span>
                        <span>Just Now</span>
                      </div>
                      <p className="text-slate-300 text-[11px]">
                        Deposit refunded for Kedarnath trek plastic diversion. Thank you for protecting the Himalayas!
                      </p>
                    </div>

                    <button
                      onClick={handleReset}
                      className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl transition-all border border-slate-700"
                    >
                      Simulate Another Container
                    </button>
                  </div>
                )}

                {/* Footer on Phone Screen */}
                <div className="pt-3 border-t border-slate-800 text-[10px] text-slate-500 flex items-center justify-between">
                  <span>Powered by Recykal DRS Cloud</span>
                  <span className="text-emerald-400">98% Return Rate</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: High Altitude Project Case Study */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider">
              <Mountain className="w-3.5 h-3.5 text-emerald-400" />
              Flagship Implementation
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Preserving the Himalayas: The Kedarnath & Char Dham DRS Mission
            </h3>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Every year, millions of pilgrims visit the sacred Char Dham temples in Uttarakhand, generating tons of single-use beverage bottles that previously littered high-altitude ecosystems.
            </p>

            <div className="space-y-3">
              <div className="flex items-start gap-3 bg-white/5 p-3.5 rounded-2xl border border-white/10">
                <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">
                    42+ Metric Tonnes Diverted
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Over 2.5 million plastic bottles recovered and baled at high altitudes using solar-powered balers.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white/5 p-3.5 rounded-2xl border border-white/10">
                <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">
                    98% High Return Compliance
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    The ₹10 financial incentive transformed human behavior: pilgrims brought empty bottles back down the trek.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white/5 p-3.5 rounded-2xl border border-white/10">
                <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-white">
                    Local Youth & Women Employment
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Employed local mountain communities as DRS collection champions with fair daily stipends and insurance.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#char-dham"
                className="inline-flex items-center gap-2 text-sm font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                Read Full Char Dham Impact Report <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
