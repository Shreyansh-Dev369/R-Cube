"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, CheckCircle2, ShieldCheck } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [volume, setVolume] = useState("100+ MT Monthly");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="w-full min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono text-xs text-[#191C1A]">
      <div className="mb-12 pb-6 border-b border-[#D5CEC1]">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F3EFE6] border border-[#D5CEC1] rounded-full text-forest-800 font-mono text-[11px] font-bold uppercase tracking-wider mb-3">
          <span>INSTITUTIONAL & ENTERPRISE RELATIONS</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-[#191C1A] tracking-tight uppercase leading-[0.96]">
          Commercial Partnerships <br className="hidden sm:inline" />
          <span className="text-forest-700">& Inquiries</span>
        </h1>
        <p className="mt-4 text-[#64665F] font-sans text-sm sm:text-base max-w-2xl leading-relaxed">
          Contact our enterprise trade desk for high-volume annual material supply agreements, API integrations, and customized escrow setups.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Contact info */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="p-8 bg-[#F8F5EE] border border-[#D5CEC1] rounded-[22px] shadow-warm flex flex-col gap-6">
            <h3 className="text-xl font-bold font-display uppercase text-[#191C1A]">Global Trade Hubs</h3>
            
            <div className="flex items-start gap-3.5 text-[#64665F]">
              <div className="w-8 h-8 rounded-[8px] bg-[#F3EFE6] border border-[#D5CEC1] flex items-center justify-center text-forest-700 shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-[#191C1A] block font-sans">India Operations HQ:</span>
                <span className="font-sans text-xs leading-relaxed">Plot C-14, Trans-Thane Creek Industrial Area, MIDC, Navi Mumbai, Maharashtra 400705</span>
              </div>
            </div>

            <div className="flex items-start gap-3.5 text-[#64665F]">
              <div className="w-8 h-8 rounded-[8px] bg-[#F3EFE6] border border-[#D5CEC1] flex items-center justify-center text-forest-700 shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-[#191C1A] block font-sans">Institutional Desk:</span>
                <span className="font-mono text-xs">enterprise@rcube.market</span>
              </div>
            </div>

            <div className="flex items-start gap-3.5 text-[#64665F]">
              <div className="w-8 h-8 rounded-[8px] bg-[#F3EFE6] border border-[#D5CEC1] flex items-center justify-center text-forest-700 shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-[#191C1A] block font-sans">Trading Operations:</span>
                <span className="font-mono text-xs">+91 22 4910 8800</span>
              </div>
            </div>

            <div className="pt-6 border-t border-[#D5CEC1] flex items-center gap-2 text-forest-800 text-[11px] font-bold">
              <ShieldCheck className="w-4 h-4 text-forest-700" />
              <span>ISO 9001:2015 & ISO 14001:2015 CERTIFIED FACILITY</span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-[#F8F5EE] border border-[#D5CEC1] rounded-[22px] p-8 shadow-warm">
          {submitted ? (
            <div className="py-12 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-forest-100 border border-forest-200 flex items-center justify-center text-forest-700 mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-display uppercase text-[#191C1A] mb-2">Enterprise Inquiry Received</h3>
              <p className="text-[#64665F] font-sans text-sm max-w-sm leading-relaxed">
                Our commodities trade team will contact <strong className="text-[#191C1A]">{company}</strong> within 4 business hours with custom contractual terms and API credentials.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <span className="text-[#C8785C] font-mono font-bold uppercase text-[11px] tracking-wider block">
                  TRANSMIT INQUIRIES
                </span>
                <h3 className="text-xl font-bold font-display uppercase text-[#191C1A] mt-0.5">
                  Submit Enterprise Contract Query
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#64665F] text-[10px] font-bold uppercase mb-1.5">Company Legal Name</label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Apex Industrial Metals Ltd"
                    className="w-full bg-white border border-[#D5CEC1] rounded-[10px] p-2.5 text-[#191C1A] placeholder-[#64665F]/40 focus:border-[#C8785C] outline-none font-sans text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[#64665F] text-[10px] font-bold uppercase mb-1.5">Corporate Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="procurement@company.com"
                    className="w-full bg-white border border-[#D5CEC1] rounded-[10px] p-2.5 text-[#191C1A] placeholder-[#64665F]/40 focus:border-[#C8785C] outline-none font-sans text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#64665F] text-[10px] font-bold uppercase mb-1.5">Expected Monthly Volume</label>
                <select
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                  className="w-full bg-white border border-[#D5CEC1] rounded-[10px] p-2.5 text-[#191C1A] focus:border-[#C8785C] outline-none font-sans text-xs"
                >
                  <option value="10 - 50 MT">10 - 50 MT Monthly</option>
                  <option value="50 - 200 MT">50 - 200 MT Monthly</option>
                  <option value="200 - 1000 MT">200 - 1,000 MT Monthly</option>
                  <option value="1000+ MT">1,000+ MT Large Industrial Offtake</option>
                </select>
              </div>

              <div>
                <label className="block text-[#64665F] text-[10px] font-bold uppercase mb-1.5">Material Interests & Scope</label>
                <textarea
                  rows={4}
                  required
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Detail preferred materials, alloy specifications, desired delivery ports..."
                  className="w-full bg-white border border-[#D5CEC1] rounded-[10px] p-2.5 text-[#191C1A] placeholder-[#64665F]/40 focus:border-[#C8785C] outline-none font-sans text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#C8785C] hover:bg-[#b5674c] text-white font-mono text-xs font-bold uppercase tracking-wider rounded-[10px] transition-colors shadow-md cursor-pointer"
              >
                Transmit Inquiries to Trade Desk
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
