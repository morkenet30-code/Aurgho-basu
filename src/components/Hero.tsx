import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Play, ArrowUpRight, MessageSquare, Sparkles, ChevronDown } from 'lucide-react';
import { WHATSAPP_NUMBER, ME_IMAGE_PLACEHOLDER } from '../data';

export default function Hero() {
  const [imgSrc, setImgSrc] = useState(ME_IMAGE_PLACEHOLDER);
  const [particleArray, setParticleArray] = useState<{id: number, left: number, top: number, size: number, delay: number, duration: number}[]>([]);

  // Pre-generate pseudo-random particles on the client side at mount to avoid SSR hydration mismatches
  useEffect(() => {
    const generated = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 6 + 4,
      delay: Math.random() * 5,
      duration: Math.random() * 10 + 12
    }));
    setParticleArray(generated);
  }, []);

  const handleContactClick = () => {
    const text = encodeURIComponent("Hey Aurgho! I checked out your premium editor portfolio and would love to collaborate on some video projects. I have raw footage ready!");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
  };

  return (
    <section className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden pt-20" id="hero">
      
      {/* 1. CINEMATIC BACKGROUND IMAGE WORKSPACE */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Parallax layer with transform-gpu and scale to cover boundaries */}
        <div className="absolute inset-0 scale-105 select-none opacity-45">
          <img
            src={imgSrc}
            alt="Aurgho Basu Video Editing Studio Workspace"
            className="w-full h-full object-cover filter brightness-[0.4] saturate-[0.8] contrast-[1.1] scale-100"
            onError={() => {
              // High-end backups in case file is absent or fails
              setImgSrc("https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=1200");
            }}
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Cinematic dark overlays & depth blurs */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-black z-1" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-black z-1" />
        <div className="absolute inset-0 backdrop-blur-[5px] z-1" />

        {/* 2. BLUE AND ORANGE AMBIENT LIGHT FLOATING GLOWS */}
        <div className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] bg-indigo-500/20 blur-[150px] animate-pulse z-2 rounded-full pointer-events-none" style={{ animationDuration: '8s' }} />
        <div className="absolute top-[30%] -right-[10%] w-[45vw] h-[45vw] bg-amber-500/10 blur-[140px] animate-pulse z-2 rounded-full pointer-events-none" style={{ animationDuration: '12s' }} />
        <div className="absolute bottom-[10%] left-[20%] w-[35vw] h-[35vw] bg-[#0c4a6e]/15 blur-[120px] z-2 rounded-full pointer-events-none" />

        {/* 3. FLOATING PARTICLES */}
        <div className="absolute inset-0 z-2">
          {particleArray.map((particle) => (
            <motion.div
              key={particle.id}
              className="absolute rounded-full bg-cyan-400/20 shadow-[0_0_8px_rgba(34,211,238,0.5)]"
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
              }}
              animate={{
                y: [0, -60, 0],
                x: [0, 20, 0],
                opacity: [0.1, 0.7, 0.1],
              }}
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </div>

      {/* CORE HERO CONTENT LAYER */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
        
        {/* Soft animated premium glow tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-950/80 border border-slate-800 shadow-[0_0_15px_rgba(6,182,212,0.15)] mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse fill-amber-500" />
          <span className="font-mono text-[9px] sm:text-xs text-slate-300 font-bold uppercase tracking-[0.25em]">
            CONTENT EDITOR & MOTION GRAPHICS DESIGNER
          </span>
        </motion.div>

        {/* Main Display Title */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display font-black text-5xl sm:text-7xl lg:text-9xl tracking-tight text-white uppercase leading-none drop-shadow-2xl"
        >
          AURGHO BASU
        </motion.h1>

        {/* Professional Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-sans font-extrabold text-lg sm:text-2xl lg:text-3xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-orange-400 leading-tight max-w-3xl mt-6 italic"
        >
          Transforming Raw Footage Into Content That Captures Attention.
        </motion.p>

        {/* Description body */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-sans text-sm sm:text-base text-slate-300 max-w-2xl mt-6 leading-relaxed font-light"
        >
          I help creators, businesses, real estate agents, brands, and influencers turn ordinary footage into premium content that gets noticed.
        </motion.p>

        {/* Luxury CTA Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-4 mt-10 w-full sm:w-auto"
        >
          {/* Work / Showcase Scroll button */}
          <a
            href="#portfolio"
            id="hero-cta-portfolio"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-mono text-sm font-black uppercase tracking-wider shadow-lg shadow-cyan-500/20 active:scale-[0.98] transition-all duration-150"
          >
            <Play className="w-4 h-4 fill-black" />
            <span>View My Work</span>
          </a>

          {/* Contact Scroll / Direct trigger button */}
          <button
            onClick={handleContactClick}
            id="hero-cta-contact"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-zinc-950 hover:bg-zinc-900 text-white font-mono text-sm font-bold uppercase tracking-wider border border-slate-800 hover:border-slate-600 active:scale-[0.98] transition-all duration-150 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-orange-400" />
            <span>Contact Me</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
          </button>
        </motion.div>

        {/* Ambient Arrow scroll tip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 pointer-events-none"
        >
          <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest font-bold">Scroll to Explore</span>
          <ChevronDown className="w-4 h-4 text-slate-400 animate-bounce" />
        </motion.div>

      </div>
    </section>
  );
}
