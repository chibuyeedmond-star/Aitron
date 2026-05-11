/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronRight, 
  Send,
  Layers,
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  Music2
} from 'lucide-react';

interface Sector {
  id: string;
  title: string;
  displayTitle: string;
  subtitle: string;
  color: string;
  borderColor: string;
  status: string;
  services: string[];
  description: string;
}

const sectors: Sector[] = [
  {
    id: 'engineered',
    title: 'EngineerEd',
    displayTitle: 'Structural Intel',
    subtitle: 'Hazard Orange',
    color: 'var(--color-aitron-orange)',
    borderColor: 'rgba(255, 107, 0, 0.3)',
    status: 'Active Node',
    services: ['Land Surveying', 'GIS', 'Remote Sensing', 'Civil Construction'],
    description: 'Structural evolution through precision engineering and geospatial intelligence.'
  },
  {
    id: 'marketed',
    title: 'MarketEd',
    displayTitle: 'Digital Signal',
    subtitle: 'Bumblebee Yellow',
    color: 'var(--color-aitron-yellow)',
    borderColor: 'rgba(255, 184, 0, 0.3)',
    status: 'Propagation 98%',
    services: ['SEO', 'Digital Marketing', 'Social Intelligence', 'Campaigns'],
    description: 'Amplifying reach through data-driven digital dominance.'
  },
  {
    id: 'researched',
    title: 'ResearchEd',
    displayTitle: 'Core Analysis',
    subtitle: 'Optic Blue',
    color: 'var(--color-aitron-blue)',
    borderColor: 'rgba(0, 127, 255, 0.3)',
    status: 'Scanning...',
    services: ['STEM', 'Business Metrics', 'Strategic Research', 'Data Labs'],
    description: 'Unlocking future possibilities through deep analytical inquiry.'
  },
  {
    id: 'learned',
    title: 'LearnEd',
    displayTitle: 'Skill Matrix',
    subtitle: 'Matrix Green',
    color: 'var(--color-aitron-green)',
    borderColor: 'rgba(0, 255, 65, 0.3)',
    status: 'Training Module Loaded',
    services: ['Career Guidance', 'Alison Certification', 'Tactical Job Prep'],
    description: 'Forging the next generation of tech-literate leaders.'
  },
  {
    id: 'designed',
    title: 'DesignEd',
    displayTitle: 'Visual Synth',
    subtitle: 'Hot Rod Red',
    color: 'var(--color-aitron-red)',
    borderColor: 'rgba(225, 29, 72, 0.3)',
    status: 'Rendering Interface',
    services: ['UI-UX', 'Graphics', 'Motion Capture', 'Cinematic Film'],
    description: 'Defining visual excellence through mechanical artistry.'
  },
  {
    id: 'serviced',
    title: 'ServicEd',
    displayTitle: 'Auto-Protocol',
    subtitle: 'Electric Cyan',
    color: 'var(--color-aitron-cyan)',
    borderColor: 'rgba(34, 211, 238, 0.3)',
    status: 'Logic Verified',
    services: ['AI Consultancy', 'Neural Chatbots', 'Automation', 'Web Dev'],
    description: 'Optimizing systems with autonomous digital solutions.'
  }
];

