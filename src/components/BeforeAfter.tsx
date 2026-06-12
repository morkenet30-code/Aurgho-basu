import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sliders, CheckCircle, Sparkles } from 'lucide-react';

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 - 100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Handle coordination math for dragging
  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Add mouseup/mousemove listeners to document to handle dragging outside container safely
  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <section className="py-24 sm:py-32 bg-[#0A0A0A] border-t border-slate-900 relative overflow-hidden" id="before-after">
      {/* Dynamic ambient lights */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-orange-600/5 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/2 right-1/4 w-96 h-96 bg-cyan-500/5 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Title block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 bg-zinc-950 border border-slate-800/80 px-3.5 py-1.5 rounded-full mb-4"
          >
            <Sliders className="w-3.5 h-3.5 text-cyan-400 rotate-90" />
            <span className="font-mono text-[10px] text-slate-300 font-bold uppercase tracking-widest">
              INTERACTIVE COMPREHENSION
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-none mb-6"
          >
            Before vs Final Edit
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-sans text-base text-slate-400 max-w-xl mx-auto"
          >
            Drag the visual slider sideways to compare raw flat footage with a fully color-graded, motion-infused finish.
          </motion.p>
        </div>

        {/* Interactive Comparison Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative aspect-video w-full rounded-2xl overflow-hidden border border-slate-800 shadow-2xl select-none"
          ref={containerRef}
        >
          {/* 1. BEFORE (Raw segment, low color, flat S-Log look) */}
          <div className="absolute inset-0 w-full h-full">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200"
              alt="Raw dull camera footage"
              className="absolute inset-0 w-full h-full object-cover filter brightness-[0.9] saturate-[0.35] contrast-[0.8]"
              draggable={false}
            />
            {/* Flat overlay simulates log file green/gray shading */}
            <div className="absolute inset-0 bg-[#3a443c]/10 mix-blend-color pointer-events-none" />
            
            {/* Tag label */}
            <span className="absolute bottom-4 left-4 z-20 font-mono text-xs text-slate-400 font-bold bg-black/75 px-3 py-1.5 rounded-md border border-slate-800 shadow-md">
              RAW S-LOG FOOTAGE
            </span>
          </div>

          {/* 2. AFTER (High grade, dynamic titles, neon accents, captions) */}
          <div
            className="absolute inset-y-0 left-0 right-0 h-full overflow-hidden z-10"
            style={{ width: `${sliderPosition}%` }}
          >
            {/* We must set width of img to container's width so image doesn't scale strangely while dragging */}
            <div className="absolute inset-0 min-w-full h-full aspect-video" style={{ width: containerRef.current?.getBoundingClientRect().width || '100%' }}>
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200"
                alt="Final edited property image"
                className="absolute inset-0 w-full h-full object-cover filter brightness-[1.1] saturate-[1.25] contrast-[1.1]"
                draggable={false}
              />
              {/* Premium color overlay */}
              <div className="absolute inset-0 bg-blue-500/5 mix-blend-overlay pointer-events-none" />
              
              {/* Simulated vibrant motion layers */}
              <div className="absolute bottom-[20%] left-[8%] z-10 max-w-[50%] p-4 rounded-xl bg-black/60 border border-cyan-500/30 shadow-lg backdrop-blur-md flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                <div className="text-left">
                  <span className="font-mono text-[9px] text-cyan-400 font-black block tracking-wider uppercase">DYNAMIC CAPTION</span>
                  <p className="font-display font-extrabold text-[#f3f4f6] text-sm sm:text-base tracking-tight italic mt-0.5 whitespace-nowrap">
                    "This house is <span className="text-orange-400 text-lg uppercase font-black">STUNNING</span>"
                  </p>
                </div>
              </div>

              {/* Luminous light rays */}
              <div className="absolute top-0 right-1/4 w-[120px] h-[300px] bg-gradient-to-b from-cyan-400/20 to-transparent skew-x-12 opacity-80 pointer-events-none" />
              <div className="absolute top-0 right-1/3 w-[60px] h-[300px] bg-gradient-to-b from-orange-400/10 to-transparent skew-x-12 opacity-60 pointer-events-none" />

              {/* Tag label */}
              <span className="absolute bottom-4 right-4 z-20 font-mono text-xs text-orange-400 font-bold bg-zinc-950/90 px-3 py-1.5 rounded-md border border-orange-500/30 shadow-md whitespace-nowrap">
                ★ FINAL PREMIUM EDIT
              </span>
            </div>
          </div>

          {/* 3. SLIDER DRAW HANDLE */}
          <div
            className="absolute inset-y-0 z-30 w-1 bg-gradient-to-b from-cyan-400 via-blue-500 to-orange-400 cursor-ew-resize flex items-center justify-center pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
            <div
              className="w-12 h-12 rounded-full bg-zinc-950 border-2 border-cyan-400 flex items-center justify-center shadow-2xl pointer-events-auto hover:bg-zinc-900 active:scale-95 transition-all"
              onMouseDown={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onTouchStart={(e) => {
                setIsDragging(true);
              }}
            >
              <div className="flex gap-1">
                <div className="w-1 h-4 rounded-full bg-slate-400" />
                <div className="w-1 h-4 rounded-full bg-slate-400" />
              </div>
            </div>
          </div>

          {/* Indicator helper overlay instruction */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-black/65 px-4 py-1.5 rounded-full z-20 pointer-events-none border border-slate-800 backdrop-blur-sm">
            <span className="font-sans text-[10px] text-slate-300 font-medium">Drag slider Left or Right</span>
          </div>

        </motion.div>

        {/* Benefits summary list banner */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
          <div className="flex items-center gap-2.5 text-left p-3.5 bg-[#111827]/40 border border-slate-800/80 rounded-xl">
            <div className="w-8 h-8 rounded-lg bg-zinc-950 flex items-center justify-center text-cyan-400 border border-slate-800">
              <span className="text-xs font-mono font-bold">1</span>
            </div>
            <div>
              <span className="text-xs font-bold text-white block uppercase font-mono tracking-wider">Log Normalization</span>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5 leading-snug">Restores flat gray colors into rich 10-bit cinema levels.</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 text-left p-3.5 bg-[#111827]/40 border border-slate-800/80 rounded-xl">
            <div className="w-8 h-8 rounded-lg bg-zinc-950 flex items-center justify-center text-cyan-400 border border-slate-800">
              <span className="text-xs font-mono font-bold">2</span>
            </div>
            <div>
              <span className="text-xs font-bold text-white block uppercase font-mono tracking-wider">Visual FX Injection</span>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5 leading-snug">Adds glow highlights and transitions to secure instant loop eyes.</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 text-left p-3.5 bg-[#111827]/40 border border-slate-800/80 rounded-xl">
            <div className="w-8 h-8 rounded-lg bg-zinc-950 flex items-center justify-center text-cyan-400 border border-slate-800">
              <span className="text-xs font-mono font-bold">3</span>
            </div>
            <div>
              <span className="text-xs font-bold text-white block uppercase font-mono tracking-wider">Pacing Acceleration</span>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5 leading-snug">Slashes empty gaps and triggers rapid zoom-actions automatically.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
