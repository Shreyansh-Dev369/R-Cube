import React, { useState } from 'react';
import { X, CheckCircle2, Calendar, ShieldCheck } from 'lucide-react';
import { RecykalLogo } from './RecykalLogo';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRole?: string;
  initialNotes?: string;
}

export const DemoModal: React.FC<DemoModalProps> = ({
  isOpen,
  onClose,
  initialRole = 'Brand / PIBO',
  initialNotes = '',
}) => {
  const [role, setRole] = useState(initialRole);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState(initialNotes);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-100 transition-colors"
          aria-label="Close Demo Modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="flex justify-center mb-2">
            <RecykalLogo showTagline={false} />
          </div>
          <h3 className="text-xl font-extrabold text-slate-900">
            Book a 1-on-1 Platform Walkthrough
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            See how Recykal digitizes waste commerce, EPR fulfillment, and DRS returns
          </p>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-3 animate-in zoom-in-95 duration-200">
            <div className="w-14 h-14 bg-emerald-100 text-recykal-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-bold text-slate-900">
              Demo Scheduled Successfully!
            </h4>
            <p className="text-xs text-slate-600 max-w-xs mx-auto">
              Our enterprise solution architect will reach out to{' '}
              <strong className="text-emerald-700">{email}</strong> within 4 business hours with custom agenda materials.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Your Organization Role
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {['Brand / PIBO', 'Recycler', 'Govt / Agency'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`py-1.5 text-xs font-bold rounded-lg border transition-all ${
                      role === r
                        ? 'bg-recykal-500 text-white border-recykal-500'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  placeholder="Your Name"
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

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Company Name *
                </label>
                <input
                  required
                  type="text"
                  placeholder="Enterprise name"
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

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Specific Objectives or Waste Streams
              </label>
              <textarea
                rows={2}
                placeholder="e.g. 500 MT rigid plastic EPR compliance, seeking rPET supplier in West India, or evaluating DRS in hill station..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-recykal-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-recykal-500 hover:bg-recykal-600 text-white font-bold text-sm rounded-xl transition-all shadow-md shadow-recykal-500/25 flex items-center justify-center gap-2 mt-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Confirm Demo Booking</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
