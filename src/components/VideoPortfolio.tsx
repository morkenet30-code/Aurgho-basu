import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, X, ExternalLink, Film, Clock, Heart, Sparkles, AlertCircle } from 'lucide-react';
import { VIDEO_SAMPLES } from '../data';

// Highly reliable, unblocked CORS-friendly fallback streaming files
const FALLBACK_VIDEOS: Record<string, string> = {
  "short1": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  "short2": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  "short3": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
  "short4": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  "short5": "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"
};

const CATEGORIES = ["All", "Reels", "Motion Graphics", "Real Estate", "YouTube", "Commercial"];

export default function VideoPortfolio() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [activeLightboxVideo, setActiveLightboxVideo] = useState<typeof VIDEO_SAMPLES[0] | null>(null);
  const [videoSrc, setVideoSrc] = useState<string>("");
  const [hasError, setHasError] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const videoPlayerRef = useRef<HTMLVideoElement>(null);

  // Filter video list based on choice
  const filteredSamples = VIDEO_SAMPLES.filter(sample => {
    if (selectedFilter === "All") return true;
    return sample.category === selectedFilter;
  });

  // Sync video source when lightbox is activated
  useEffect(() => {
    if (activeLightboxVideo) {
      setVideoSrc(activeLightboxVideo.videoUrl);
      setHasError(false);
      setIsBuffering(true);
    } else {
      setVideoSrc("");
    }
  }, [activeLightboxVideo]);

  // Handle source errors (e.g. 0-byte raw files, offline pathing, etc.)
  const handleVideoError = () => {
    if (!activeLightboxVideo) return;
    
    const fallbackUrl = FALLBACK_VIDEOS[activeLightboxVideo.id] || "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4";
    
    if (videoSrc !== fallbackUrl) {
      console.log(`Video load failed for local asset: ${videoSrc}. Engaging high-speed Google cloud fallback stream: ${fallbackUrl}`);
      setVideoSrc(fallbackUrl);
      setHasError(true);
    }
    setIsBuffering(false);
  };

  return (
    <section className="py-24 sm:py-32 bg-[#0A0A0A] relative overflow-hidden border-t border-slate-900" id="portfolio">
      {/* Decorative vector meshes */}
      <div className="absolute top-0 right-1/4 w-[350px] h-[350px] bg-cyan-600/5 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 left-[10%] w-[380px] h-[380px] bg-orange-500/5 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 bg-zinc-950 border border-slate-800 px-3.5 py-1 rounded-full mb-4"
          >
            <Film className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-[10px] text-slate-300 font-bold uppercase tracking-widest">
              FEATURED WORK
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-none mb-6"
          >
            Cinematic Action Showcase
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-sans text-base text-slate-400 max-w-2xl mx-auto"
          >
            Meticulously structured timelines built to lock eyes instantly. Click on any template card to open our high-gloss visual lightbox player.
          </motion.p>
        </div>

        {/* Categories / Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 sm:mb-16">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              id={`filter-btn-${category.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setSelectedFilter(category)}
              className={`font-mono text-xs font-semibold px-4 py-2 rounded-full border transition-all cursor-pointer ${
                selectedFilter === category
                  ? "bg-cyan-500 text-black border-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.3)]"
                  : "bg-zinc-950 text-slate-400 border-zinc-800 hover:text-white hover:border-slate-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid Cards Container */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredSamples.map((sample) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={sample.id}
                id={`featured-card-${sample.id}`}
                onClick={() => setActiveLightboxVideo(sample)}
                className="group relative bg-[#111827]/40 border border-slate-800/80 rounded-2xl overflow-hidden shadow-2xl cursor-pointer hover:border-cyan-500/30 transition-all duration-300 transform-gpu"
              >
                {/* Image Wrapper Aspect ratio 9:16 vertical cards */}
                <div className="relative aspect-[9/16] overflow-hidden bg-black">
                  <img
                    src={sample.thumbnail}
                    alt={sample.title}
                    className="w-full h-full object-cover group-hover:scale-105 duration-700 brightness-95"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Color glow glass overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-slate-905/10 group-hover:via-black/10 transition-colors pointer-events-none" />

                  {/* Play circle trigger center */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-14 h-14 rounded-full bg-cyan-400/90 hover:bg-cyan-400 text-black flex items-center justify-center shadow-lg transition-transform duration-300 transform scale-90 group-hover:scale-100">
                      <Play className="w-6 h-6 fill-black translate-x-0.5" />
                    </div>
                  </div>

                  {/* Duration marker top right */}
                  <div className="absolute top-4 right-4 bg-zinc-950/80 border border-slate-800 backdrop-blur-sm px-2.5 py-1 rounded-md flex items-center gap-1.5 shadow-lg">
                    <Clock className="w-3.5 h-3.5 text-orange-400" />
                    <span className="font-mono text-[10px] text-slate-300 font-bold">{sample.duration}</span>
                  </div>

                  {/* Highlight tag top left */}
                  <div className="absolute top-4 left-4">
                    <span className="font-mono text-[9px] text-[#06b6d4] bg-cyan-950/80 border border-cyan-800/80 backdrop-blur-sm px-2.5 py-1 rounded-md font-bold tracking-wide uppercase">
                      {sample.category}
                    </span>
                  </div>

                  {/* Detail details overlay bottom */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-left">
                    <span className="font-mono text-[10px] text-orange-400 font-black block tracking-widest uppercase mb-1 drop-shadow-md">
                      {sample.highlight}
                    </span>
                    <h3 className="font-display font-bold text-xl text-white tracking-tight leading-snug group-hover:text-cyan-300 transition-colors whitespace-nowrap overflow-hidden text-ellipsis">
                      {sample.title}
                    </h3>
                    <p className="font-sans text-xs text-slate-400 mt-2 font-light line-clamp-2">
                      {sample.description}
                    </p>

                    {/* Features list bullet layout capsules */}
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {sample.features.slice(0, 2).map((feature, fIdx) => (
                        <span key={fIdx} className="font-mono text-[9px] text-slate-300 bg-zinc-900 border border-slate-800/85 px-2 py-0.5 rounded">
                          {feature}
                        </span>
                      ))}
                      {sample.features.length > 2 && (
                        <span className="font-mono text-[9px] text-slate-500 bg-zinc-900/50 px-1.5 py-0.5 rounded">
                          +{sample.features.length - 2} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty status check */}
        {filteredSamples.length === 0 && (
          <div className="text-center py-12 bg-zinc-950 border border-slate-900 rounded-2xl max-w-xl mx-auto mt-8 p-8">
            <AlertCircle className="w-8 h-8 text-slate-500 mx-auto mb-3" />
            <span className="font-mono text-xs text-slate-400 block font-bold">NO MATCHING CLIPS</span>
            <p className="text-xs text-slate-500 mt-1">Check back later as I populate more templates into this category.</p>
          </div>
        )}

      </div>

      {/* PREMIUM LIGHTBOX PLAYER OVERLAY */}
      <AnimatePresence>
        {activeLightboxVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-neutral-950/95 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-6"
          >
            {/* Close trigger overlay background click */}
            <div className="absolute inset-0" onClick={() => setActiveLightboxVideo(null)} />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-4xl bg-zinc-950 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl z-10 grid grid-cols-1 md:grid-cols-12"
            >
              {/* Close Button top-right absolute */}
              <button
                onClick={() => setActiveLightboxVideo(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 border border-slate-800 hover:border-white text-slate-300 hover:text-white flex items-center justify-center cursor-pointer shadow-lg transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Video Player Segment - Left (Spans 7 Cols out of 12) */}
              <div className="md:col-span-7 relative bg-black aspect-[9/16] md:aspect-auto md:h-[650px] flex items-center justify-center overflow-hidden border-r border-slate-900">
                {videoSrc ? (
                  <video
                    ref={videoPlayerRef}
                    key={videoSrc}
                    src={videoSrc}
                    autoPlay
                    controls
                    playsInline
                    className="w-full h-full object-contain"
                    onWaiting={() => setIsBuffering(true)}
                    onCanPlay={() => setIsBuffering(false)}
                    onPlaying={() => setIsBuffering(false)}
                    onLoadedData={() => setIsBuffering(false)}
                    onError={handleVideoError}
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400" />
                  </div>
                )}

                {/* Live buffering bar loader */}
                {isBuffering && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px] flex flex-col items-center justify-center z-10">
                    <div className="relative w-10 h-10 mb-3">
                      <div className="absolute inset-0 rounded-full border-2 border-cyan-500/10" />
                      <div className="absolute inset-0 rounded-full border-2 border-t-cyan-400 border-r-cyan-400/40 animate-spin" />
                    </div>
                    <span className="font-mono text-[9px] text-cyan-400 font-bold uppercase tracking-wider bg-slate-950/80 px-2 py-1 rounded">
                      BUFFERING HD FEED
                    </span>
                  </div>
                )}

                {/* Banner indicating fallback state */}
                {hasError && (
                  <div className="absolute top-4 left-4 bg-zinc-950/95 border border-amber-500/30 px-3 py-1.5 rounded-md shadow-lg flex items-center gap-1.5 z-10">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                    <span className="font-mono text-[9px] text-amber-400 font-black uppercase">ENGAGED fallback feed</span>
                  </div>
                )}
              </div>

              {/* Text Description Segment - Right (Spans 5 Cols out of 12) */}
              <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between text-left h-full bg-[#0c1224]/30 backdrop-blur-sm">
                
                <div>
                  {/* Category and details */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-mono text-[10px] text-cyan-400 font-bold uppercase tracking-wider bg-cyan-950/50 px-2.5 py-1 rounded border border-cyan-900/40">
                      {activeLightboxVideo.category}
                    </span>
                    <span className="font-mono text-[10px] text-slate-500 font-bold">
                      {activeLightboxVideo.duration} clip
                    </span>
                  </div>

                  {/* Title and stats headline */}
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight leading-snug">
                    {activeLightboxVideo.title}
                  </h3>
                  
                  <p className="font-mono text-xs text-orange-400 font-bold tracking-wide leading-relaxed uppercase mt-2">
                    ⚡ {activeLightboxVideo.highlight}
                  </p>

                  {/* Divider */}
                  <div className="h-px bg-slate-800/60 my-6" />

                  {/* Description text */}
                  <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                    {activeLightboxVideo.description}
                  </p>

                  {/* Subfeatures list */}
                  <h4 className="font-mono text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-6 mb-3">
                    COMPONENTS PACKED INTO THIS EDIT:
                  </h4>
                  <ul className="space-y-2">
                    {activeLightboxVideo.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2.5 text-xs text-slate-300 font-sans">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Lightbox action buttons */}
                <div className="mt-8 pt-6 border-t border-slate-850/60 space-y-3">
                  <a
                    href={`https://wa.me/919163823719?text=${encodeURIComponent(`Hey Aurgho! I checked out the "${activeLightboxVideo.title}" template from your portfolio and would like to build a similar edit. How can we get started?`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-semibold py-3.5 px-4 rounded-xl shadow-lg transition-transform active:scale-[0.98] text-sm text-center"
                  >
                    <span>Request Similar Style (WhatsApp)</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <button
                    onClick={() => setActiveLightboxVideo(null)}
                    className="w-full flex items-center justify-center bg-zinc-900 border border-slate-800 hover:bg-zinc-800 hover:border-slate-700 text-slate-400 hover:text-white py-3 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-colors"
                  >
                    Close Player
                  </button>
                </div>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
