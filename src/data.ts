/**
 * Static Data for Video Editing Portfolio - Aurgho Basu
 */

export interface VideoSample {
  id: string;
  title: string;
  type: 'short' | 'long';
  category: 'Reels' | 'Motion Graphics' | 'Real Estate' | 'YouTube' | 'Commercial';
  videoUrl: string; // Direct relative public URL
  thumbnail: string; // Beautiful unsplash fallback placeholders
  duration: string;
  aspectRatio: '9:16' | '16:9';
  highlight: string;
  features: string[];
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export const WHATSAPP_NUMBER = "919163823719";
export const WHATSAPP_DISPLAY = "+91 91638 23719";
export const EMAIL_DISPLAY = "Aurghobasu@gmail.com";

export const ME_IMAGE_PLACEHOLDER = "/me.jpeg"; // Aurgho Basu workspace image placeholder

export const STATS = [
  { value: "5+", label: "Years Experience" },
  { value: "450+", label: "Projects Completed" },
  { value: "150+", label: "Happy Clients" },
  { value: "25M+", label: "Organic Views Generated" },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "yt-shorts",
    title: "YouTube Shorts",
    description: "High-paced, addictive edits with immediate hook frames designed for YouTube's search and feed algorithms.",
    iconName: "Zap"
  },
  {
    id: "ig-reels",
    title: "Instagram Reels",
    description: "Aesthetic, trend-aware cuts packed with cinematic vibes to elevate identity and secure exponential organic reach.",
    iconName: "Instagram"
  },
  {
    id: "motion-graphics",
    title: "Motion Graphics",
    description: "Custom 2D/3D kinetic animation, visual cues, titles, and premium asset layers that amplify story comprehension.",
    iconName: "Sparkles"
  },
  {
    id: "dynamic-captions",
    title: "Dynamic Captions",
    description: "Alex Hormozi & Ali Abdaal style word-by-word highlighted subtitles with integrated emojis and sound tags to lock focus.",
    iconName: "Type"
  },
  {
    id: "prof-transitions",
    title: "Professional Transitions",
    description: "Seamless motion blurs, masks, whip-pans, and zoom curves that keep scene progression continuous and exciting.",
    iconName: "Layers"
  },
  {
    id: "sound-design",
    title: "Sound Design",
    description: "Layered deep sub-rumbles, ambient whooshes, text-pops, keyboard clicks, and masterfully ducked background tracks.",
    iconName: "Music"
  },
  {
    id: "yt-editing",
    title: "YouTube Video Editing",
    description: "Premium full-length vlogs, explainers, and cash-cow documentary styles with sound-rich retention architecture.",
    iconName: "Video"
  },
  {
    id: "realestate-editing",
    title: "Real Estate Video Editing",
    description: "Cinematic, slow-glide architectural showcases capturing lighting, scale, luxury details, and local neighborhood vining.",
    iconName: "Home"
  },
  {
    id: "brand-promo",
    title: "Brand Promotional Videos",
    description: "Polished commercials that communicate premium luxury values, product utility, and deep customer trust under 60s.",
    iconName: "Tv"
  },
  {
    id: "social-media-content",
    title: "Social Media Content",
    description: "Rapid, cross-platform formatted templates tuned to secure audience engagement, likes, comments, and immediate shares.",
    iconName: "Share2"
  }
];

export const VIDEO_SAMPLES: VideoSample[] = [
  {
    id: "short1",
    title: "Luxury Property Reel",
    type: "short",
    category: "Real Estate",
    videoUrl: "/short1.mp4",
    thumbnail: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600",
    duration: "45s",
    aspectRatio: "9:16",
    highlight: "+120% Leads with Slow-Glide Smooth Transitions",
    features: ["Architectural Color Grade", "Atmospheric Ambient Track", "Speed Ramps", "Smooth Lens Blurs"],
    description: "Premium walkthrough showcasing architectural details, custom color balancing, and subtle speed ramps designed to make properties feel incredibly luxurious and spacious."
  },
  {
    id: "short2",
    title: "Cinematic Travel Edit",
    type: "short",
    category: "Reels",
    videoUrl: "/short2.mp4",
    thumbnail: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600",
    duration: "30s",
    aspectRatio: "9:16",
    highlight: "Double Loop Watch-Time with Sound Synchronization",
    features: ["High-Octane Sound FX", "Luminous Teal & Orange Grade", "Match Cut Transitions", "Rhythm Pulse Edits"],
    description: "A fast-paced sensory adventure designed around meticulous audio beat synchronization. Cuts occur right on sound beats, driving high dopamine response and perfect repeat-loop streaming."
  },
  {
    id: "short3",
    title: "Motion Graphics Promo",
    type: "short",
    category: "Motion Graphics",
    videoUrl: "/short3.mp4",
    thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600",
    duration: "15s",
    aspectRatio: "9:16",
    highlight: "+52% CTA Clicks Using Interactive Glow Overlays",
    features: ["Custom UI Mockups", "Glow Path Animation", "Sound Impact Synchronizer", "Sleek Text Motion"],
    description: "Highly engaging kinetic promo featuring layered product mockups, vibrant accent glows, sleek animated vector lines, and popups that draw viewers directly into taking actions."
  },
  {
    id: "short4",
    title: "Viral Podcast Explainer",
    type: "short",
    category: "YouTube",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    thumbnail: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=600",
    duration: "55s",
    aspectRatio: "9:16",
    highlight: "89% Completion Rate via Word-by-Word Captain Presets",
    features: ["Kinetic Word Highlighting", "Sound FX Pops", "Micro-Zoom Accents", "B-Roll Cutaways"],
    description: "Talking head vertical optimized to capture and preserve attention. Features immediate text popups on every word spoken, relevant emoji animations, and quick b-roll cutaways."
  },
  {
    id: "short5",
    title: "Luxury Watch Commercial",
    type: "short",
    category: "Commercial",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    thumbnail: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600",
    duration: "40s",
    aspectRatio: "9:16",
    highlight: "Cinematic Aesthetic Launch with Deep Soundscapes",
    features: ["Macro Lens Simulation", "Contrast Lighting Overlay", "Rumble Audio Design", "Chrono Sync Transitions"],
    description: "Sleek studio grade promotional short highlighting texture, fine design movements, and atmospheric sounds. Projects high cost-factor and ultimate prestige."
  }
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Share Footage",
    description: "WhatsApp your original high-resolution camera or phone files over as uncompressed 'Documents' to retain full clarity, or share via a quick cloud link.",
    badge: "Fast Upload"
  },
  {
    step: "02",
    title: "Sample Edit",
    description: "I construct an introductory 30-second sample segment focusing on matching the tone, hook layout, and formatting speed to your specific brand objective.",
    badge: "Risk-Free Review"
  },
  {
    step: "03",
    title: "Approve Style",
    description: "We align on critical components: subtitle font, highlighting color accents, ambient backing genres, sound pressure levels, and transition rhythm.",
    badge: "Style Locked"
  },
  {
    step: "04",
    title: "Full Editing",
    description: "I perform complete narrative crafting of your timeline: scrubbing silent seconds, integrating pattern interrupts, creating color grades, and blending SFX.",
    badge: "Production Phase"
  },
  {
    step: "05",
    title: "Delivery",
    description: "You receive the finished high-bitrate masterpiece ready for publishing. Minor tweaks are made in real-time until you are completely thrilled with the cut.",
    badge: "Ready to Post"
  }
];

