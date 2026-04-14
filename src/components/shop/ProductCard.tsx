"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice, cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Star, Heart } from "lucide-react";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  hoverImage: string;
  category: string;
}

export const ProductCard = ({ id, name, price, image, hoverImage, category }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [activeImage, setActiveImage] = useState(image);

  return (
    <div 
      className="group flex flex-col gap-6"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Aesthetic Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] bg-[#F9F9F8] transition-all duration-1000 group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)]">
        <Link href={`/product/${id}`} className="block h-full w-full">
          <Image
            src={activeImage}
            alt={name}
            fill
            className={cn(
              "object-cover transition-all duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)]",
              isHovered ? "scale-105" : "scale-100"
            )}
          />
          {activeImage === image && hoverImage && (
            <Image
              src={hoverImage}
              alt={`${name} hover`}
              fill
              className={cn(
                "object-cover transition-all duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)] absolute inset-0 opacity-0",
                isHovered && "opacity-100 scale-105"
              )}
            />
          )}
        </Link>
        
        {/* Subtle Wishlist Trigger */}
        <button className="absolute top-6 right-6 w-10 h-10 rounded-full glass-panel flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 hover:scale-110 shadow-sm translate-y-2 group-hover:translate-y-0">
          <Heart className="w-3.5 h-3.5 text-foreground stroke-[1.5px]" />
        </button>

        {/* Status Badge - Minimalist */}
        <div className="absolute top-6 left-6">
           <span className="glass-panel-dark text-white text-[8px] uppercase tracking-[0.2em] font-semibold px-4 py-1.5 rounded-full">
              Rare Piece
           </span>
        </div>

        {/* Quick Add - Sophisticated Interaction */}
        <AnimatePresence>
          {isHovered && (
            <motion.button
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              className="absolute bottom-6 left-6 right-6 py-4 bg-white text-foreground text-[9px] uppercase tracking-[0.3em] font-bold rounded-xl shadow-xl hover:bg-emerald-deep hover:text-white transition-all duration-500 flex items-center justify-center gap-3"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Quick Add
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Product Details - Editorial Layout */}
      <div className="flex flex-col gap-3 px-1">
        <div className="flex justify-between items-center">
           <span className="label-mini !text-luxury-gray/60">{category}</span>
           <div className="flex items-center gap-1.5">
              <Star className="w-2.5 h-2.5 fill-gold-premium text-gold-premium" />
              <span className="text-[10px] font-medium text-luxury-gray tracking-wider">4.9</span>
           </div>
        </div>

        <Link href={`/product/${id}`} className="block space-y-2">
          <h3 className="text-xl md:text-2xl font-serif text-foreground tracking-tight leading-tight">
            {name}
          </h3>
          
          <div className="flex items-center gap-4">
             <p className="text-lg font-medium text-foreground tracking-tight">
               {formatPrice(price)}
             </p>
             <div className="flex items-center gap-2">
                <p className="text-xs text-luxury-gray line-through opacity-40">
                  {formatPrice(price * 1.4)}
                </p>
                <span className="text-[9px] text-gold-premium font-bold tracking-widest">
                  -30%
                </span>
             </div>
          </div>
        </Link>

        {/* Color Swatches - Refined */}
        <div className="flex items-center justify-between mt-4 pt-5 border-t border-black/[0.04]">
          <div className="flex gap-2.5">
            {[
              { hex: '#D4AF37', label: 'Gold' },
              { hex: '#E5E4E2', label: 'Silver' },
              { hex: '#B76E79', label: 'Rose' }
            ].map((color, idx) => (
              <button 
                key={idx}
                className="w-4 h-4 rounded-full p-[1px] border border-black/5 hover:scale-125 transition-transform duration-300"
                title={color.label}
              >
                <div 
                  className="w-full h-full rounded-full"
                  style={{ backgroundColor: color.hex }}
                />
              </button>
            ))}
          </div>
          <span className="text-[8px] uppercase tracking-[0.4em] font-semibold text-luxury-gray/40">Maison d'Art</span>
        </div>
      </div>
    </div>
  );
};
