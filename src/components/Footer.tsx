import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  Award,
  Send,
  CheckCircle2
} from 'lucide-react';
import { RecykalLogo } from './RecykalLogo';

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSuccess(true);
      setTimeout(() => {
        setNewsletterSuccess(false);
        setNewsletterEmail('');
      }, 3500);
    }
  };

  return (
    <footer className="bg-recykal-forest text-slate-300 pt-16 pb-8 border-t border-recykal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-recykal-800/80">
          {/* Col 1: Brand Info & Address */}
          <div className="lg:col-span-4 space-y-4">
            <RecykalLogo variant="white" showTagline={true} />

            <p className="text-xs text-slate-400 leading-relaxed pr-4">
              Asia’s largest circular economy technology platform. Connecting brands, recyclers, aggregators, and governments with intelligent cloud applications for transparent waste management and EPR fulfillment.
            </p>

            <div className="space-y-2 text-xs text-slate-300 pt-1">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>HQ:</strong> PSR Prime Towers, Financial District, Gachibowli, Hyderabad, Telangana 500032
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>+91 73373 34999 / +91 40 4852 9999</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>contact@recykal.com</span>
              </div>
            </div>

            {/* Certifications Badges */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-semibold bg-white/5 border border-white/10 px-2 py-0.5 rounded text-emerald-300 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-400" /> ISO 27001 Certified
              </span>
              <span className="text-[10px] font-semibold bg-white/5 border border-white/10 px-2 py-0.5 rounded text-emerald-300 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-400" /> ISO 14001 Certified
              </span>
              <span className="text-[10px] font-semibold bg-white/5 border border-white/10 px-2 py-0.5 rounded text-emerald-300 flex items-center gap-1">
                <Award className="w-3 h-3 text-emerald-400" /> CPCB Registered
              </span>
            </div>
          </div>

          {/* Col 2: Solutions */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Solutions
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#marketplace" className="hover:text-emerald-400 transition-colors">
                  Recykal Marketplace
                </a>
              </li>
              <li>
                <a href="#sustainability-suite" className="hover:text-emerald-400 transition-colors">
                  Sustainability Suite (EPR)
                </a>
              </li>
              <li>
                <a href="#drs" className="hover:text-emerald-400 transition-colors">
                  Deposit Refund System (DRS)
                </a>
              </li>
              <li>
                <a href="#retrace" className="hover:text-emerald-400 transition-colors">
                  ReTrace™ Packaging ID
                </a>
              </li>
              <li>
                <a href="#smart-waste-centres" className="hover:text-emerald-400 transition-colors">
                  Smart MRF Centres
                </a>
              </li>
              <li>
                <a href="#marketplace" className="hover:text-emerald-400 transition-colors">
                  Secondary Raw Materials
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Who We Serve */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Who We Serve
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#stakeholders-brands" className="hover:text-emerald-400 transition-colors">
                  Brands & PIBOs
                </a>
              </li>
              <li>
                <a href="#stakeholders-recyclers" className="hover:text-emerald-400 transition-colors">
                  Certified Recyclers
                </a>
              </li>
              <li>
                <a href="#stakeholders-aggregators" className="hover:text-emerald-400 transition-colors">
                  Aggregators & Scrap Dealers
                </a>
              </li>
              <li>
                <a href="#stakeholders-governments" className="hover:text-emerald-400 transition-colors">
                  Governments & Municipalities
                </a>
              </li>
              <li>
                <a href="#char-dham" className="hover:text-emerald-400 transition-colors">
                  Safai Mitras Formalization
                </a>
              </li>
              <li>
                <a href="#epr-calculator" className="hover:text-emerald-400 transition-colors">
                  CPCB Filing Support
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Company & Insights */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about-recykal" className="hover:text-emerald-400 transition-colors">
                  About Our Mission
                </a>
              </li>
              <li>
                <a href="#char-dham" className="hover:text-emerald-400 transition-colors">
                  Char Dham Yatra Initiative
                </a>
              </li>
              <li>
                <a href="#leadership" className="hover:text-emerald-400 transition-colors">
                  Leadership & Team
                </a>
              </li>
              <li>
                <a href="#careers" className="hover:text-emerald-400 transition-colors">
                  Careers <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.2 rounded font-bold ml-1">Hiring</span>
                </a>
              </li>
              <li>
                <a href="#news" className="hover:text-emerald-400 transition-colors">
                  Press & Media Releases
                </a>
              </li>
              <li>
                <a href="#knowledge-hub" className="hover:text-emerald-400 transition-colors">
                  Circularity Reports
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Newsletter & Updates */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Circular Dispatch
            </h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Subscribe for monthly updates on CPCB regulations, scrap commodity pricing, and zero-waste case studies.
            </p>

            {newsletterSuccess ? (
              <div className="bg-emerald-950/80 border border-emerald-500/40 p-2.5 rounded-xl text-center space-y-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mx-auto" />
                <span className="text-[11px] font-bold text-emerald-300">
                  Subscribed Successfully!
                </span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="space-y-2">
                <input
                  required
                  type="email"
                  placeholder="Enter work email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-emerald-400"
                />
                <button
                  type="submit"
                  className="w-full py-2 bg-recykal-500 hover:bg-recykal-600 text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Subscribe</span>
                  <Send className="w-3 h-3" />
                </button>
              </form>
            )}

            {/* Social Icons (SVGs) */}
            <div className="pt-2 flex items-center gap-3 text-slate-400">
              <a
                href="https://www.linkedin.com/company/recykal"
                target="_blank"
                rel="noreferrer"
                className="hover:text-emerald-400 transition-colors p-1"
                aria-label="Recykal on LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76c-.95 0-1.72-.77-1.72-1.72s.77-1.72 1.72-1.72 1.72.77 1.72 1.72-.77 1.72-1.72 1.72m1.39 9.74v-8.37H5.07v8.37h2.78z" />
                </svg>
              </a>
              <a
                href="https://twitter.com/Recykal_India"
                target="_blank"
                rel="noreferrer"
                className="hover:text-emerald-400 transition-colors p-1"
                aria-label="Recykal on Twitter"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@recykal"
                target="_blank"
                rel="noreferrer"
                className="hover:text-emerald-400 transition-colors p-1"
                aria-label="Recykal on YouTube"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.26 5 12 5 12 5s-6.26 0-7.82.42A2.5 2.5 0 0 0 2.42 7.19C2 8.76 2 12 2 12s0 3.24.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.74 19 12 19 12 19s6.26 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.24 22 12 22 12s0-3.24-.42-4.81zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/recykal_india"
                target="_blank"
                rel="noreferrer"
                className="hover:text-emerald-400 transition-colors p-1"
                aria-label="Recykal on Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal / Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>
            © {new Date().getFullYear()} Rapidue Technologies Pvt. Ltd. (Recykal). All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-[11px]">
            <a href="#privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <span>•</span>
            <a href="#terms" className="hover:text-white transition-colors">
              Terms of Use
            </a>
            <span>•</span>
            <a href="#security" className="hover:text-white transition-colors">
              Information Security
            </a>
            <span>•</span>
            <a href="#cpcb" className="hover:text-white transition-colors">
              CPCB Compliance
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
