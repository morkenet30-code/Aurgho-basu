import React, { useState } from 'react';
import { Menu, X, MessageSquare, ArrowUpRight, Sparkles } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: 'Who Am I', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Price Estimator', href: '#pricing' },
    { name: 'Workflow', href: '#workflow' },
    { name: 'Testimonials', href: '#testimonials' },
  ];

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent("Hi Aurgho! I checked out your premium editor portfolio website and I am interested in hiring you. Let's discuss video edits!");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-slate-900" id="navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo Brand Title */}
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/20">
              <Sparkles className="w-5 h-5 text-black fill-black" />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-display font-black text-sm tracking-[0.15em] bg-gradient-to-r from-white via-slate-200 to-slate-450 bg-clip-text text-transparent uppercase">
                AURGHO BASU
              </span>
              <span className="font-mono text-[9px] text-cyan-400 font-bold tracking-wider uppercase leading-none mt-0.5">
                ACTIVE PORTFOLIO
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="font-mono text-xs font-semibold text-slate-300 hover:text-cyan-400 transition-colors duration-200 relative group uppercase tracking-widest"
                >
                  {item.name}
                  <span className="absolute bottom-[-4px] left-0 right-0 h-0.5 bg-cyan-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200" />
                </a>
              ))}
            </div>

            <button
              id="nav-cta-desktop"
              onClick={handleWhatsAppClick}
              className="flex items-center gap-2 bg-zinc-950 hover:bg-zinc-900 border border-slate-800 hover:border-slate-700 text-white font-mono text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-orange-400" />
              <span>WhatsApp Chat</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 focus:outline-none transition-colors duration-150 cursor-pointer"
              aria-expanded="false"
              id="mobile-menu-toggle"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-5 w-5" /> : <Menu className="block h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden transition-all duration-300 ${isOpen ? 'opacity-100 max-h-screen border-b border-slate-900' : 'opacity-0 max-h-0 overflow-hidden pointer-events-none'}`}>
        <div className="px-4 pt-2 pb-4 space-y-1 bg-black border-t border-slate-900">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-300 hover:text-white hover:bg-zinc-900 transition-colors duration-150 text-left"
            >
              {item.name}
            </a>
          ))}
          <div className="pt-2 px-3">
            <button
              id="nav-cta-mobile"
              onClick={() => {
                setIsOpen(false);
                handleWhatsAppClick();
              }}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-mono text-xs font-black uppercase py-4 rounded-xl shadow-lg"
            >
              <MessageSquare className="w-5 h-5 fill-black" />
              <span>CONSULT AURGHO BASU</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
