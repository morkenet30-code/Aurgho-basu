import React from 'react';
import { MessageSquare, Shield, HelpCircle, CheckCircle, Flame, ArrowUpRight } from 'lucide-react';
import { WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from '../data';

export default function ContactCTA() {
  const handleWhatsAppClick = (topic: string) => {
    const text = encodeURIComponent(`Hi! I want to take you up on the ${topic}. Let's discuss video edits!`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
  };

  return (
    <section className="py-20 bg-gradient-to-b from-[#090d19] to-[#05070e] relative" id="contact">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/5 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Core CTA Box card */}
        <div className="relative rounded-3xl overflow-hidden border-2 border-slate-800 bg-[#0c1224] p-8 sm:p-12 md:p-16 text-center shadow-2xl">
          
          {/* Top light glow edge decorative line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-600 via-indigo-500 to-emerald-400" />
          
          {/* Title tag */}
          <div className="inline-flex items-center gap-1.5 bg-emerald-950/60 border border-emerald-900/50 px-4 py-1.5 rounded-full mb-6 text-xs font-mono font-bold text-[#22c55e] uppercase tracking-wider">
            <Flame className="w-4 h-4 text-emerald-400 animate-bounce" />
            RISK-FREE INTRODUCTORY OFFER
          </div>

          {/* Heading */}
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-none mb-6">
            Get a Free 15-Second <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-violet-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">
              Hook Audition Cut.
            </span>
          </h2>

          {/* Body and offer brief details */}
          <p className="font-sans text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            Test the relationship before spending a single rupee. Send me raw footages of your video, and I will edit a free, customized 15-second hook draft complete with viral subtitles, audio sync, and fast-paced cuts. If you like the result, we can build the full edit!
          </p>

          {/* Large primary direct WhatsApp CTA Button */}
          <div className="flex flex-col items-center justify-center gap-4">
            <button
              onClick={() => handleWhatsAppClick("Free 15-Second Hook Draft Offer")}
              id="cta-whatsapp-intro-offer"
              className="flex items-center justify-center gap-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-display font-extrabold text-base sm:text-lg px-8 sm:px-12 py-4 rounded-xl shadow-xl shadow-emerald-950 hover:shadow-emerald-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
            >
              <MessageSquare className="w-5 h-5 fill-white/10" />
              <span>Claim Free Audit & Draft Hook</span>
              <ArrowUpRight className="w-5 h-5 opacity-80" />
            </button>
            
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              Direct WhatsApp chat button: <strong className="text-slate-200 font-bold">{WHATSAPP_DISPLAY}</strong>
            </span>
          </div>

          {/* Bottom Security Highlights grid */}
          <div className="mt-12 pt-8 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-100 uppercase font-mono">No Compress</span>
                <span className="text-[11px] text-slate-400 mt-1 leading-normal font-sans">
                  Files handled strictly as raw Documents inside WhatsApp.
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-100 uppercase font-mono">24/7 Chats support</span>
                <span className="text-[11px] text-slate-400 mt-1 leading-normal font-sans">
                  Direct communication exclusively on WhatsApp—no long emails or ticket systems.
                </span>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
              <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-100 uppercase font-mono">Transparent revisions</span>
                <span className="text-[11px] text-slate-400 mt-1 leading-normal font-sans">
                  Revisions delivered promptly so the narrative flow aligns with your creative intent.
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Humid footer tags, very standard and literal */}
        <div className="mt-16 text-center border-t border-slate-900 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-medium">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-700" />
            <span className="font-mono text-[10px]">DESIGNED IN HIGH CONTRAST DARK VISUALS</span>
          </div>
          <p className="mt-4 sm:mt-0 font-sans text-slate-600">
            © 2026 Aurgho Basu. All rights reserved. Created for professional video editing client recruitment.
          </p>
        </div>

      </div>
    </section>
  );
}
