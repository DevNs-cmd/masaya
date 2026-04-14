"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { formatPrice, cn } from "@/lib/utils";
import Image from "next/image";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer = ({ isOpen, onClose }: CartDrawerProps) => {
  // Mock cart items with premium data
  const items = [
    { id: "1", name: "Meteorite Petit Ring", price: 95000, quantity: 1, image: "/rings.png", variant: "18K Gold", size: "52" }
  ];

  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-[10px]"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 35, stiffness: 300, mass: 0.8 }}
            className="fixed top-0 right-0 bottom-0 w-full md:max-w-lg glass-panel z-[110] flex flex-col shadow-[-30px_0_60px_rgba(0,0,0,0.15)] md:rounded-l-[3rem] border-y-0 border-r-0"
          >
            {/* Header */}
            <div className="p-6 md:p-10 flex justify-between items-center relative">
              <div className="absolute bottom-0 left-10 right-10 h-[1px] bg-gradient-to-r from-transparent via-black/10 to-transparent" />
              <div className="flex items-center gap-4">
                <ShoppingBag className="w-5 h-5 stroke-[1.5px] text-emerald-deep" />
                <h2 className="text-3xl font-serif tracking-widest uppercase">Your Bag</h2>
              </div>
              <button onClick={onClose} className="p-3 bg-black/5 rounded-full hover:bg-black hover:text-white hover:rotate-90 transition-all duration-500">
                <X className="w-5 h-5 stroke-[1.5px]" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto px-6 md:px-10 py-8 custom-scrollbar">
              {items.length > 0 ? (
                <div className="space-y-10">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-8 group">
                      <div className="w-32 aspect-[3/4] relative bg-stone-50 rounded-[2rem] overflow-hidden shadow-sm">
                        <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                      </div>
                      <div className="flex-1 flex flex-col justify-center py-2">
                        <div className="mb-4">
                          <h3 className="text-xl font-serif tracking-tight leading-snug mb-2">{item.name}</h3>
                          <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] font-black text-foreground/40 mb-3">
                             <span>{item.variant}</span>
                             <span className="w-1 h-1 rounded-full bg-gold-premium/40" />
                             <span>Size {item.size}</span>
                          </div>
                          <p className="text-lg font-black tracking-tighter">{formatPrice(item.price)}</p>
                        </div>
                        
                        <div className="flex justify-between items-center mt-auto">
                          <div className="flex items-center glass-panel rounded-full overflow-hidden border border-black/5">
                             <button className="px-4 py-2 hover:bg-black/5 transition-colors text-lg leadning-none">-</button>
                             <span className="px-4 py-2 text-[10px] font-black">{item.quantity}</span>
                             <button className="px-4 py-2 hover:bg-black/5 transition-colors text-lg leading-none">+</button>
                          </div>
                          <button className="text-foreground/30 hover:text-rose-500 hover:scale-110 transition-all duration-300 p-2">
                            <Trash2 className="w-4 h-4 stroke-[1.5px]" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {/* Complimentary Perks Callout */}
                  <div className="mt-12 p-6 rounded-[2rem] bg-emerald-deep/5 border border-emerald-deep/10 flex items-start gap-4">
                     <span className="text-2xl mt-1">✨</span>
                     <div>
                        <h4 className="text-[10px] uppercase tracking-[0.3em] font-black text-emerald-deep mb-2">Maison Privileges</h4>
                        <p className="text-xs text-foreground/60 leading-relaxed">Your order includes a signature Monaco presentation box, complimentary sizing, and a 3-year authentication certificate.</p>
                     </div>
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-24 h-24 rounded-full glass-panel flex items-center justify-center mb-8 border border-black/5 shadow-xl">
                     <ShoppingBag className="w-8 h-8 text-foreground/30 stroke-[1px]" />
                  </div>
                  <h3 className="text-3xl font-serif italic mb-4">Your vault is empty</h3>
                  <p className="text-[10px] uppercase tracking-[0.3em] font-black text-foreground/40 mb-10 max-w-[200px] leading-loose">
                    Discover our masterpieces to begin your collection
                  </p>
                  <button onClick={onClose} className="btn-secondary">Explore Jewelry</button>
                </div>
              )}
            </div>

            {/* Footer Checkout Area */}
            {items.length > 0 && (
              <div className="p-6 md:p-10 bg-white/40 backdrop-blur-md relative z-20 shadow-[0_-20px_50px_rgba(0,0,0,0.05)] border-t border-black/5">
                <div className="flex justify-between items-end mb-6">
                  <span className="text-[10px] uppercase tracking-[0.4em] font-black text-foreground/50">Estimated Total</span>
                  <span className="text-4xl font-serif tracking-tighter">{formatPrice(total)}</span>
                </div>
                <div className="w-full h-[1px] bg-black/5 mb-6" />
                <p className="text-[9px] uppercase tracking-[0.3em] font-bold text-foreground/40 text-center mb-8">
                  Duties & Regional Taxes calculated at secure checkout
                </p>
                <button className="w-full flex items-center justify-between bg-emerald-deep text-white p-6 rounded-[2rem] hover:bg-emerald-lux hover:-translate-y-1 transition-all duration-500 group shadow-2xl shadow-emerald-deep/20">
                  <span className="text-[11px] uppercase tracking-[0.4em] font-black">Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                </button>
                <div className="flex justify-center mt-6 gap-4 opacity-30">
                   {/* Abstract payment/security logos placeholder */}
                   <div className="w-8 h-4 rounded bg-black" />
                   <div className="w-8 h-4 rounded bg-black" />
                   <div className="w-8 h-4 rounded bg-black" />
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
