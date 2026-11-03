import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Send,
  Building,
  Phone,
  Mail,
  ShieldCheck,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface DemoBookingSectionProps {
  prefilledRole?: string;
  prefilledNotes?: string;
}

export const DemoBookingSection: React.FC<DemoBookingSectionProps> = ({
  prefilledRole = 'Brand / PIBO',
  prefilledNotes = '',
}) => {
  const [role, setRole] = useState(prefilledRole);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('EPR Compliance & Sustainability Suite');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="book-demo" className="py-20 bg-gradient-to-b from-white via-emerald-50/30 to-recykal-forest/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-recykal-forest rounded-3xl p-8 sm:p-14 text-white shadow-2xl border border-recykal-800 relative overflow-hidden">
          {/* Subtle Decorative Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-recykal-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            {/* Left Column: Copy & Value Proposition */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                Schedule Consultation
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Ready to Accelerate Your Journey to Circularity?
              </h2>

              <p className="text-slate-300 text-base leading-relaxed">
                Connect with our circular economy and EPR specialists. We will analyze your packaging footprint, map compliance quotas, and demo how Recykal creates immediate business value.
              </p>

              {/* Trust Checklist */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span>30-minute tailored platform walkthrough</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span>Free assessment of your CPCB EPR statutory target</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span>Direct pricing quote from verified recycler networks</span>
                </div>
              </div>

              {/* Direct helpline */}
              <div className="pt-4 border-t border-recykal-800/80 flex items-center gap-6 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>Helpline: +91 73373 34999</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-emerald-400" />
                  <span>contact@recykal.com</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Booking Form */}
            <div className="lg:col-span-6">
              <div className="bg-white rounded-3xl p-6 sm:p-8 text-slate-900 shadow-xl border border-slate-200">
                {submitted ? (
                  <div className="py-12 text-center space-y-4 animate-in zoom-in-95 duration-200">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-recykal-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900">
                      Demo Request Confirmed!
                    </h3>
                    <p className="text-sm text-slate-600 max-w-md mx-auto">
                      Thank you, <strong className="text-slate-900">{name || 'there'}</strong>! A calendar invite and EPR assessment briefing have been dispatched to{' '}
                      <strong className="text-emerald-700">{email || 'your email'}</strong>. Our enterprise specialist will connect within 4 business hours.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 text-xs font-bold text-recykal-600 bg-emerald-50 hover:bg-emerald-100 rounded-full transition-colors"
                    >
                      Book Another Consultation
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h3 className="text-lg font-bold text-slate-900 mb-1">
                      Request Platform Demo
                    </h3>

                    {/* Role Selector */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        I am representing a:
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                        {[
                          'Brand / PIBO',
                          'Recycler',
                          'Aggregator',
                          'Govt / City',
                        ].map((r) => (
                          <button
                            key={r}
                            type="button"
                            onClick={() => setRole(r)}
                            className={`py-1.5 px-2 text-[11px] font-bold rounded-lg border text-center transition-all ${
                              role === r
                                ? 'bg-recykal-500 text-white border-recykal-500 shadow-xs'
                                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {r}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Name & Work Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="e.g. Ramesh Sharma"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-recykal-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Work Email *
                        </label>
                        <input
                          required
                          type="email"
                          placeholder="name@company.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-recykal-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Company & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Company / Organization *
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="Company name"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-recykal-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Phone Number *
                        </label>
                        <input
                          required
                          type="tel"
                          placeholder="+91 98765 43210"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-recykal-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Solution of Interest */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Primary Area of Interest
                      </label>
                      <select
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-recykal-500 focus:outline-none bg-white"
                      >
                        <option>EPR Compliance & Sustainability Suite</option>
                        <option>Recykal B2B Marketplace Scrap Trading</option>
                        <option>Deposit Refund System (DRS) & Smart Kiosks</option>
                        <option>ReTrace™ SKU-Level Traceability</option>
                        <option>Smart Waste Centres (Cloud MRF Digitization)</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-recykal-500 hover:bg-recykal-600 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-recykal-500/25 flex items-center justify-center gap-2 mt-2"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Book Free Consultation Call</span>
                    </button>

                    <p className="text-[10px] text-slate-400 text-center">
                      🔒 Your information is confidential under Recykal Enterprise Privacy Policy.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
