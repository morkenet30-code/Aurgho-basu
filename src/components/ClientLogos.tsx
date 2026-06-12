import React from 'react';
import { motion } from 'motion/react';
import { Radio, Users, Award, ShieldCheck, Sparkles } from 'lucide-react';

const LOGO_LIST = [
  { name: "LUXE REALTY", icon: ShieldCheck },
  { name: "FINANCE DAILY", icon: Award },
  { name: "TRAVEL BEYOND", icon: Sparkles },
  { name: "NEON AGENCY", icon: Radio },
  { name: "VALLEY UNBOXED", icon: Users },
  { name: "CHRONO MEDIA", icon: Sparkles },
  { name: "CREATORS HUB", icon: Users },
  { name: "LUXE REALTY", icon: ShieldCheck },
  { name: "FINANCE DAILY", icon: Award },
  { name: "TRAVEL BEYOND", icon: Sparkles },
  { name: "NEON AGENCY", icon: Radio },
  { name: "VALLEY UNBOXED", icon: Users },
  { name: "CHRONO MEDIA", icon: Sparkles },
  { name: "CREATORS HUB", icon: Users },
];

export default function ClientLogos() {
  return (
    <section className="py-12 bg-[#0A0A0A] border-b border-slate-900 overflow-hidden relative" id="clients">
      {/* Absolute faint lighting overlays */}
      <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-[#0A0A0A] to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-[#0A0A0A] to-transparent z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center mb-6">
        <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-[0.25em] font-extrabold block">
          Trusted by Creators, Businesses & Growing Brands
        </span>
      </div>

      {/* Marquee Body */}
      <div className="w-full flex items-center overflow-x-hidden relative py-2">
        <div className="flex gap-16 items-center whitespace-nowrap animate-marquee">
          {LOGO_LIST.map((logo, idx) => {
            const Icon = logo.icon;
            return (
              <div 
                key={idx} 
                className="flex items-center gap-2.5 text-zinc-650 hover:text-cyan-400/80 transition-colors duration-300 pointer-events-none select-none"
              >
                <Icon className="w-4.5 h-4.5 text-zinc-600 group-hover:text-cyan-400" />
                <span className="font-sans font-black text-sm tracking-[0.2em] text-zinc-500 hover:text-white uppercase">
                  {logo.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tailwind style injection for custom continuous translation loop */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </section>
  );
}
