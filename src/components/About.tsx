import React from 'react';
import { motion } from 'motion/react';
import { Award, CheckCircle2, User, Sparkles } from 'lucide-react';
import { STATS, ME_IMAGE_PLACEHOLDER } from '../data';

export default function About() {
  const [imgSrc, setImgSrc] = React.useState(ME_IMAGE_PLACEHOLDER);

  return (
    <section className="py-24 sm:py-32 bg-[#0A0A0A] relative overflow-hidden border-t border-slate-900" id="about">
      {/* Glow circles */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-600/5 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-orange-500/5 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Premium Photo Container */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative mx-auto max-w-sm sm:max-w-md"
            >
              {/* Double border glass decoration */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-cyan-500/20 via-blue-500/20 to-orange-500/20 rounded-3xl blur opacity-60 pointer-events-none" />
              
              <div className="relative rounded-2xl overflow-hidden bg-zinc-950 border border-slate-800/80 aspect-[4/5] shadow-2xl">
                <img
                  src={imgSrc}
                  alt="Aurgho Basu Video Editor Portfolio Workspace"
                  className="w-full h-full object-cover filter brightness-[0.85] contrast-[1.05] hover:brightness-100 transition-all duration-700 hover:scale-[1.02]"
                  onError={() => {
                    // Fallback to high quality workspace photo if me.jpeg isn't loaded correctly yet
                    setImgSrc("https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=600");
                  }}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent pointer-events-none" />
                
                {/* Embedded status labels imitating actual editing tools like Premiere or After Effects */}
                <div className="absolute top-3 left-3 bg-zinc-900/90 border border-slate-800/60 font-mono text-[9px] text-cyan-400 font-bold tracking-wider uppercase px-2.5 py-1 rounded-md shadow-lg backdrop-blur-md">
                  Timeline Master
                </div>
                
                <div className="absolute bottom-3 right-3 bg-zinc-900/95 border border-slate-800/60 p-3 rounded-lg backdrop-blur-md flex items-center gap-2 shadow-lg">
                  <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                  <span className="font-mono text-[10px] text-slate-300">AE & Premiere Pro Locked</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Premium Glass Card details */}
          <div className="lg:col-span-7 flex flex-col text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 self-start bg-zinc-905 border border-zinc-800/80 px-3.5 py-1.5 rounded-full mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500 animate-pulse" />
              <span className="font-mono text-xs text-slate-300 font-semibold uppercase tracking-widest">
                CREATIVE FORCE
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-black text-4xl sm:text-5xl text-white tracking-tight leading-none mb-8"
            >
              Who Am I?
            </motion.h2>

            {/* Glass Card content */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-[#111827]/40 border border-slate-800/85 p-6 sm:p-8 rounded-2xl backdrop-blur-md shadow-2xl relative mb-10 overflow-hidden group"
            >
              {/* Corner ambient glare */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/10 to-transparent blur-md pointer-events-none" />

              <p className="font-sans text-base sm:text-lg text-slate-200 leading-relaxed mb-6 font-medium">
                I specialize in cinematic editing, motion graphics, dynamic captions, storytelling, transitions, sound design, and social media content.
              </p>
              
              <p className="font-sans text-sm sm:text-base text-slate-400 leading-relaxed font-light">
                Every video is a critical conversion funnel. I focus on creating engaging, high-retention content that increases watch time, satisfies algorithmic markers, and boosts audience retention to turn ordinary footage into premium marketing visual gold.
              </p>

              {/* Check bullet highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-6 border-t border-slate-800/60 text-left">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800">
                    <CheckCircle2 className="w-3 h-3" />
                  </div>
                  <span className="font-sans text-xs text-slate-300 font-medium">Cinematic Grade LUT-Curve Matching</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800">
                    <CheckCircle2 className="w-3 h-3" />
                  </div>
                  <span className="font-sans text-xs text-slate-300 font-medium">Dynamic Pattern Interrupters</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800">
                    <CheckCircle2 className="w-3 h-3" />
                  </div>
                  <span className="font-sans text-xs text-slate-300 font-medium">Immersive Audio SFX Mixing</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800">
                    <CheckCircle2 className="w-3 h-3" />
                  </div>
                  <span className="font-sans text-xs text-slate-300 font-medium">Social viral optimization hacks</span>
                </div>
              </div>
            </motion.div>

            {/* Grid stats with animated visual borders */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 bg-zinc-950 border border-slate-800 p-6 rounded-2xl relative z-10 shadow-lg">
              {STATS.map((stat, i) => (
                <div key={i} className="flex flex-col text-left border-r last:border-r-0 border-slate-800/60 last:border-none pr-2">
                  <span className="text-2xl sm:text-3xl font-display font-black bg-gradient-to-r from-cyan-400 via-blue-400 to-orange-400 bg-clip-text text-transparent">
                    {stat.value}
                  </span>
                  <span className="font-sans text-[10px] text-slate-400 uppercase tracking-wider mt-1 font-semibold leading-tight">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
