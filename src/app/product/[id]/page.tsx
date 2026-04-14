"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { formatPrice, cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ShoppingBag, Heart, Share2, Ruler, ShieldCheck, Truck } from "lucide-react";

// Mock product data for the demo
const product = {
  id: "1",
  name: "Meteorite Petit Ring",
  price: 95,
  category: "Rings",
  description: "A delicate yet striking piece, the Meteorite Petit Ring is inspired by the cosmic beauty of the Monaco night sky. Crafted with precision and adorned with fine stones, it brings a touch of celestial elegance to your everyday style.",
  details: [
    "Material: 925 Sterling Silver",
    "Stone: Micropaved grey zirconias",
    "Handcrafted in Monaco",
    "2-year international warranty"
  ],
  images: ["/rings.png", "/hero-jewelry.png"],
  colors: ["Silver", "Gold", "Rose Gold"],
  sizes: ["48", "50", "52", "54", "56"]
};

export default function ProductDetailPage() {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[2]);
  const [mainImage, setMainImage] = useState(product.images[0]);

  return (
    <main className="flex min-h-screen flex-col bg-white">
      <Navbar />
      
      <div className="pt-32 pb-24 px-6 md:px-12 max-w-[1600px] mx-auto w-full">
        {/* Breadcrumbs */}
        <nav className="text-[10px] uppercase tracking-[0.2em] text-gray-400 mb-12">
          <span className="hover:text-foreground cursor-pointer transition-colors">Home</span>
          <span className="mx-2">/</span>
          <span className="hover:text-foreground cursor-pointer transition-colors">{product.category}</span>
          <span className="mx-2">/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Left: Image Gallery */}
          <div className="w-full lg:w-3/5 flex gap-4">
             <div className="hidden md:flex flex-col gap-4">
               {product.images.map((img, i) => (
                 <div 
                   key={i} 
                   className={cn(
                    "w-20 aspect-square relative cursor-pointer border transition-colors",
                    mainImage === img ? "border-gold-500" : "border-gray-100 hover:border-gray-300"
                   )}
                   onClick={() => setMainImage(img)}
                 >
                   <Image src={img} alt={`${product.name} view ${i}`} fill className="object-cover" />
                 </div>
               ))}
             </div>
             <div className="flex-1 aspect-[4/5] relative bg-[#F8F8F8]">
                <Image src={mainImage} alt={product.name} fill className="object-cover" />
             </div>
          </div>

          {/* Right: Product Info */}
          <div className="w-full lg:w-2/5 flex flex-col pt-4">
            <span className="text-gold-500 text-[9px] uppercase tracking-[0.4em] font-bold mb-4">Masaya Fine Jewelry</span>
            <h1 className="text-3xl md:text-5xl font-serif mb-6 tracking-tight leading-tight">{product.name}</h1>
            <p className="text-xl font-light mb-8 text-foreground/70 uppercase tracking-widest">{formatPrice(product.price)}</p>
            
            <div className="w-full h-[1px] bg-black/[0.03] mb-8" />

            {/* Selection Options */}
            <div className="mb-10">
               <p className="text-[10px] uppercase tracking-[0.2em] font-bold mb-4">Select Finish: <span className="font-normal text-luxury-gray ml-2">{selectedColor}</span></p>
               <div className="flex gap-4">
                  {product.colors.map(color => (
                    <button 
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={cn(
                        "w-10 h-10 rounded-full border flex items-center justify-center p-1 transition-all duration-500",
                        selectedColor === color ? "border-foreground scale-110 shadow-lg" : "border-black/[0.05]"
                      )}
                    >
                      <div className={cn(
                        "w-full h-full rounded-full ios-shadow",
                        color === "Silver" ? "bg-gray-300" : color === "Gold" ? "bg-gold-400" : "bg-red-200"
                      )} />
                    </button>
                  ))}
               </div>
            </div>

            <div className="mb-12">
               <div className="flex justify-between items-center mb-5">
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold">Ring Size: <span className="font-normal text-luxury-gray ml-2">{selectedSize}</span></p>
                  <button className="text-[8px] uppercase tracking-[0.3em] flex items-center gap-2 text-gray-400 hover:text-foreground transition-colors">
                    <Ruler className="w-3 h-3" />
                    Discovery Guide
                  </button>
               </div>
               <div className="grid grid-cols-5 gap-3">
                  {product.sizes.map(size => (
                    <button 
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        "py-3.5 rounded-xl border text-[10px] uppercase tracking-widest transition-all duration-500 font-bold",
                        selectedSize === size ? "bg-foreground text-white border-foreground shadow-lg" : "border-black/[0.05] hover:bg-black/[0.02]"
                      )}
                    >
                      {size}
                    </button>
                  ))}
               </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-4 mb-12">
               <button className="w-full bg-gold-500 text-white py-5 rounded-2xl uppercase text-[10px] tracking-[0.4em] font-bold hover:bg-gold-600 transition-all duration-500 shadow-xl shadow-gold-500/20 flex items-center justify-center gap-4">
                 <ShoppingBag className="w-4 h-4" />
                 Add to Bag
               </button>
               <div className="flex gap-3">
                  <button className="flex-1 border border-black/[0.05] rounded-2xl py-4 flex items-center justify-center gap-3 hover:bg-black/[0.02] transition-all uppercase text-[9px] tracking-[0.2em] font-bold">
                    <Heart className="w-4 h-4" />
                    Wishlist
                  </button>
                  <button className="w-16 border border-black/[0.05] rounded-2xl py-4 flex items-center justify-center hover:bg-black/[0.02] transition-all">
                    <Share2 className="w-4 h-4" />
                  </button>
               </div>
            </div>

            {/* Product Details Accrodion */}
            <div className="space-y-6">
               <div className="border-t border-gray-100 pt-6">
                  <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold mb-4">Description</h3>
                  <p className="text-sm text-luxury-gray leading-relaxed font-light">
                    {product.description}
                  </p>
               </div>
               <div className="border-t border-gray-100 pt-6">
                  <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold mb-4">Product Details</h3>
                  <ul className="list-disc list-inside text-sm text-luxury-gray space-y-2 font-light">
                    {product.details.map((detail, idx) => (
                      <li key={idx}>{detail}</li>
                    ))}
                  </ul>
               </div>
            </div>

            {/* Trust Badges */}
            <div className="mt-16 grid grid-cols-3 gap-4 border-t border-gray-100 pt-12">
               <div className="flex flex-col items-center text-center gap-3">
                  <ShieldCheck className="w-6 h-6 text-gold-500" strokeWidth={1} />
                  <span className="text-[8px] uppercase tracking-widest">Premium quality</span>
               </div>
               <div className="flex flex-col items-center text-center gap-3">
                  <Truck className="w-6 h-6 text-gold-500" strokeWidth={1} />
                  <span className="text-[8px] uppercase tracking-widest">Free Shipping</span>
               </div>
               <div className="flex flex-col items-center text-center gap-3">
                  <ShoppingBag className="w-6 h-6 text-gold-500" strokeWidth={1} />
                  <span className="text-[8px] uppercase tracking-widest">30 Day Returns</span>
               </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </main>
  );
}
