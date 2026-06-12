import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Minus, MessageSquare, Clipboard, CheckCircle, Calculator, Sparkles, AlertCircle, RefreshCw, BadgePercent } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data';

export default function PricingCalculator() {
  const [shortsCount, setShortsCount] = useState<number>(5);
  const [longsCount, setLongsCount] = useState<number>(2);
  const [copiedText, setCopiedText] = useState(false);

  const shortPrice = 400;
  const longPrice = 800;

  const totalShortsCost = shortsCount * shortPrice;
  const totalLongsCost = longsCount * longPrice;
  
  // Calculate raw total
  let rawTotal = totalShortsCost + totalLongsCost;

  // Bulk Discount calculation (E.g. 10% discount if rawTotal is >= 3000rs)
  const isEligibleForDiscount = rawTotal >= 3000;
  const discountAmount = isEligibleForDiscount ? Math.floor(rawTotal * 0.1) : 0;
  const finalTotal = rawTotal - discountAmount;

  const getWhatsAppMessage = () => {
    let msg = `Hi Aurgho! I selected a customized editing package on your portfolio:\n\n`;
    if (shortsCount > 0) {
      msg += `• Short-form Videos: ${shortsCount} (₹${shortPrice}/ea) = ₹${totalShortsCost}\n`;
    }
    if (longsCount > 0) {
      msg += `• Long-form Videos (2-5m): ${longsCount} (₹${longPrice}/ea) = ₹${totalLongsCost}\n`;
    }
    
    msg += `\nRaw Estimated Total: ₹${rawTotal}\n`;
    if (isEligibleForDiscount) {
      msg += `🎁 Bulk Discount (10%): -₹${discountAmount}\n`;
      msg += `👉 Expected Project Budget: ₹${finalTotal}\n`;
    } else {
      msg += `👉 Expected Project Budget: ₹${finalTotal}\n`;
    }
    
    msg += `\nI have the raw footage files ready. Let's start with a 30-Second Sample Edit!`;
    return encodeURIComponent(msg);
  };

  const handleSendWhatsApp = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${getWhatsAppMessage()}`;
    window.open(url, '_blank');
  };

  const copyEstimateToClipboard = () => {
    const rawMsg = decodeURIComponent(getWhatsAppMessage().replace(/\+/g, ' '));
    navigator.clipboard.writeText(rawMsg);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const resetCalculator = () => {
    setShortsCount(0);
    setLongsCount(0);
  };

  return (
    <section className="py-24 sm:py-32 bg-[#0A0A0A] border-t border-slate-900 relative overflow-hidden" id="pricing">
      {/* Dynamic backdrop glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-600/5 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute top-10 right-10 w-80 h-80 bg-orange-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 bg-zinc-950 border border-slate-800 px-3.5 py-1.5 rounded-full mb-4"
          >
            <BadgePercent className="w-4 h-4 text-orange-400" />
            <span className="font-mono text-[10px] text-slate-300 font-bold uppercase tracking-widest">
              PRICING MODULES
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-none mb-6"
          >
            Flexible Rates. True Value.
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-sans text-base text-slate-400 max-w-2xl mx-auto"
          >
            Select a specialized plan or customize your required numbers in real-time below. Every package is backed by our zero compression standard.
          </motion.p>
        </div>

        {/* 1. CORE PLANS CARDS - SIDE BY SIDE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16 items-stretch">
          
          {/* Card 1: Short Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl bg-[#111827]/40 border border-slate-800/80 p-8 sm:p-10 backdrop-blur-md flex flex-col justify-between overflow-hidden group hover:border-cyan-500/20 transition-colors"
          >
            {/* Top decorative gradient bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-500" />

            <div>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest font-extrabold block">VIRAL ESSENTIAL</span>
                  <h3 className="font-display font-black text-2xl text-white mt-1 uppercase">SHORT FORM CONTENT</h3>
                </div>
                
                {/* 30-Sec sample edit badge */}
                <span className="font-mono text-[9px] text-cyan-400 bg-cyan-950/60 border border-cyan-800 px-2.5 py-1 rounded font-bold uppercase whitespace-nowrap">
                  Sample Available
                </span>
              </div>

              {/* Price Line */}
              <div className="flex items-baseline gap-2 mb-6 border-b border-slate-800/60 pb-6 text-left">
                <span className="font-display font-black text-4xl sm:text-5xl text-white tracking-tight">₹400</span>
                <span className="font-sans text-xs text-slate-400 font-medium whitespace-nowrap">Starting Price / Clip</span>
              </div>

              {/* Core Attributes */}
              <ul className="space-y-4 mb-8 text-left">
                <li className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <CheckCircle className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span>Up to 1 minute finalized clip runtime</span>
                </li>
                <li className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <CheckCircle className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span>Interactive kinetic subtitle captions</span>
                </li>
                <li className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <CheckCircle className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span>Sound impact effect & emoji layers</span>
                </li>
                <li className="flex items-center gap-3 text-xs sm:text-sm text-slate-100 font-medium">
                  <AlertCircle className="w-4 h-4 text-orange-400 flex-shrink-0" />
                  <span>Price may vary based on complexity</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => {
                const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Aurgho! I'm looking to order some Short Form Video Edits (starting at ₹400). Can we discuss details?")}`;
                window.open(url, '_blank');
              }}
              className="w-full py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-mono text-xs font-black uppercase tracking-wider shadow-lg active:scale-[0.98] transition-all cursor-pointer text-center block"
            >
              Order Short Form
            </button>
          </motion.div>

          {/* Card 2: Long Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl bg-gradient-to-b from-[#1e293b]/50 to-[#111827]/40 border-2 border-slate-800 p-8 sm:p-10 backdrop-blur-md flex flex-col justify-between overflow-hidden group hover:border-orange-500/20 transition-colors"
          >
            {/* Top decorative gradient bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-amber-500" />

            <div>
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="font-mono text-[10px] text-orange-400 uppercase tracking-widest font-extrabold block">LONG WORKFLOW</span>
                  <h3 className="font-display font-black text-2xl text-white mt-1 uppercase">LONG FORM CONTENT</h3>
                </div>
                
                {/* Special badge */}
                <span className="font-mono text-[9px] text-orange-400 bg-orange-950/60 border border-orange-850 px-2.5 py-1 rounded font-bold uppercase whitespace-nowrap">
                  30s Sample Edit Available
                </span>
              </div>

              {/* Price Line */}
              <div className="flex items-baseline gap-2 mb-6 border-b border-slate-800/60 pb-6 text-left">
                <span className="font-display font-black text-4xl sm:text-5xl text-white tracking-tight">₹800</span>
                <span className="font-sans text-xs text-slate-400 font-medium whitespace-nowrap">Starting Price / Video</span>
              </div>

              {/* Core Attributes */}
              <ul className="space-y-4 mb-8 text-left">
                <li className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <CheckCircle className="w-4 h-4 text-orange-400 flex-shrink-0" />
                  <span>2 to 5 minutes finalized video length</span>
                </li>
                <li className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <CheckCircle className="w-4 h-4 text-orange-400 flex-shrink-0" />
                  <span>Structured storyline storytelling cuts</span>
                </li>
                <li className="flex items-center gap-3 text-xs sm:text-sm text-slate-300">
                  <CheckCircle className="w-4 h-4 text-orange-400 flex-shrink-0" />
                  <span>Fully integrated immersive soundscapes</span>
                </li>
                <li className="flex items-center gap-3 text-xs sm:text-sm text-slate-100 font-medium">
                  <AlertCircle className="w-4 h-4 text-orange-400 flex-shrink-0" />
                  <span>Price may vary based on complexity</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => {
                const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Aurgho! I'm interested in ordering Long Form Video Editing (starting at ₹800). Let's review some details!")}`;
                window.open(url, '_blank');
              }}
              className="w-full py-4 rounded-xl bg-orange-500 hover:bg-orange-400 text-black font-mono text-xs font-black uppercase tracking-wider shadow-lg active:scale-[0.98] transition-all cursor-pointer text-center block"
            >
              Order Long Form
            </button>
          </motion.div>

        </div>

        {/* 2. LIVE ESTIMATOR CONTROLS PANEL */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto"
        >
          
          {/* Left panel volume dials */}
          <div className="lg:col-span-7 bg-[#111827]/30 border border-slate-800/80 p-6 sm:p-8 rounded-2xl flex flex-col justify-between backdrop-blur-md">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-slate-800/50 mb-8 text-left">
                <span className="font-display font-bold text-lg text-slate-100">Interactive Project Estimator</span>
                <button
                  onClick={resetCalculator}
                  className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer font-mono"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Reset
                </button>
              </div>

              {/* Shorts Selector Row */}
              <div className="mb-8 select-none">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-left">
                    <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider bg-cyan-950/40 border border-cyan-900/40 px-2 py-0.5 rounded">ITEM 01</span>
                    <h3 className="font-display font-extrabold text-lg text-white mt-1.5">Short Form Edits</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Captions, zoom cuts, sound sync (₹400/ea)</p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5">
                    <div className="text-left sm:text-right">
                      <span className="text-[10px] text-slate-500 font-mono font-bold block uppercase leading-none">Rate</span>
                      <span className="font-display font-black text-lg text-cyan-400 block mt-1">₹400</span>
                    </div>

                    <div className="flex items-center bg-zinc-950/80 border border-slate-850 p-1 rounded-xl">
                      <button
                        onClick={() => setShortsCount(Math.max(0, shortsCount - 1))}
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-900 transition-colors cursor-pointer active:scale-90"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-10 text-center font-mono font-extrabold text-slate-200">{shortsCount}</span>
                      <button
                        onClick={() => setShortsCount(shortsCount + 1)}
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-900 transition-colors cursor-pointer active:scale-90"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Longs Selector Row */}
              <div className="pt-8 border-t border-slate-800/40 mt-8 select-none">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-left">
                    <span className="text-[10px] font-mono text-orange-400 font-bold uppercase tracking-wider bg-orange-950/40 border border-orange-850 px-2 py-0.5 rounded">ITEM 02</span>
                    <h3 className="font-display font-extrabold text-lg text-white mt-1.5">Long Form Edits (2-5m)</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Full cuts, color balance, storyline sound (₹800/ea)</p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5">
                    <div className="text-left sm:text-right">
                      <span className="text-[10px] text-slate-500 font-mono font-bold block uppercase leading-none">Rate</span>
                      <span className="font-display font-black text-lg text-orange-400 block mt-1">₹800</span>
                    </div>

                    <div className="flex items-center bg-zinc-950/80 border border-slate-850 p-1 rounded-xl">
                      <button
                        onClick={() => setLongsCount(Math.max(0, longsCount - 1))}
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-900 transition-colors cursor-pointer active:scale-90"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-10 text-center font-mono font-extrabold text-slate-200">{longsCount}</span>
                      <button
                        onClick={() => setLongsCount(longsCount + 1)}
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-900 transition-colors cursor-pointer active:scale-90"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Discount Announcement Alert */}
            <div className="mt-8 bg-indigo-950/30 border border-indigo-500/20 p-4 rounded-xl flex items-start gap-3 text-left">
              <AlertCircle className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-white uppercase font-mono tracking-wider">🎁 Volume Project Bonus</span>
                <p className="text-xs text-slate-450 mt-1 font-light leading-relaxed">
                  Orders totaling <span className="text-cyan-400 font-bold">₹3,000 or above</span> instantly trigger an automatic <span className="text-orange-400 font-black font-mono">10% DISCOUNT</span> on total draft deliveries!
                </p>
              </div>
            </div>

          </div>

          {/* Right estimate invoice review sheet */}
          <div className="lg:col-span-5 bg-gradient-to-b from-[#111827]/50 to-[#0A0A0A] border-2 border-slate-800/80 p-6 sm:p-8 rounded-2xl flex flex-col justify-between backdrop-blur-sm">
            <div className="text-left">
              <span className="font-mono text-[9px] text-cyan-400 font-black block tracking-widest uppercase">INVESTMENT SUMMARY</span>
              <h3 className="font-display font-black text-xl text-white mt-1 whitespace-nowrap">Project Estimate</h3>
              
              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between text-xs sm:text-sm py-2 border-b border-slate-800/60">
                  <span className="text-slate-400 font-sans">{shortsCount}x Short Edits</span>
                  <span className="font-mono text-slate-200 font-medium">₹{totalShortsCost}</span>
                </div>
                <div className="flex items-center justify-between text-xs sm:text-sm py-2 border-b border-slate-800/60">
                  <span className="text-slate-400 font-sans">{longsCount}x Long Edits</span>
                  <span className="font-mono text-slate-200 font-medium">₹{totalLongsCost}</span>
                </div>

                {isEligibleForDiscount && (
                  <div className="flex items-center justify-between text-xs sm:text-sm py-2 border-b border-slate-800/60 text-[#22c55e]">
                    <span className="font-sans font-semibold flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 fill-[#22c55e]/10 text-emerald-400" />
                      10% Bulk Discount
                    </span>
                    <span className="font-mono font-extrabold">-₹{discountAmount}</span>
                  </div>
                )}
              </div>

              {/* Total Card */}
              <div className="mt-8 bg-zinc-950/80 border border-slate-850 p-4.5 rounded-xl flex items-center justify-between">
                <div>
                  <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest block leading-none">Net investment</span>
                  <span className="text-2xl sm:text-3xl font-display font-black text-white block mt-1 tracking-tight font-mono">
                    ₹{finalTotal}
                  </span>
                </div>
                {isEligibleForDiscount && (
                  <div className="bg-emerald-950/80 border border-emerald-900 px-2.5 py-1 rounded text-right">
                    <span className="font-mono text-[9px] font-black text-emerald-400 block leading-none">SAVED</span>
                    <span className="text-xs font-mono font-bold text-emerald-300 block mt-0.5">₹{discountAmount}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Actions call */}
            <div className="mt-8 space-y-3">
              <button
                onClick={handleSendWhatsApp}
                disabled={shortsCount === 0 && longsCount === 0}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-mono text-sm font-black uppercase tracking-wider py-4 rounded-xl shadow-xl hover:scale-[1.01] transition-transform cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
              >
                <MessageSquare className="w-4 h-4 fill-white/10" />
                <span>Confirm on WhatsApp</span>
              </button>

              <button
                onClick={copyEstimateToClipboard}
                disabled={shortsCount === 0 && longsCount === 0}
                className="w-full flex items-center justify-center gap-2 bg-zinc-900 border border-slate-800 hover:bg-zinc-800 text-slate-300 hover:text-white py-3 rounded-xl font-mono text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors disabled:opacity-40"
              >
                {copiedText ? (
                  <>
                    <CheckCircle className="w-3.5 h-3.5 text-[#22c55e]" />
                    <span className="text-[#22c55e] font-black">Copied Estimate!</span>
                  </>
                ) : (
                  <>
                    <Clipboard className="w-3.5 h-3.5" />
                    <span>Copy Summary text</span>
                  </>
                )}
              </button>

              <span className="font-mono text-[9px] text-slate-500 text-center block pt-2 leading-relaxed">
                🔒 Estimate confirms immediate discussion. No money is captured in the client portal.
              </span>
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}
