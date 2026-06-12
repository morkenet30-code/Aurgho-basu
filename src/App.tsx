/**
 * Main Application Layout - Aurgho Basu Premium Video Editor Portfolio
 */

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ClientLogos from './components/ClientLogos';
import About from './components/About';
import Services from './components/Services';
import VideoPortfolio from './components/VideoPortfolio';
import BeforeAfter from './components/BeforeAfter';
import Workflow from './components/Workflow';
import WhyChooseMe from './components/WhyChooseMe';
import PricingCalculator from './components/PricingCalculator';
import Testimonials from './components/Testimonials';
import ContactCTA from './components/ContactCTA';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-slate-100 antialiased overflow-x-hidden selection:bg-cyan-500/25 selection:text-cyan-200">
      <Navbar />
      <Hero />
      <ClientLogos />
      <About />
      <Services />
      <VideoPortfolio />
      <BeforeAfter />
      <Workflow />
      <WhyChooseMe />
      <PricingCalculator />
      <Testimonials />
      <ContactCTA />
    </div>
  );
}
