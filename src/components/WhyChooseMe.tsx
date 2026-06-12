import React from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  MessageSquareCode, 
  BookOpen, 
  Workflow, 
  Crosshair, 
  Award, 
  Heart,
  ShieldAlert
} from 'lucide-react';
import { WHY_CHOOSE_ME } from '../data';

// Map icon strings to Lucide components
const iconMap: Record<string, React.ComponentType<any>> = {
  MonitorSparkles: Sparkles,
  MessageCircleCode: MessageSquareCode,
  BookOpen: BookOpen,
  Workflow: Workflow,
  Crosshair: Crosshair,
  Award: Award,
  Heart: Heart,
};

export default function WhyChooseMe() {
  return (
    <section className="py-24 sm:py-32 bg-[#090d19]/80 border-t border-slate-900 relative overflow-hidden" id="why-choose-me">
      {/* Visual neon circles */}
      <div className="absolute top-1/2 left-10 w-80 h-80 bg-blue-600/5 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-orange-500/5 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 bg-zinc-950 border border-slate-800/80 px-3.5 py-1.5 rounded-full mb-4"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-orange-400" />
            <span className="font-mono text-[10px] text-slate-300 font-bold uppercase tracking-widest">
              QUALITATIVE DIFFERENTIATOR
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-none mb-6"
          >
            Why Choose Me?
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-sans text-base text-slate-400 max-w-2xl mx-auto leading-relaxed"
          >
            I run a dedicated editor suite focused purely on increasing watch metrics, audience retaining, and digital brand authority.
          </motion.p>
        </div>

        {/* 7 core traits bento flow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 max-w-6xl mx-auto items-stretch">
          {WHY_CHOOSE_ME.map((trait, idx) => {
            const IconComp = iconMap[trait.iconName] || Sparkles;
            
            // Generate standard grid span layout to have a beautiful bento style!
            // First 3 items span 4 columns, next 4 items handle nice spans too.
            let gridSpan = "lg:col-span-4";
            if (idx === 3 || idx === 4) {
              gridSpan = "lg:col-span-6";
            } else if (idx === 5 || idx === 6) {
              gridSpan = "lg:col-span-6"; // makes it beautiful!
            }

            return (
              <motion.div
                key={idx}
                id={`why-card-${idx}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={`${gridSpan} relative bg-[#111827]/40 border border-slate-800/80 p-6 sm:p-8 rounded-2xl backdrop-blur-sm flex flex-col justify-between group overflow-hidden`}
              >
                {/* Thin glow edge on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-cyan-500/5 via-transparent to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                
                <div className="text-left">
                  {/* Icon Block */}
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 text-cyan-400 group-hover:text-orange-400 transition-colors duration-300 mb-5 shadow-inner">
                    <IconComp className="w-5 h-5" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="font-display font-bold text-lg text-white group-hover:text-cyan-300 transition-colors duration-200">
                    {trait.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed mt-2.5 font-light">
                    {trait.description}
                  </p>
                </div>

                {/* Aesthetic corner tag decoration */}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none">
                  <IconComp className="w-16 h-16 text-slate-700" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
