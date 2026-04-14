"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export const BrandStory = () => {
  return (
    <section className="section-padding bg-white overflow-hidden relative">
      <div className="luxury-container">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-40">
          {/* Image Side with Overlap Effect */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative h-[500px] md:h-[700px] mt-10 lg:mt-0"
          >
            <div className="absolute inset-0 rounded-[2rem] md:rounded-[4rem] overflow-hidden shadow-2xl">
              <Image 
                src="https://images.unsplash.com/photo-1618403088890-3d9ff6f4c8b1?q=80&w=2670&auto=format&fit=crop" 
                alt="La Maison Craftsmanship" 
                fill 
                className="object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-[2s]"
              />
            </div>
            
            {/* Secondary Floating Image */}
            <motion.div 
               animate={{ y: [0, -20, 0] }}
               transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
               className="absolute -bottom-10 -right-4 md:-bottom-16 md:-right-16 w-48 h-[250px] md:w-80 md:h-[450px] rounded-[1.5rem] md:rounded-[3rem] border-[8px] md:border-[16px] border-white z-10 shadow-3xl overflow-hidden"
            >
               <Image 
                src="https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?q=80&w=2670&auto=format&fit=crop" 
                alt="Jewelry Detail" 
                fill 
                className="object-cover shadow-inner hover:scale-110 transition-transform duration-[2s]"
              />
            </motion.div>
          </motion.div>

          {/* Text Side - Editorial Styling */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1], delay: 0.2 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 flex flex-col items-start mt-16 md:mt-24 lg:mt-0"
          >
            <div className="flex items-center gap-4 md:gap-6 mb-8 md:mb-12">
               <span className="label-mini text-gold-premium font-black">L'Héritage Artisanal</span>
               <div className="w-10 md:w-12 h-[1px] bg-gold-premium/30" />
            </div>

            <h2 className="text-4xl md:text-6xl lg:text-8xl font-serif mb-8 md:mb-12 leading-[1.05] tracking-tighter">
              Crafted in <br /> <span className="italic opacity-60">Monte Carlo</span>, <br /> For Eternity.
            </h2>

            <p className="text-foreground/70 text-base md:text-xl leading-relaxed mb-12 md:mb-16 max-w-xl font-sans font-light">
              Born from the blue waters of the Mediterranean, Masaya began as a private atelier in Monte Carlo. Today, we carry forward that legacy of precision, transforming rare stones into wearable poetry for the globally discerning soul.
            </p>

            <div className="flex flex-col gap-6 md:gap-10 w-full mb-12 md:mb-16">
               <div className="flex items-center gap-6 md:gap-8 py-8 md:py-10 border-y border-black/[0.05]">
                  <div className="w-12 h-12 md:w-16 md:h-16 shrink-0 rounded-full glass-panel flex items-center justify-center font-serif italic text-gold-premium text-xl md:text-2xl">M</div>
                  <div>
                    <h4 className="text-[10px] md:text-[12px] uppercase tracking-[0.3em] font-black mb-1 md:mb-2">Monaco Heritage Guild</h4>
                    <p className="text-xs md:text-sm text-foreground/50 font-medium">Registered Trademark Hallmark since 1926</p>
                  </div>
               </div>
            </div>

            <button className="btn-secondary self-start">
               Explore the Maison Story
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
