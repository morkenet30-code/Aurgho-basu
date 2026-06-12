import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, Sparkles, MessageSquare, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto sliding carousel interval (5 seconds)
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section className="py-24 sm:py-32 bg-[#090d19]/90 border-t border-slate-900 absolute-position relative overflow-hidden" id="testimonials">
      {/* Background visual neon orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-600/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 bg-zinc-950 border border-slate-800 px-3.5 py-1 rounded-full mb-4"
          >
            <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono text-[10px] text-slate-300 font-bold uppercase tracking-widest">
              CLIENT TESTIMONIALS
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-none mb-6"
          >
            What Creators Say
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-sans text-base text-slate-400 max-w-xl mx-auto leading-relaxed"
          >
            True reviews from creators and brands detailing their workflow shifts, viewer retention stats, and audience growth metrics.
          </motion.p>
        </div>

        {/* Carousel Showcase Stage */}
        <div className="relative min-h-[360px] sm:min-h-[280px] max-w-4xl mx-auto flex items-center justify-center">
          
          {/* Manual Navigation - Prev Arrow */}
          <button 
            onClick={handlePrev}
            className="hidden sm:flex absolute left-[-60px] w-12 h-12 rounded-full bg-zinc-950 hover:bg-zinc-900 border border-slate-800 text-slate-400 hover:text-white items-center justify-center cursor-pointer z-10 hover:scale-105 duration-150"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Interactive sliding box with Framer Animation */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="w-full relative rounded-3xl bg-[#111827]/40 border border-slate-800/85 p-8 sm:p-12 backdrop-blur-md shadow-2xl overflow-hidden text-left"
            >
              {/* Double backdrop quotes */}
              <Quote className="absolute top-6 right-8 w-24 h-24 text-cyan-400/5 rotate-180 pointer-events-none" />

              <div className="flex flex-col sm:flex-row sm:items-start gap-8 relative z-10">
                {/* Client Avatar Graphic */}
                <div className="relative flex-shrink-0">
                  <div className="absolute -inset-1.5 bg-gradient-to-tr from-cyan-400 to-orange-400 rounded-full blur-[3px] opacity-40" />
                  <img
                    src={TESTIMONIALS[activeIndex].avatar}
                    alt={TESTIMONIALS[activeIndex].name}
                    className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border border-slate-900 shadow-md"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-[-4px] right-[-4px] bg-cyan-500 text-black rounded-full p-1.5 shadow-md">
                    <Sparkles className="w-3.5 h-3.5 fill-black" />
                  </div>
                </div>

                <div className="flex flex-col justify-between h-full">
                  {/* Rating Stars Bar */}
                  <div className="flex gap-1 mb-4 select-none">
                    {Array.from({ length: TESTIMONIALS[activeIndex].rating }).map((_, starIdx) => (
                      <span key={starIdx} className="text-amber-400 text-sm">★</span>
                    ))}
                  </div>

                  {/* Testimonial Text Content */}
                  <p className="font-sans text-sm sm:text-base text-slate-200 leading-relaxed italic font-light">
                    "{TESTIMONIALS[activeIndex].content}"
                  </p>

                  {/* Metadata and name */}
                  <div className="mt-6 pt-6 border-t border-slate-800/60 text-left">
                    <h4 className="font-display font-bold text-base text-white">
                      {TESTIMONIALS[activeIndex].name}
                    </h4>
                    <span className="font-mono text-xs text-slate-400 mt-1 block">
                      {TESTIMONIALS[activeIndex].company}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Manual Navigation - Next Arrow */}
          <button 
            onClick={handleNext}
            className="hidden sm:flex absolute right-[-60px] w-12 h-12 rounded-full bg-zinc-950 hover:bg-zinc-900 border border-slate-800 text-slate-400 hover:text-white items-center justify-center cursor-pointer z-10 hover:scale-105 duration-150"
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

        </div>

        {/* Carousel indicators dot handles */}
        <div className="flex items-center justify-center gap-2 mt-8 select-none">
          {TESTIMONIALS.map((_, dotIdx) => (
            <button
              key={dotIdx}
              onClick={() => setActiveIndex(dotIdx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === dotIdx 
                  ? "w-8 bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.5)]" 
                  : "bg-slate-700 hover:bg-slate-500"
              }`}
              aria-label={`Slide target ${dotIdx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
