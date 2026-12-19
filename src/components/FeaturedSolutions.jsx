import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function FeaturedSolutions({ onOpenContact }) {
  return (
    <section id="solutions" className="py-24 bg-[#fbf7ef] text-[#1a110a]">
      <div className="site-container">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#b8862b]/25 text-[#9a6b17] text-xs font-mono font-bold uppercase tracking-wider">
            INTEGRATED PLATFORM
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1a110a] leading-tight">
            Goodbye guesswork. <br />
            Hello <span className="text-[#9a6b17]">single source of growth.</span>
          </h2>

          <p className="text-[#4a3c2d] text-base sm:text-lg leading-relaxed">
            Sparrow IT and digital solutions connects your Meta &amp; Google ad campaigns directly to high-performing web and mobile app landing pages for maximum conversion.
          </p>
        </div>

        {/* Big Dashboard Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-5 sm:p-12 rounded-3xl bg-white/95 text-slate-900 border border-blue-200 shadow-2xl space-y-8 max-w-5xl mx-auto backdrop-blur-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-5 space-y-5 text-left">
              <span className="px-3 py-1 rounded-full bg-[#c9973a] text-[#1a110a] font-mono text-xs font-bold uppercase tracking-wider">
                All-In-One Solution
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                One agency for both marketing &amp; custom software.
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Why hire separate marketing agencies and app developers? Sparrow delivers unified ad campaign strategies and custom web/mobile apps under one roof.
              </p>

              <div className="space-y-2 pt-2">
                {['Meta (Facebook/Instagram) Ad Campaigns', 'Google Search & PPC Setup', 'Custom Web Applications (React/Vite)', 'Android & iOS Mobile App Build'].map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs text-slate-800 font-semibold">
                    <div className="w-4 h-4 rounded-full bg-[#c9973a] text-[#1a110a] flex items-center justify-center shrink-0 text-[10px]">✓</div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <button
                  onClick={() => onOpenContact()}
                  className="px-6 py-3 rounded-xl bg-[#c9973a] hover:bg-[#c9973a] text-[#1a110a] font-bold text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer flex items-center gap-2"
                >
                  <span>Request Full Proposal</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Mockup Graphic */}
            <div className="lg:col-span-7 bg-white text-[#1a110a] p-4 sm:p-8 rounded-2xl border border-[#b8862b]/25 shadow-xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-[#b8862b]/25 pb-3 text-xs font-mono">
                <span className="font-bold text-[#1a110a]">SPARROW MARKETING &amp; APP METRICS</span>
                <span className="text-[#9a6b17] font-semibold">LIVE REPORTING</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                <div className="p-3.5 rounded-xl bg-white border border-[#b8862b]/25 flex items-center justify-between gap-3 sm:block min-w-0">
                  <div className="text-[10px] font-mono text-slate-600 uppercase">Meta Ads ROAS</div>
                  <div className="text-[15px] sm:text-base font-bold text-[#9a6b17] sm:mt-1 leading-snug text-right sm:text-left">Tracked weekly</div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-500/10 border border-[#b8862b]/25 flex items-center justify-between gap-3 sm:block min-w-0">
                  <div className="text-[10px] font-mono text-slate-600 uppercase">Google Ads CTR</div>
                  <div className="text-[15px] sm:text-base font-bold text-[#9a6b17] sm:mt-1 leading-snug text-right sm:text-left">Optimised daily</div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-500/10 border border-[#b8862b]/25 flex items-center justify-between gap-3 sm:block min-w-0">
                  <div className="text-[10px] font-mono text-slate-600 uppercase">App Uptime</div>
                  <div className="text-[15px] sm:text-base font-bold text-[#9a6b17] sm:mt-1 leading-snug text-right sm:text-left">Monitored</div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white text-[#1a110a] space-y-2 border border-blue-500/30">
                <div className="text-xs font-mono text-[#9a6b17] uppercase">Campaign &amp; App Integration Status</div>
                <div className="text-sm font-semibold">
                  Ads connected directly to custom web app landing pages for instant lead capture.
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
