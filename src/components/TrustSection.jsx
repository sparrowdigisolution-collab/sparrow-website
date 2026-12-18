import React from 'react';
import { Share2, Search, Globe, Smartphone, Cpu, Palette, TrendingUp, Sparkles } from 'lucide-react';

export default function TrustSection() {
  const capabilities = [
    { name: 'Meta Ads Campaigns', icon: Share2 },
    { name: 'Google Ads & PPC', icon: Search },
    { name: 'React & Vite WebApps', icon: Globe },
    { name: 'Android & iOS Mobile Apps', icon: Smartphone },
    { name: 'Custom Enterprise Software', icon: Cpu },
    { name: 'UI/UX Interface Design', icon: Palette },
    { name: 'SEO & Lead Generation', icon: TrendingUp },
    { name: 'Brand Identity & Creatives', icon: Sparkles },
  ];

  return (
    <section className="py-8 bg-[#efe4cd] text-[#1a110a] overflow-hidden relative">
      <div className="site-container text-center mb-4">
        <p className="text-xs font-mono tracking-widest text-[#9a6b17] uppercase font-semibold">
          CORE CAPABILITIES &amp; TECHNOLOGY SERVICES
        </p>
      </div>

      {/* Smooth Continuous Marquee Ticker */}
      <div className="relative flex overflow-x-hidden">
        <div className="animate-marquee flex items-center gap-8 whitespace-nowrap py-2">
          {capabilities.concat(capabilities).map((cap, index) => {
            const Icon = cap.icon;
            return (
              <div
                key={index}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white border border-[#b8862b]/25 text-xs font-semibold text-[#4a3c2d] backdrop-blur-sm"
              >
                <Icon className="w-3.5 h-3.5 text-[#9a6b17] shrink-0" />
                <span>{cap.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
