"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export const Hero = () => {
  return (
    <section className="relative w-full h-[100dvh] overflow-hidden bg-emerald-deep">
      {/* Cinematic Lifestyle Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero_lifestyle.png"
          alt="Maison Masaya Luxury Lifestyle"
          fill
          className="object-cover object-center md:object-[center_20%] scale-105"
          priority
        />
        {/* Advanced Gradient Overlay for Vertical Text Clarity */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/90 md:from-black/20 md:to-black/60" />
      </div>

      {/* Narrative Context - Floating Editorial elements */}
      <div className="absolute top-32 left-8 z-10 hidden lg:block">
         <div className="flex flex-col gap-6">
            <span className="w-px h-32 bg-white/20" />
            <div className="flex flex-col gap-1 -rotate-90 origin-left translate-y-32">
               <span className="text-[10px] uppercase tracking-[0.5em] text-white/40 font-bold whitespace-nowrap">Est. 1926 Portfolio</span>
            </div>
         </div>
      </div>

      {/* Core Call to Action - Focused Vertical Stack on Mobile */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center justify-end pb-20 md:pb-32 px-8">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
           className="text-center w-full max-w-lg"
        >
          <div className="flex flex-col items-center gap-6 md:gap-8">
             <div className="space-y-3">
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="text-[10px] md:text-[12px] uppercase tracking-[0.6em] font-black text-gold-light block"
                >
                  New In: The Emerald Vault
                </motion.span>
                <h1 className="text-4xl md:text-7xl font-serif text-white leading-none tracking-tighter">
                  Verdant <span className="italic opacity-60">Lumière.</span>
                </h1>
             </div>

             <div className="w-12 h-[1px] bg-white/20" />

             <Link 
               href="/category/all" 
               className="group relative inline-flex items-center justify-center px-16 py-6 overflow-hidden rounded-full border border-white/30 backdrop-blur-md bg-white/5 transition-all active:scale-95"
             >
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-700" />
                <span className="relative z-10 text-white group-hover:text-emerald-deep text-[11px] md:text-[13px] uppercase tracking-[0.4em] font-black">
                  The Collection
                </span>
             </Link>
             
             <div className="flex items-center gap-4 mt-8 opacity-40">
                <span className="text-[8px] uppercase tracking-[0.5em] text-white font-bold">Monaco</span>
                <span className="w-1 h-1 rounded-full bg-white" />
                <span className="text-[8px] uppercase tracking-[0.5em] text-white font-bold">Paris</span>
                <span className="w-1 h-1 rounded-full bg-white" />
                <span className="text-[8px] uppercase tracking-[0.5em] text-white font-bold">London</span>
             </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Scroll Indicator - Minimal */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:block">
        <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
          <motion.div
            animate={{ y: [-48, 48] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-white"
          />
        </div>
      </div>
    </section>
  );
};