export const WHY_CHOOSE_ME = [
  {
    title: "Motion Graphics Expertise",
    description: "I don't just paste generic templates; I build unique animated frames, glow patterns, and kinetic titles customized to your script.",
    iconName: "MonitorSparkles"
  },
  {
    title: "Fast Communication",
    description: "We collaborate directly on WhatsApp without long bureaucratic email delay loops. Get feedback and timeline status in minutes.",
    iconName: "MessageCircleCode"
  },
  {
    title: "Creative Storytelling",
    description: "I structure raw footage based on a classic hook-body-conclusion flow, trimming unnecessary pauses to ensure high watch metrics.",
    iconName: "BookOpen"
  },
  {
    title: "Professional Workflow",
    description: "Transparent milestones, lossless file delivery systems, and consistent timelines so you can schedule posts with full peace-of-mind.",
    iconName: "Workflow"
  },
  {
    title: "Attention To Detail",
    description: "Every sound effect is frame-aligned, colors are balanced to ensure high vibrance on mobile screens, and texts are kept inside safezones.",
    iconName: "Crosshair"
  },
  {
    title: "High Quality Deliverables",
    description: "All renders are coded at optimal bitrates using modern H.264/H.255 codecs so Instagram and TikTok compressions don't blur your style.",
    iconName: "Award"
  },
  {
    title: "Client Focused Service",
    description: "Working side-by-side with brands and creators to build visual styles that are unique to their specific message rather than copy-pasting.",
    iconName: "Heart"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Akash Verma",
    company: "Finance Content Creator",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    content: "Absolute game-changer! My retention went from 28% to nearly 55% after sending my podcast clips to Aurgho. Direct WhatsApp sharing is so fast and painless, and the quality is pristine.",
    rating: 5
  },
  {
    id: "test-2",
    name: "Sarah Fernandes",
    company: "Real Estate & Lifestyle Agent",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    content: "Normally managing freelance editors is a complete chore. But chatting with Aurgho is like having a partner inside your team. The property walk-through Reels look so premium!",
    rating: 5
  },
  {
    id: "test-3",
    name: "Rohan Gupta",
    company: "Tech Explainer Brand",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    content: "The custom transitions, kinetic typography, and surgical sound effects are unreal. For this pricing, the value is unbeatable. Dropping raw MP4s takes me seconds, and 2 days later it's viral.",
    rating: 5
  }
];

export const PRICING_PLANS = [
  {
    id: "short-form",
    title: "Short Form Content",
    price: "₹400",
    duration: "Up to 1 minute",
    description: "Ideal for TikToks, Instagram Reels, and YouTube Shorts. Dynamic pacing designed for virality.",
    bullets: [
      "Up to 1 minute raw clip cut",
      "Dynamic Hormozi style captions",
      "Vibrant emojis & sound FX overlay",
      "Cinematic theme color grading",
      "Surgical cutting of dead silence",
      "2 revisions included"
    ],
    accentColor: "from-blue-500 to-cyan-400"
  },
  {
    id: "long-form",
    title: "Long Form Content",
    price: "₹800",
    duration: "2 to 5 minutes",
    description: "Perfect for long explainers, vlogs, corporate narratives, and comprehensive YouTube videos.",
    bullets: [
      "2 to 5 minutes finalized runtime",
      "High-production narrative structure",
      "Professional cinematic sound design",
      "Color grading & exposure optimization",
      "Custom titles & dynamic zoom shifts",
      "Unlimited review revisions"
    ],
    accentColor: "from-orange-500 to-amber-400"
  }
];
