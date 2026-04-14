"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const materials = [
  { 
    name: "Deep Sea Emerald", 
    formula: "Be3Al2Si6O18", 
    desc: "Sourced from the heart of cosmic deposits, refined over millennia to reveal a lush, hypnotic green essence.",
    image: "https://images.unsplash.com/photo-1615484477778-ca3b77940c25?q=80&w=1000&auto=format&fit=crop"
  },
  { 
    name: "Celestial Diamond", 
    formula: "Pure Carbon C", 
    desc: "Forged under extreme geological pressure, each facet captures and refracts light into a spectrum of divine clarity.",
    image: "https://images.unsplash.com/photo-1620231159731-ae142eb6579e?q=80&w=1000&auto=format&fit=crop"
  },
  { 
    name: "18K Monaco Gold", 
    formula: "Au 750", 
    desc: "A bespoke proprietary alloy, hand-perfected in our Monte Carlo atelier for eternal warmth and resilience.",
    image: "https://images.unsplash.com/photo-1588693951525-68045a272166?q=80&w=1000&auto=format&fit=crop"
  },
];

export const AlchemySection = () => {
  return (
    <section className="py-32 lg:py-56 bg-emerald-deep overflow-hidden relative">
      {/* Dynamic Background Light */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-emerald-lux/20 rounded-full blur-[200px] -translate-y-1/2 translate-x-1/2" />
      
      <div className="luxury-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Narrative Column */}
          <div className="lg:col-span-5 space-y-12">
            <div className="flex items-center gap-6">
              <span className="w-12 h-[1px] bg-gold-premium/40" />
              <span className="label-mini text-white/50 tracking-[0.4em]">The Science of Soul</span>
            </div>
            
            <h2 className="heading-lg text-white font-serif">
              The Architecture <br /> 
              <span className="italic opacity-60 font-light">of Brilliance.</span>
            </h2>
            
            <p className="text-white/40 text-lg md:text-xl font-light leading-relaxed max-w-lg">
              Our master alchemists merge ancient geological wisdom with modern intuition to reveal the fire resting within every precious element.
            </p>
            
            <button className="text-[10px] uppercase tracking-[0.4em] font-bold text-gold-premium border-b border-gold-premium/30 pb-3 hover:text-white hover:border-white transition-all">
              Discover Our Lab
            </button>
          </div>

          {/* Materials Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {materials.map((m, i) => (
              <motion.div 
                key={m.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className={i === 2 ? "md:col-span-2" : ""}
              >
                <div className="group relative h-[450px] md:h-[500px] rounded-[2.5rem] overflow-hidden glass-panel-dark transition-all duration-700 hover:border-gold-premium/30 hover:shadow-2xl">
                   {/* Background Macro Image */}
                   <div className="absolute inset-0 z-0">
                      <Image 
                        src={m.image}
                        alt={m.name}
                        fill
                        className="object-cover opacity-20 grayscale group-hover:grayscale-0 group-hover:opacity-40 group-hover:scale-110 transition-all duration-[2s]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep via-emerald-deep/40 to-transparent" />
                   </div>

                   {/* Content */}
                   <div className="relative z-10 h-full p-8 md:p-12 flex flex-col justify-between">
                      <span className="text-gold-premium text-[11px] font-mono tracking-[0.3em] opacity-60">{m.formula}</span>
                      <div className="space-y-4 md:space-y-6">
                         <h3 className="text-white text-2xl md:text-3xl font-serif">{m.name}</h3>
                         <p className="text-white/30 text-sm md:text-base font-light leading-relaxed max-w-sm group-hover:text-white/60 transition-colors">
                            {m.desc}
                         </p>
                      </div>
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
