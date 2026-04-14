import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { CollectionGrid } from "@/components/sections/CollectionGrid";
import { ProductCarousel } from "@/components/shop/ProductCarousel";
import { BrandStory } from "@/components/sections/BrandStory";
import { AlchemySection } from "@/components/sections/AlchemySection";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-white">
      <Navbar />
      
      <Hero />
      
      {/* Categories Spotlight */}
      <section className="section-padding">
        <CollectionGrid />
      </section>

      {/* Featured Masterpieces */}
      <section className="bg-[#FAF9F6] section-padding">
        <div className="luxury-container">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-8 md:gap-12">
            <div className="max-w-3xl">
               <span className="label-mini text-gold-premium mb-6 block">La Sélection du Moment</span>
               <h2 className="heading-lg font-serif">Masterpieces <br className="hidden md:block" /> <span className="italic opacity-60">En Vogue</span></h2>
            </div>
            <Link href="/category/all" className="group flex items-center gap-4 text-[10px] uppercase tracking-[0.3em] font-semibold text-foreground hover:text-gold-premium transition-all border-b border-black/10 pb-4">
              The Full Vault <span className="group-hover:translate-x-3 transition-transform duration-700">→</span>
            </Link>
          </div>
          <ProductCarousel />
        </div>
      </section>

      {/* Cinematic Spotlight */}
      <section className="py-20 md:py-32 relative">
         <div className="luxury-container">
           <div className="relative h-[70vh] md:h-[85vh] min-h-[600px] w-full rounded-[3rem] overflow-hidden group shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2670&auto=format&fit=crop" 
                alt="Spotlight Background" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[15s] group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
              
              <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 max-w-4xl mx-auto">
                 <div className="flex justify-center mb-12">
                    <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-sm">
                       <span className="text-white text-3xl font-serif italic">M</span>
                    </div>
                 </div>
                 <h2 className="text-white text-5xl md:text-7xl lg:text-[6.5rem] font-serif leading-[0.9] mb-10 tracking-tighter">
                   Sculpted <br /> <span className="italic text-champagne">Lumière.</span>
                 </h2>
                 <p className="text-white/70 text-base md:text-xl font-sans max-w-2xl mx-auto mb-14 leading-relaxed font-light">
                   Experience the pinnacle of fine jewelry. Every curve is mathematically perfected, every stone is curated for its soul.
                 </p>
                 <div className="flex flex-col sm:flex-row items-center justify-center gap-8 w-full sm:w-auto">
                    <button className="px-14 py-6 bg-white text-foreground font-bold uppercase text-[10px] tracking-[0.3em] rounded-full hover:bg-gold-premium hover:text-white transition-all shadow-xl w-full sm:w-auto">
                       The Collections
                    </button>
                    <button className="text-white/80 text-[10px] uppercase tracking-[0.3em] font-bold border-b border-white/30 pb-2 hover:text-white hover:border-white transition-all">
                       Our Philosophy
                    </button>
                 </div>
              </div>
           </div>
         </div>
      </section>

      <BrandStory />

      <section className="section-padding bg-emerald-deep text-white">
        <AlchemySection />
      </section>

      {/* Luxury Quote */}
      <section className="py-32 md:py-48 flex flex-col items-center justify-center text-center px-6 bg-white">
        <div className="w-20 h-[1px] bg-gold-premium/40 mb-16" />
        <blockquote className="max-w-4xl text-2xl md:text-4xl lg:text-5xl font-serif leading-[1.3] italic text-foreground mb-16 px-6">
          "Jewelry is the dialogue between the <span className="text-gold-premium">forever</span> and the <span className="text-gold-premium">moment</span>."
        </blockquote>
        <div className="flex flex-col items-center gap-3">
           <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-luxury-gray">Archive Maison Masaya</span>
           <span className="text-[10px] text-luxury-gray/40 italic font-serif">Monte Carlo, 1926</span>
        </div>
      </section>

      <Footer />
    </main>
  );
}
