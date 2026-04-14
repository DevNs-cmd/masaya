"use client";

import React from "react";
import Link from "next/link";
import { Globe, Mail, ArrowRight } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-emerald-deep text-white pt-32 pb-16 relative overflow-hidden">
      {/* Abstract Footer Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-premium/5 rounded-full blur-[120px] -translate-y-1/2" />

      <div className="luxury-container relative z-10">
        
        {/* Top Newsletter & Brand Segment */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-20 mb-32 pb-24 border-b border-white/10">
           <div className="max-w-xl">
             <div className="flex items-center gap-4 mb-10">
               <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center font-serif italic text-gold-premium">M</div>
               <span className="text-[10px] uppercase tracking-[0.3em] font-black text-white/50">Masaya Monaco</span>
             </div>
             <h2 className="text-4xl md:text-5xl font-serif leading-[1.1] mb-8">
               Join the Inner Circle
             </h2>
             <p className="text-white/40 text-sm leading-relaxed mb-10 max-w-sm">
               Subscribe to receive exclusive invitations to high jewelry unveilings and private boutique events.
             </p>
             <div className="relative group max-w-md">
                <input 
                  type="email" 
                  placeholder="E-mail Address" 
                  className="w-full bg-transparent border-b border-white/30 py-4 focus:outline-none focus:border-gold-premium transition-colors pr-10 text-[11px] uppercase tracking-widest placeholder:text-white/20 font-black"
                />
                <button className="absolute right-0 bottom-4 hover:translate-x-2 transition-transform">
                  <ArrowRight className="w-5 h-5 text-white/40 group-focus-within:text-gold-premium transition-colors" />
                </button>
             </div>
           </div>

           <div className="flex gap-4">
              {['Ig', 'Fb', 'Xx', 'Pt'].map((social, i) => (
                 <a key={i} href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-emerald-deep transition-all duration-500 group">
                    <span className="text-[11px] font-serif tracking-widest opacity-60 group-hover:opacity-100">{social}</span>
                 </a>
              ))}
           </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-16 mb-32">
          {/* Column 1 */}
          <div className="flex flex-col gap-10">
            <h3 className="text-[10px] uppercase tracking-[0.4em] font-black text-gold-premium">The Maison</h3>
            <div className="flex flex-col gap-5 text-[11px] uppercase tracking-[0.2em] font-bold text-white/40">
              <Link href="#" className="hover:text-white transition-colors">Our History</Link>
              <Link href="#" className="hover:text-white transition-colors">Artisanship</Link>
              <Link href="#" className="hover:text-white transition-colors">Sustainability</Link>
              <Link href="#" className="hover:text-white transition-colors">Careers</Link>
            </div>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-10">
            <h3 className="text-[10px] uppercase tracking-[0.4em] font-black text-gold-premium">Collections</h3>
            <div className="flex flex-col gap-5 text-[11px] uppercase tracking-[0.2em] font-bold text-white/40">
              <Link href="#" className="hover:text-white transition-colors">High Jewelry</Link>
              <Link href="#" className="hover:text-white transition-colors">Engagement</Link>
              <Link href="#" className="hover:text-white transition-colors">Fine Jewelry</Link>
              <Link href="#" className="hover:text-white transition-colors">Gifts</Link>
            </div>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-10">
            <h3 className="text-[10px] uppercase tracking-[0.4em] font-black text-gold-premium">Client Care</h3>
            <div className="flex flex-col gap-5 text-[11px] uppercase tracking-[0.2em] font-bold text-white/40">
              <Link href="#" className="hover:text-white transition-colors">Contact Us</Link>
              <Link href="#" className="hover:text-white transition-colors">Book Appointment</Link>
              <Link href="#" className="hover:text-white transition-colors">Care Guide</Link>
              <Link href="#" className="hover:text-white transition-colors">Track Order</Link>
            </div>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col gap-10">
             <h3 className="text-[10px] uppercase tracking-[0.4em] font-black text-gold-premium">Boutiques</h3>
             <div className="flex flex-col gap-5 text-[11px] uppercase tracking-[0.2em] font-bold text-white/40">
               <span className="leading-loose normal-case tracking-wider font-medium text-sm">
                 Avenue Princesse Grace <br />
                 98000 Monaco <br />
               </span>
               <Link href="#" className="border-b border-white/20 pb-1 self-start hover:border-gold-premium hover:text-white transition-all mt-2">View All Boutiques</Link>
             </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8 relative">
          <p className="text-[9px] uppercase tracking-[0.4em] text-white/30 font-black">
            © {new Date().getFullYear()} Masaya Monaco. All rights reserved.
          </p>
          
          <div className="absolute left-1/2 -top-14 -translate-x-1/2 opacity-5 pointer-events-none hidden md:block">
             <h1 className="text-[8rem] font-serif uppercase tracking-[0.5em] leading-none">Masaya</h1>
          </div>

          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 text-[9px] uppercase tracking-[0.4em] font-black text-white/30">
            <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms</Link>
            <Link href="#" className="hover:text-white transition-colors">Cookies</Link>
            <Link href="#" className="hover:text-white transition-colors">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
