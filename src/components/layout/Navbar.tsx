"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ShoppingBag, Menu, User, X, ChevronRight, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { CartDrawer } from "../shop/CartDrawer";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "New In", href: "/category/all" },
  { name: "Jewelry", href: "/category/necklaces" },
  { name: "Collections", href: "/category/earrings" },
  { name: "Gifts", href: "/category/bracelets" },
  { name: "Store Locator", href: "#" },
  { name: "La Maison", href: "#" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMenuOpen]);

  return (
    <>
      {/* Announcement Bar */}
      {!isMenuOpen && (
        <div className="fixed top-0 left-0 w-full z-[80] bg-black text-white px-6 h-8 flex items-center justify-center overflow-hidden transition-opacity duration-300">
          <span className="text-[8px] md:text-[9px] uppercase tracking-[0.4em] font-medium opacity-70">
            Complimentary Global Shipping on all Orders
          </span>
        </div>
      )}

      {/* Main Navigation Bar - Centered Floating Box */}
      <nav className={cn(
        "fixed left-0 w-full transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] px-4 md:px-8",
        isMenuOpen ? "z-[95] top-0 pt-6" : "z-[75] top-12"
      )}>
        <div className={cn(
          "mx-auto max-w-2xl transition-all duration-700 flex items-center justify-between px-6 py-3 rounded-full border transition-all duration-700",
          isMenuOpen 
            ? "glass-panel-dark border-white/10" 
            : (isScrolled 
                ? "bg-white/90 backdrop-blur-md border-black/5 shadow-2xl" 
                : "bg-white/5 backdrop-blur-sm border-white/10 shadow-none")
        )}>
          
          {/* Menu Trigger */}
          <div className="flex items-center">
             <button 
               onClick={() => setIsMenuOpen(!isMenuOpen)}
               className={cn(
                 "p-2.5 rounded-full transition-all active:scale-90",
                 (isMenuOpen || !isScrolled) ? "text-white" : "text-emerald-deep"
               )}
             >
               <Menu className="w-6 h-6" />
             </button>
          </div>

          {/* Centered Logo */}
          <Link href="/" className="flex flex-col items-center group touch-none">
            <h1 className={cn(
               "text-lg md:text-xl font-serif tracking-[0.4em] uppercase transition-colors duration-500",
               (isMenuOpen || !isScrolled) ? "text-white" : "text-emerald-deep"
            )}>
              Masaya 
            </h1>
            <span className="text-[6px] md:text-[7px] uppercase tracking-[0.6em] text-gold-premium font-bold -mt-0.5">Monaco</span>
          </Link>

          {/* Utilities */}
          <div className="flex items-center">
             <button 
               onClick={() => setIsCartOpen(true)}
               className={cn(
                 "relative p-2.5 rounded-full transition-all active:scale-90",
                 (isMenuOpen || !isScrolled) ? "text-white" : "text-emerald-deep"
               )}
             >
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 bg-gold-premium text-white text-[7px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold">0</span>
             </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Pop-up Box - The Emerald Vault (Innovative 3D Edition) */}
      <AnimatePresence mode="wait">
        {isMenuOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            {/* Immersive Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-[40px] saturate-[180%]"
            />
            
            {/* The 3D Vault Pop-up */}
            <motion.div
              initial={{ opacity: 0, rotateX: 60, scale: 0.8, y: 100 }}
              animate={{ opacity: 1, rotateX: 0, scale: 1, y: 0 }}
              exit={{ opacity: 0, rotateX: -30, scale: 0.9, y: -20 }}
              transition={{ 
                type: "spring",
                damping: 30,
                stiffness: 250,
                mass: 1.2
              }}
              style={{ perspective: "1000px" }}
              className="relative w-full max-w-[360px] glass-panel-dark overflow-hidden rounded-[3.5rem] p-1 flex flex-col shadow-[0_50px_100px_rgba(0,163,108,0.25)] border border-white/20"
            >
              {/* Internal Glow Elements */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-emerald-lux opacity-20 blur-[60px] pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-gold-premium opacity-10 blur-[40px] pointer-events-none" />

              {/* Box Content Header */}
              <div className="relative z-10 flex justify-between items-center px-10 py-8 mb-2">
                 <div className="flex flex-col">
                    <span className="text-[11px] uppercase tracking-[0.5em] font-black text-emerald-lux mb-1">Portfolio</span>
                    <span className="text-[8px] uppercase tracking-[0.3em] font-bold text-white/30 italic">L'Art de Vivre</span>
                 </div>
                 <button onClick={() => setIsMenuOpen(false)} className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center text-white/60 hover:text-white transition-all active:scale-95 group">
                    <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-500" />
                 </button>
              </div>

              {/* High-Density Editorial Links */}
              <div className="relative z-10 flex flex-col gap-1 px-4 pb-4">
                {navLinks.map((link, idx) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + idx * 0.08 }}
                  >
                    <Link 
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="relative overflow-hidden flex items-center justify-between p-7 rounded-[2.5rem] border border-transparent hover:border-white/10 hover:bg-white/5 transition-all group active:scale-[0.98]"
                    >
                      <div className="relative pb-1">
                        <span className="text-3xl font-serif text-white tracking-tight block group-hover:translate-x-2 transition-transform duration-700">{link.name}</span>
                        <div className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-emerald-lux group-hover:w-full transition-all duration-700 delay-100" />
                      </div>
                      <div className="w-8 h-8 rounded-full border border-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-700">
                        <ChevronRight className="w-3 h-3 text-emerald-lux" />
                      </div>

                      {/* Hover Flash Effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-emerald-lux/10 to-transparent -translate-x-full group-hover:translate-x-0 transition-transform duration-[1s] pointer-events-none" />
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Premium Utility Dock */}
              <div className="relative z-10 grid grid-cols-2 gap-2 p-4 mt-2">
                 <button className="flex flex-col items-center gap-4 py-8 rounded-[2.5rem] bg-white/[0.03] text-white border border-white/5 hover:bg-white/5 transition-all active:scale-95 group">
                    <User className="w-6 h-6 text-emerald-lux opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
                    <span className="text-[10px] uppercase tracking-[0.4em] font-black opacity-60">Privé</span>
                 </button>
                 <button className="flex flex-col items-center gap-4 py-8 rounded-[2.5rem] bg-white/[0.03] text-white border border-white/5 hover:bg-white/5 transition-all active:scale-95 group">
                    <Globe className="w-6 h-6 text-gold-premium opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
                    <span className="text-[10px] uppercase tracking-[0.4em] font-black opacity-60">Paris</span>
                 </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};