const BayDoor: React.FC<{ sector: Sector }> = ({ sector }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative group cursor-pointer h-full min-h-[320px] clip-editorial border-t border-l"
      style={{ borderColor: sector.borderColor, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="absolute top-0 right-0 w-16 h-16 opacity-5 bg-white -rotate-45 translate-x-8 -translate-y-8" />
      
      <div className="p-8 h-full flex flex-col justify-between backdrop-blur-md">
        <div>
          <h3 className="text-xs font-bold tracking-[0.3em] uppercase mb-1" style={{ color: sector.color }}>
            {sector.title}
          </h3>
          <p className="text-2xl font-black uppercase mb-4 tracking-tighter">
            {sector.displayTitle}
          </p>
          <p className="text-[10px] text-white/40 leading-relaxed uppercase tracking-widest font-medium">
            {sector.services.join(' / ')}
          </p>
        </div>

        <div className="mt-8 flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: sector.color }} />
          <span className="text-[9px] uppercase tracking-[0.2em] font-bold" style={{ color: sector.color }}>
            {sector.status}
          </span>
        </div>

        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="absolute bottom-8 right-8"
            >
              <ArrowUpRight size={20} style={{ color: sector.color }} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-[#121212] text-white font-inter flex flex-col relative overflow-x-hidden">
      {/* Background Grid Accent */}
      <div className="absolute inset-0 opacity-10 pointer-events-none z-0"
           style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      {/* Side Decals */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col space-y-4 opacity-20 z-50">
        <div className="w-[1px] h-32 bg-white mx-auto" />
        <div className="text-[8px] uppercase tracking-[0.5em] writing-v-rl">LUSAKA.BASE.SEC_4</div>
      </div>
      <div className="fixed right-6 top-1/2 -translate-y-1/2 hidden lg:flex flex-col space-y-4 opacity-20 z-50">
        <div className="text-[8px] uppercase tracking-[0.5em] writing-v-rl">TRANSFORM_LOADED</div>
        <div className="w-[1px] h-32 bg-white mx-auto" />
      </div>

      {/* Top Navigation */}
      <nav className="flex justify-between items-center px-12 py-8 z-50 border-b border-white/10">
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 bg-white flex items-center justify-center" style={{ clipPath: 'polygon(25% 0%, 100% 0%, 75% 100%, 0% 100%)' }}>
            <span className="text-[#121212] font-black text-sm uppercase">A</span>
          </div>
          <span className="tracking-[0.5em] font-bold text-base uppercase font-orbitron">AITRON</span>
        </div>
        <div className="hidden md:flex space-x-12 text-[10px] tracking-[0.4em] uppercase opacity-60 font-bold">
          <span className="cursor-pointer hover:opacity-100 transition-opacity">Systems</span>
          <span className="cursor-pointer hover:opacity-100 transition-opacity">Network</span>
          <span className="cursor-pointer hover:opacity-100 transition-opacity">Security</span>
          <span className="cursor-pointer hover:opacity-100 transition-opacity">Base</span>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="flex flex-col items-center justify-center text-center pt-24 pb-16 px-6 z-10">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-1 border border-white/20 inline-block"
        >
          <div className="px-6 py-2 bg-white/5 border border-white/10 text-[10px] tracking-[0.4em] uppercase opacity-70 italic font-mono">
            Status: Online // Sector 260
          </div>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter mb-4 italic font-orbitron leading-none"
        >
          AITRON: <span className="text-transparent text-stroke-white">SYSTEMS EVOLVED</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xs md:text-sm tracking-[0.8em] uppercase font-light text-white/50 max-w-2xl px-4"
        >
          Empowering a Tech-Savvy Zambia Through Multi-Sector Integration
        </motion.p>
      </header>

      {/* 6-Sector Matrix Grid */}
      <main className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 flex-grow pb-24 z-10 w-full">
        {sectors.map((sector) => (
          <BayDoor key={sector.id} sector={sector} />
        ))}
      </main>

      {/* Info Bar / The Assembly */}
      <section className="grid grid-cols-1 lg:grid-cols-12 border-t border-white/10 z-10 bg-white/[0.01]">
        <div className="lg:col-span-8 p-12 lg:p-16 border-r border-white/10 flex flex-col justify-center">
          <h2 className="text-[10px] uppercase tracking-[0.5em] text-white/30 mb-6 font-bold">The Assembly Process</h2>
          <p className="text-sm md:text-lg text-white/60 leading-tight max-w-2xl uppercase tracking-tighter font-medium space-y-4">
            Integrating six core technological branches to synthesize a resilient Zambian economy. 
            Through structural engineering and digital automation, we transform manual protocols into optimized autonomous systems.
          </p>
          <div className="mt-12 flex space-x-12 opacity-30">
            <Layers size={24} />
            <div className="h-6 w-[1px] bg-white" />
            <div className="text-[9px] font-mono uppercase tracking-widest pt-1">Encryption: AES-256-GCM</div>
          </div>
        </div>

        {/* Contact / Action Area */}
        <div className="lg:col-span-4 p-12 lg:p-16 bg-white text-[#121212] flex flex-col justify-between min-h-[400px]">
          <div className="flex justify-between items-start">
            <div>
              <h4 className="font-black text-4xl leading-none uppercase italic tracking-tighter mb-2">Link to Base</h4>
              <p className="text-[9px] uppercase tracking-[0.3em] font-bold opacity-40 mb-8">Transmission Ready</p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <MapPin size={16} className="mt-1 shrink-0" />
                  <span className="text-[11px] font-bold uppercase tracking-wider leading-tight">
                    Marshlands Off Great East Road
                  </span>
                </div>
                <div className="flex items-start space-x-3">
                  <Phone size={16} className="mt-0.5 shrink-0" />
                  <div className="flex flex-col text-[11px] font-bold uppercase tracking-wider">
                    <span>+260 978 971041</span>
                    <span>+260 763 255529</span>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <MessageSquare size={16} className="shrink-0" />
                  <span className="text-[11px] font-bold uppercase tracking-wider">
                    WA: +260 770 024041</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail size={16} className="shrink-0" />
                  <span className="text-[11px] font-bold uppercase tracking-wider lowercase">
                    chibuyeedmond@gmail.com
                  </span>
                </div>
              </div>

              {/* Social Channels */}
              <div className="border-t border-[#121212]/10 pt-6 mb-8">
                <p className="text-[9px] uppercase tracking-[0.3em] font-bold opacity-30 mb-4">Social Signal Channels</p>
                <div className="flex flex-wrap gap-4">
                  <a href="#" className="flex items-center space-x-2 group/social">
                    <Facebook size={14} className="opacity-40 group-hover/social:opacity-100 transition-opacity" />
                    <span className="text-[10px] font-black uppercase tracking-widest hidden sm:inline group-hover/social:underline">Facebook</span>
                  </a>
                  <a href="#" className="flex items-center space-x-2 group/social">
                    <Music2 size={14} className="opacity-40 group-hover/social:opacity-100 transition-opacity" />
                    <span className="text-[10px] font-black uppercase tracking-widest hidden sm:inline group-hover/social:underline">TikTok</span>
                  </a>
                  <a href="#" className="flex items-center space-x-2 group/social">
                    <Twitter size={14} className="opacity-40 group-hover/social:opacity-100 transition-opacity" />
                    <span className="text-[10px] font-black uppercase tracking-widest hidden sm:inline group-hover/social:underline">X</span>
                  </a>
                  <a href="#" className="flex items-center space-x-2 group/social">
                    <Youtube size={14} className="opacity-40 group-hover/social:opacity-100 transition-opacity" />
                    <span className="text-[10px] font-black uppercase tracking-widest hidden sm:inline group-hover/social:underline">YouTube</span>
                  </a>
                  <a href="#" className="flex items-center space-x-2 group/social">
                    <Instagram size={14} className="opacity-40 group-hover/social:opacity-100 transition-opacity" />
                    <span className="text-[10px] font-black uppercase tracking-widest hidden sm:inline group-hover/social:underline">Instagram</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="w-10 h-10 border-[3px] border-[#121212] p-2 flex items-center justify-center shrink-0">
              <div className="w-full h-full bg-[#121212]" />
            </div>
          </div>

          <form className="mt-4 space-y-4 border-t border-[#121212]/10 pt-8" onSubmit={e => e.preventDefault()}>
            <input 
              type="text" 
              placeholder="ORIGIN_ID" 
              className="w-full bg-transparent border-b-2 border-[#121212] p-2 text-xs font-black uppercase tracking-widest focus:outline-none placeholder:text-[#121212]/20"
            />
            <div className="flex justify-between items-end pt-8">
              <span className="text-[10px] text-[#121212]/40 uppercase tracking-[0.4em] font-bold">HQ: LUSAKA, ZM</span>
              <motion.button 
                whileHover={{ x: 5 }}
                className="flex items-center space-x-3 group"
              >
                <span className="text-xs text-[#121212] font-black underline uppercase tracking-widest">Transmit</span>
                <Send size={14} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </form>
        </div>
      </section>

      {/* Global Footer Decals */}
      <footer className="px-12 py-8 flex flex-col md:flex-row justify-between items-center bg-black border-t border-white/5 opacity-40">
        <div className="text-[9px] font-mono tracking-[0.3em] uppercase mb-4 md:mb-0">© 2026 AITRON SYSTEMS INTERFACE</div>
        <div className="flex space-x-8 text-[9px] font-mono tracking-[0.3em] uppercase">
          <span>LAT: -15.3875 // LON: 28.3228</span>
          <span className="hidden md:inline">Zambia base // Core_Alpha</span>
        </div>
      </footer>
    </div>
  );
}

