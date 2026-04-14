"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const collections = [
  { name: "Timeless Rings", image: "/rings.png", href: "/category/rings", tag: "Engagement" },
  { name: "Fine Earrings", image: "/earrings.png", href: "/category/earrings", tag: "Signature" },
  { name: "Statement Necklaces", image: "/necklaces.png", href: "/category/necklaces", tag: "High Jewelry" },
  { name: "Cuff Bracelets", image: "/bracelets.png", href: "/category/bracelets", tag: "Modern Mix" },
];

export const CollectionGrid = () => {
  return (
    <div className="luxury-container">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
         <div className="max-w-3xl">
           <span className="label-mini text-gold-premium mb-6 block">Precious Selection</span>
           <h2 className="heading-lg font-serif">
             The Curated <span className="italic opacity-50">Vault</span>
           </h2>
         </div>
         <Link href="/category/all" className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.25em] font-semibold border-b border-black/10 pb-3 hover:border-gold-premium transition-all">
           Explore Entire Boutique
           <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
         </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 px-2 md:px-10 mt-8 mb-24">
        {collections.map((collection, index) => (
          <motion.div
            key={collection.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-stone-100"
          >
            <Link href={collection.href} className="block w-full h-full">
              <Image
                src={collection.image}
                alt={collection.name}
                fill
                className="object-cover transition-transform duration-[2s] group-hover:scale-110"
              />
              
              {/* iOS Style Glass Label */}
              <div className="absolute inset-x-3 bottom-3 p-4 md:p-6 glass-panel rounded-[1.5rem] flex flex-col items-center justify-center text-center transition-all duration-700 group-hover:bg-white md:group-hover:translate-y-[-10px] md:group-hover:shadow-2xl">
                <span className="text-[7px] md:text-[9px] uppercase tracking-[0.3em] font-black text-gold-premium mb-1 md:mb-2 opacity-60">{collection.tag}</span>
                <h3 className="text-sm md:text-xl font-serif text-foreground leading-tight">{collection.name}</h3>
                <div className="w-4 h-[1px] bg-gold-premium/30 mt-3 md:mt-4 group-hover:w-12 transition-all duration-700" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
