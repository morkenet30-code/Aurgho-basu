import React from 'react';
import { motion } from 'motion/react';
import { 
  Zap, 
  Instagram, 
  Sparkles, 
  Type, 
  Layers, 
  Music, 
  Video, 
  Home, 
  Tv, 
  Share2,
  Cpu
} from 'lucide-react';
import { SERVICES_LIST } from '../data';

// Map icon string representation to lucide React components
const iconMap: Record<string, React.ComponentType<any>> = {
  Zap: Zap,
  Instagram: Instagram,
  Sparkles: Sparkles,
  Type: Type,
  Layers: Layers,
  Music: Music,
  Video: Video,
  Home: Home,
  Tv: Tv,
  Share2: Share2,
};

export default function Services() {
  return (
    <section className="py-24 sm:py-32 bg-[#090d19] relative overflow-hidden border-t border-slate-900" id="services">
      {/* Absolute glow effects mimicking Apple-style launch glows */}
      <div className="absolute top-1/4 right-[10%] w-[400px] h-[400px] bg-cyan-500/5 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 left-[10%] w-[350px] h-[350px] bg-orange-500/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 bg-zinc-950 border border-slate-800 px-3.5 py-1 rounded-full mb-4"
          >
            <Cpu className="w-4.5 h-4.5 text-orange-400 rotate-45" />
            <span className="font-mono text-[10px] text-slate-300 font-bold uppercase tracking-widest">
              PROFESSIONAL SCOPE
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-none mb-6"
          >
            My Practical Services
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-sans text-base text-slate-400 max-w-2xl mx-auto leading-relaxed"
          >
            I pack every order with high sensory retention components. Here's exactly how I configure raw footage to dominate viewer timelines.
          </motion.p>
        </div>

        {/* 10 Services Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {SERVICES_LIST.map((service, idx) => {
            const IconComp = iconMap[service.iconName] || Sparkles;
            return (
              <motion.div
                key={service.id}
                id={`service-card-${service.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group relative bg-[#111827]/40 border border-slate-800/80 p-6 rounded-2xl backdrop-blur-md flex flex-col justify-between hover:border-transparent transition-all duration-300"
              >
                {/* Custom glowing background behind hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/10 via-transparent to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                
                {/* Thin outline border animation mirroring premium agency styles */}
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-blue-500 to-orange-500 opacity-0 group-hover:opacity-100 blur-[2px] transition-opacity duration-300 pointer-events-none -z-10" />
                <div className="absolute inset-0 rounded-2xl bg-[#090d19] opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />

                <div>
                  {/* Icon Block with subtle color background */}
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-slate-950 border border-slate-800 text-cyan-400 group-hover:text-orange-400 transition-colors duration-300 mb-6 shadow-md">
                    <IconComp className="w-5 h-5" />
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-bold text-base text-white group-hover:text-cyan-300 transition-colors duration-300 leading-tight">
                    {service.title}
                  </h3>

                  {/* Details short description */}
                  <p className="font-sans text-xs sm:text-[13px] text-slate-400 leading-relaxed mt-3 font-light">
                    {service.description}
                  </p>
                </div>

                {/* Accent mini indicator dot at bottom */}
                <div className="mt-6 pt-4 border-t border-slate-800/40 flex justify-between items-center text-[10px] font-mono text-slate-500">
                  <span className="uppercase tracking-widest font-semibold group-hover:text-cyan-400 transition-colors">ACTIVE SCOPE</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-800 group-hover:bg-orange-500 transition-all duration-300 scale-100 group-hover:scale-125" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
