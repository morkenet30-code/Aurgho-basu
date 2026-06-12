import React from 'react';
import { motion } from 'motion/react';
import { Smartphone, Shield, ArrowRight, Sparkles, MessageSquare, HelpCircle } from 'lucide-react';
import { WORKFLOW_STEPS, WHATSAPP_NUMBER } from '../data';

export default function Workflow() {
  const handleWhatsAppStep = () => {
    const text = encodeURIComponent("Hey Aurgho! I'm interested in starting a project. Let's send over some raw footage to lock down step 1 of the workflow.");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
  };

  return (
    <section className="py-24 sm:py-32 bg-[#0A0A0A] border-t border-slate-900 relative overflow-hidden" id="workflow">
      {/* Glow shapes */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-blue-600/5 blur-[125px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-orange-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 bg-zinc-950 border border-slate-800 px-3.5 py-1.5 rounded-full mb-4"
          >
            <Smartphone className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-[10px] text-slate-300 font-bold uppercase tracking-widest">
              COLLABORATIVE PROCESS
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-none mb-6"
          >
            Workflow Timeline
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-sans text-base text-slate-400 max-w-2xl mx-auto"
          >
            A cohesive 5-step interactive pipeline mapped out to secure full style alignment with zero speed roadblocks.
          </motion.p>
        </div>

        {/* 5-Step Timeline Cards with Connection Trails */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mt-12 relative items-stretch">
          
          {WORKFLOW_STEPS.map((step, idx) => (
            <motion.div
              key={step.step}
              id={`step-${step.step}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className="group relative bg-[#111827]/30 border border-slate-800/80 p-6 rounded-2xl flex flex-col justify-between hover:border-cyan-500/20 hover:bg-slate-950/20 transition-all duration-300"
            >
              {/* Connector line trail layout (visible in desktop grids only) */}
              {idx < 4 && (
                <div className="hidden md:block absolute top-[2.25rem] right-[-14px] w-7 h-0.5 border-t border-dashed border-slate-800 group-hover:border-slate-700 pointer-events-none z-10" />
              )}

              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-800/60 mb-5">
                  {/* Step ID Index */}
                  <span className="font-display font-black text-4xl text-slate-800 group-hover:text-cyan-500/15 select-none transition-colors duration-300">
                    {step.step}
                  </span>
                  {/* Small tag */}
                  <span className="font-mono text-[9px] text-[#06b6d4] bg-cyan-950/40 border border-cyan-900/40 px-2 py-0.5 rounded font-semibold whitespace-nowrap">
                    {step.badge}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-base text-white group-hover:text-cyan-300 transition-colors duration-200 text-left">
                  {step.title}
                </h3>

                {/* Detail Description */}
                <p className="font-sans text-xs sm:text-[13px] text-slate-400 mt-3 leading-relaxed font-light text-left">
                  {step.description}
                </p>
              </div>

              {/* Secure tag footer block line */}
              <div className="mt-8 pt-3 border-t border-slate-800/45 flex items-center justify-between text-[10px] font-mono text-slate-500">
                <span className="flex items-center gap-1 font-semibold uppercase tracking-wider">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  STABLE GATE
                </span>
                <span>Active</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Warning Highlight Block */}
        <div className="mt-12 bg-gradient-to-r from-emerald-950/20 via-zinc-950/40 to-zinc-950/40 border border-emerald-500/20 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4 text-left">
            <div className="hidden sm:flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-950 border border-emerald-900/50 text-[#22c55e] flex-shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-display font-bold text-base text-white">Why I prioritize the WhatsApp Pipeline?</h4>
              <p className="font-sans text-xs sm:text-sm text-slate-400 mt-1 max-w-xl font-light">
                Standard messengers or emails compress file structures, throwing away critical pixel shades and bitrates. Standardizing on <strong>WhatsApp Documents</strong> completely bypasses scaling, preserving 100% video sharpness.
              </p>
            </div>
          </div>

          <button
            onClick={handleWhatsAppStep}
            className="flex items-center justify-center gap-2 bg-zinc-950 hover:bg-zinc-900 border border-slate-850 hover:border-emerald-500/30 text-slate-300 hover:text-[#22c55e] px-6 py-3 rounded-xl font-mono text-xs font-black uppercase tracking-wider cursor-pointer duration-150 w-full sm:w-auto"
          >
            <MessageSquare className="w-4 h-4 text-[#22c55e]" />
            <span>Consult Workflow</span>
          </button>
        </div>

      </div>
    </section>
  );
}
