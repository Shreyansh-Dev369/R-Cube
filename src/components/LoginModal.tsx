import React, { useState } from 'react';
import {
  X,
  Building2,
  Recycle,
  Users,
  ShieldCheck,
  Lock,
  ArrowRight,
  CheckCircle2,
  KeyRound
} from 'lucide-react';
import { RecykalLogo } from './RecykalLogo';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const [portalType, setPortalType] = useState<'brand' | 'recycler' | 'aggregator'>('brand');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoggedIn(true);
    setTimeout(() => {
      setLoggedIn(false);
      onClose();
    }, 2400);
  };

  const portalConfig = {
    brand: {
      name: 'Brand & PIBO Sustainability Portal',
      desc: 'Access your EPR fulfillment ledger, CPCB certificates, and state-wise recycling targets.',
      icon: Building2,
      placeholder: 'corporate.sustainability@brand.com',
    },
    recycler: {
      name: 'Recykal Marketplace & Recycler Console',
      desc: 'Manage scrap purchase orders, live commodity bids, GST invoices, and dispatch trucks.',
      icon: Recycle,
      placeholder: 'procurement@recycler.com',
    },
    aggregator: {
      name: 'Aggregator & Smart MRF Desk',
      desc: 'View incoming dry waste truck weighments, digital scale receipts, and instant UPI payouts.',
      icon: Users,
      placeholder: 'Registered mobile number or center ID',
    },
  };

  const currentPortal = portalConfig[portalType];
  const Icon = currentPortal.icon;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1.5 rounded-full hover:bg-slate-100 transition-colors"
          aria-label="Close Login Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="flex justify-center mb-2">
            <RecykalLogo showTagline={false} />
          </div>
          <h3 className="text-lg font-extrabold text-slate-900">
            Unified Cloud Enterprise Login
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Select your registered Recykal platform workspace
          </p>
        </div>

        {/* Portal Switcher Tabs */}
        <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl mb-5">
          {[
            { id: 'brand', label: 'Brand / EPR' },
            { id: 'recycler', label: 'Marketplace' },
            { id: 'aggregator', label: 'Aggregator' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setPortalType(tab.id as any);
                setLoggedIn(false);
              }}
              className={`py-1.5 text-xs font-bold rounded-lg transition-all ${
                portalType === tab.id
                  ? 'bg-white text-recykal-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loggedIn ? (
          <div className="py-8 text-center space-y-3 animate-in zoom-in-95 duration-200">
            <div className="w-12 h-12 bg-emerald-100 text-recykal-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h4 className="text-base font-bold text-slate-900">
              Authentication Verified
            </h4>
            <p className="text-xs text-slate-600">
              Redirecting to secure {currentPortal.name}...
            </p>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="bg-emerald-50/60 p-3 rounded-xl border border-emerald-100 flex items-start gap-2.5">
              <Icon className="w-4 h-4 text-recykal-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-slate-900">
                  {currentPortal.name}
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5">
                  {currentPortal.desc}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Authorized Work Email / Mobile
              </label>
              <input
                required
                type="text"
                placeholder={currentPortal.placeholder}
                value={emailOrPhone}
                onChange={(e) => setEmailOrPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-recykal-500 focus:outline-none"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-bold text-slate-700">Password / OTP</label>
                <a
                  href="#forgot"
                  onClick={(e) => {
                    e.preventDefault();
                    alert('Password reset link sent to your registered work email.');
                  }}
                  className="text-[11px] text-recykal-600 hover:underline"
                >
                  Forgot Password?
                </a>
              </div>
              <input
                required
                type="password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-recykal-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-recykal-500 hover:bg-recykal-600 text-white font-bold text-xs sm:text-sm rounded-xl transition-all shadow-md shadow-recykal-500/20 flex items-center justify-center gap-2 mt-2"
            >
              <KeyRound className="w-4 h-4" />
              <span>Sign In to Recykal Console</span>
            </button>

            <div className="pt-2 text-center text-xs text-slate-500">
              New to Recykal?{' '}
              <a
                href="#book-demo"
                onClick={() => onClose()}
                className="text-recykal-600 font-bold hover:underline"
              >
                Register Your Organization
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
