import React from 'react';
import { ArrowRight, BookOpen, Clock, Tag } from 'lucide-react';

export const ArticlesSection: React.FC = () => {
  const articles = [
    {
      title: 'Navigating the New CPCB Plastic Waste Rules: Essential Checklist for Brands',
      category: 'Regulatory & EPR',
      readTime: '6 min read',
      date: 'May 2026',
      summary:
        'A comprehensive guide on mandatory recycling targets, state-wise registration protocols, and audit documentation for PIBOs.',
      tag: 'EPR Guide',
    },
    {
      title: 'How Digital DRS is Revolutionizing High-Altitude & Tourist Waste Management',
      category: 'Innovation & DRS',
      readTime: '8 min read',
      date: 'April 2026',
      summary:
        'Inside the Kedarnath case study: leveraging smartphone QR codes to achieve a 98% packaging return rate without costly reverse vending hardware.',
      tag: 'Case Study',
    },
    {
      title: 'The Economics of Secondary Raw Materials: rPET Flakes vs Virgin Plastics',
      category: 'Circular Commerce',
      readTime: '5 min read',
      date: 'March 2026',
      summary:
        'Analysis of post-consumer resin pricing trends, purity grade benchmarks, and long-term procurement strategies for converters.',
      tag: 'Market Insights',
    },
  ];

  return (
    <section id="knowledge-hub" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs font-bold text-recykal-700 uppercase tracking-widest bg-emerald-100 px-3 py-1 rounded-full">
              Knowledge Hub
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
              Insights on Circularity, Compliance & Market Trends
            </h2>
          </div>

          <a
            href="#knowledge-hub"
            className="text-sm font-bold text-recykal-600 hover:text-recykal-700 flex items-center gap-1.5 group"
          >
            <span>View All Whitepapers & Blogs</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((art, idx) => (
            <article
              key={idx}
              className="bg-white rounded-3xl border border-slate-200 hover:border-emerald-300 p-6 shadow-xs hover:shadow-card transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                  <span className="font-bold text-recykal-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    {art.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {art.readTime}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 group-hover:text-recykal-600 transition-colors leading-snug mb-3">
                  {art.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed mb-6">
                  {art.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400 font-medium">{art.date}</span>
                <span className="text-xs font-bold text-recykal-600 group-hover:underline flex items-center gap-1">
                  Read Article →
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
