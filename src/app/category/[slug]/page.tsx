"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/shop/ProductCard";
import { useParams } from "next/navigation";
import { formatPrice, cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, SlidersHorizontal, Grid, List } from "lucide-react";

const allProducts = [
  {
    id: "1",
    name: "Meteorite Petit Ring",
    price: 95,
    category: "Rings",
    image: "/rings.png",
    hoverImage: "/necklaces.png",
  },
  {
    id: "2",
    name: "Eclat Dangling Earrings",
    price: 155,
    category: "Earrings",
    image: "/earrings.png",
    hoverImage: "/bracelets.png",
  },
  {
    id: "3",
    name: "Celestial Pendant Necklace",
    price: 210,
    category: "Necklaces",
    image: "/necklaces.png",
    hoverImage: "/rings.png",
  },
  {
    id: "4",
    name: "Golden Weaver Bracelet",
    price: 130,
    category: "Bracelets",
    image: "/bracelets.png",
    hoverImage: "/earrings.png",
  },
];

export default function CategoryPage() {
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const params = useParams();
  const slug = params.slug as string;
  const categoryName = slug === 'all' ? 'All Jewelry' : slug.charAt(0).toUpperCase() + slug.slice(1);

  const filteredProducts = slug === 'all' 
    ? allProducts 
    : allProducts.filter((p) => p.category.toLowerCase() === slug.toLowerCase());

  return (
    <main className="flex min-h-screen flex-col bg-[#FDFDFD]">
      <Navbar />
      
      {/* Eye-Catchy Editorial Category Header */}
      <section className="relative pt-64 pb-32 bg-white overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-rich/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="luxury-container relative z-10 flex flex-col items-center text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4 mb-8"
          >
             <div className="w-12 h-[1px] bg-gold-premium" />
             <span className="label-mini text-gold-premium font-black">Maison Collections</span>
             <div className="w-12 h-[1px] bg-gold-premium" />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
            className="text-7xl md:text-9xl font-serif tracking-tight leading-none mb-10"
          >
            {categoryName}
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-foreground/40 max-w-2xl text-lg md:text-xl font-sans leading-relaxed italic"
          >
            An exquisite selection of rare stones and precious metals, hand-forged in the heart of Monte Carlo.
          </motion.p>
        </div>
      </section>

      {/* Grid Controls - High-Density Professional Bar */}
      <div className="luxury-container py-12">
        <div className="sticky top-24 z-30 glass-panel rounded-3xl p-6 flex flex-col md:flex-row justify-between items-center gap-6 mb-20 shadow-xl border-white/50">
           <div className="flex items-center gap-10">
              <button className="flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] font-black border-r border-black/5 pr-10 hover:text-gold-premium transition-colors">
                 <SlidersHorizontal className="w-4 h-4" />
                 Filters
              </button>
              
              <div className="hidden lg:flex gap-6">
                 {['Stone Type', 'Metal', 'Price Range', 'Delivery'].map(f => (
                    <button key={f} className="text-[10px] uppercase tracking-widest text-foreground/40 hover:text-foreground transition-all flex items-center gap-2 font-bold">
                       {f} <ChevronDown className="w-3 h-3 opacity-30" />
                    </button>
                 ))}
              </div>
           </div>

           <div className="flex items-center gap-8">
              <div className="flex items-center gap-2 bg-black/5 p-1 rounded-xl mr-4">
                 <button 
                  onClick={() => setViewMode('grid')}
                  className={cn("p-2 rounded-lg transition-all", viewMode === 'grid' ? "bg-white shadow-sm text-emerald-deep" : "text-black/30 hover:text-black")}
                 >
                   <Grid className="w-4 h-4" />
                 </button>
                 <button 
                  onClick={() => setViewMode('list')}
                  className={cn("p-2 rounded-lg transition-all", viewMode === 'list' ? "bg-white shadow-sm text-emerald-deep" : "text-black/30 hover:text-black")}
                 >
                   <List className="w-4 h-4" />
                 </button>
              </div>

              <div className="relative group">
                 <button 
                  onClick={() => setIsSortOpen(!isSortOpen)}
                  className="flex items-center gap-4 text-[11px] uppercase tracking-[0.2em] font-black bg-emerald-deep text-white px-8 py-3.5 rounded-2xl hover:bg-black transition-all shadow-lg"
                 >
                   Sort By
                   <ChevronDown className={cn("w-4 h-4 transition-transform duration-500", isSortOpen && "rotate-180")} />
                 </button>
                 
                 <AnimatePresence>
                   {isSortOpen && (
                     <motion.div 
                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 15, scale: 0.95 }}
                        className="absolute top-full right-0 mt-4 w-64 glass-panel rounded-[2rem] overflow-hidden py-4 z-40 shadow-2xl border-white/40"
                     >
                        {['Royal Recommendation', 'Maison New Arrivals', 'Price: Elegance to Lux', 'Price: Lux to Elegance'].map(opt => (
                           <button key={opt} className="w-full text-left px-8 py-4 text-[10px] uppercase tracking-[0.2em] font-black hover:bg-gold-premium/10 hover:text-emerald-deep transition-all border-b border-black/[0.02] last:border-0">
                              {opt}
                           </button>
                        ))}
                     </motion.div>
                   )}
                 </AnimatePresence>
              </div>
           </div>
        </div>

        {/* Product Grid - Premium Spacing & Eye-Catchy Flow */}
        <div className={cn(
          "grid gap-x-8 gap-y-20",
          viewMode === 'grid' ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" : "grid-cols-1"
        )}>
          {filteredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
          
          {filteredProducts.length === 0 && (
            <div className="col-span-full py-48 text-center flex flex-col items-center">
               <div className="w-24 h-24 mb-10 relative">
                  <div className="absolute inset-0 bg-gold-premium/10 rounded-full animate-ping" />
                  <div className="relative z-10 w-full h-full flex items-center justify-center text-4xl text-gold-premium">✧</div>
               </div>
               <h3 className="text-4xl font-serif italic mb-6">No treasures found...</h3>
               <p className="text-foreground/40 mb-12 max-w-sm">The piece you seek might be in our vault or yet to be crafted.</p>
               <button onClick={() => window.location.href = '/category/all'} className="btn-premium">Browse All Masterpieces</button>
            </div>
          )}
        </div>
      </div>

      {/* Pagination / Load More Pacing */}
      {filteredProducts.length > 0 && (
        <section className="py-32 flex flex-col items-center">
           <div className="w-[1px] h-20 bg-black/10 mb-8" />
           <button className="text-[11px] uppercase tracking-[0.4em] font-black hover:text-gold-premium transition-all">
             Discover More Pieces
           </button>
        </section>
      )}

      <Footer />
    </main>
  );
}
