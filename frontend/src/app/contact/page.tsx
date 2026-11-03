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
    <div className="w-full min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-mono text-xs">
      <div className="mb-12 pb-6 border-b border-white/10">
        <span className="text-copper-400 font-semibold uppercase tracking-wider block mb-1">
          Institutional & Enterprise Relations
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold font-sans text-white tracking-tight">
          Commercial Partnerships & Inquiries
        </h1>
        <p className="mt-3 text-white/60 font-sans text-sm max-w-2xl leading-relaxed">
          Contact our enterprise trade desk for high-volume annual material supply agreements, API integrations, and customized escrow setups.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Contact info */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="p-6 bg-obsidian-900 border border-white/10 rounded-lg flex flex-col gap-4">
            <h3 className="text-lg font-bold font-sans text-white">Global Trade Hubs</h3>
            <div className="flex items-start gap-3 text-white/70">
              <MapPin className="w-4 h-4 text-copper-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-white block">India HQ:</span>
                <span>Plot C-14, Trans-Thane Creek Industrial Area, MIDC, Navi Mumbai, Maharashtra 400705</span>
              </div>
            </div>
            <div className="flex items-start gap-3 text-white/70">
              <Mail className="w-4 h-4 text-copper-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-white block">Institutional Desk:</span>
                <span>enterprise@rcube.market</span>
              </div>
            </div>
            <div className="flex items-start gap-3 text-white/70">
              <Phone className="w-4 h-4 text-copper-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-white block">Trading Operations:</span>
                <span>+91 22 4910 8800</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-obsidian-900 border border-white/10 rounded-lg p-8 shadow-xl">
          {submitted ? (
            <div className="py-12 text-center flex flex-col items-center">
              <CheckCircle2 className="w-12 h-12 text-phosphor-400 mb-3" />
              <h3 className="text-xl font-bold text-white mb-2">Enterprise Inquiry Received</h3>
              <p className="text-white/60 text-xs max-w-sm">
                Our commodities trade team will contact {company} within 4 business hours with custom contractual terms and API credentials.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <span className="text-copper-400 font-bold uppercase text-[11px]">
                Submit Enterprise Contract Query
              </span>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/60 text-[10px] uppercase mb-1">Company Legal Name</label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Apex Industrial Metals Ltd"
                    className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white focus:border-copper-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-white/60 text-[10px] uppercase mb-1">Corporate Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="procurement@company.com"
                    className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white focus:border-copper-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white/60 text-[10px] uppercase mb-1">Expected Monthly Volume</label>
                <select
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                  className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white focus:border-copper-500 outline-none"
                >
                  <option value="10 - 50 MT">10 - 50 MT Monthly</option>
                  <option value="50 - 200 MT">50 - 200 MT Monthly</option>
                  <option value="200 - 1000 MT">200 - 1,000 MT Monthly</option>
                  <option value="1000+ MT">1,000+ MT Large Industrial Offtake</option>
                </select>
              </div>

              <div>
                <label className="block text-white/60 text-[10px] uppercase mb-1">Material Interests & Scope</label>
                <textarea
                  rows={4}
                  required
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Detail preferred materials, alloy specifications, desired delivery ports..."
                  className="w-full bg-obsidian-950 border border-white/15 rounded p-2 text-white focus:border-copper-500 outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-copper-500 hover:bg-copper-400 text-white font-semibold rounded text-xs transition-colors shadow-lg"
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
