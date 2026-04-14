"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { User, ShieldCheck, ArrowRight, Mail, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState<"customer" | "admin">("customer");

  return (
    <main className="min-h-screen flex flex-col bg-canvas">
      <Navbar />
      
      <div className="flex-1 flex items-center justify-center px-6 pt-32 pb-24 relative overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-gold-200/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-gold-500/10 rounded-full blur-[100px]" />

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="glass-panel p-10 ios-shadow rounded-[32px] relative z-10">
            <div className="text-center mb-10">
              <h1 className="text-3xl font-serif mb-2 tracking-tight">Welcome to Masaya</h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-luxury-gray">
                Experience Timeless Elegance
              </p>
            </div>

            {/* Tab Switcher */}
            <div className="flex bg-black/5 p-1 rounded-2xl mb-8 relative">
               <motion.div 
                 layoutId="activeTab"
                 className="absolute inset-y-1 bg-white rounded-xl shadow-sm z-0"
                 animate={{ 
                   left: activeTab === "customer" ? "4px" : "50%",
                   right: activeTab === "customer" ? "50%" : "4px"
                 }}
                 transition={{ type: "spring", stiffness: 300, damping: 30 }}
               />
               <button 
                 onClick={() => setActiveTab("customer")}
                 className={cn(
                   "flex-1 py-3 text-[10px] uppercase tracking-widest font-bold z-10 transition-colors",
                   activeTab === "customer" ? "text-foreground" : "text-luxury-gray"
                 )}
               >
                 <div className="flex items-center justify-center gap-2">
                   <User className="w-3 h-3" />
                   Customer
                 </div>
               </button>
               <button 
                 onClick={() => setActiveTab("admin")}
                 className={cn(
                   "flex-1 py-3 text-[10px] uppercase tracking-widest font-bold z-10 transition-colors",
                   activeTab === "admin" ? "text-foreground" : "text-luxury-gray"
                 )}
               >
                 <div className="flex items-center justify-center gap-2">
                   <ShieldCheck className="w-3 h-3" />
                   Admin
                 </div>
               </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="space-y-4">
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-luxury-gray" />
                    <input 
                      type="email" 
                      placeholder="Email Address"
                      className="w-full bg-white/50 border border-black/[0.05] rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                    />
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-luxury-gray" />
                    <input 
                      type="password" 
                      placeholder="Password"
                      className="w-full bg-white/50 border border-black/[0.05] rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                    />
                  </div>
                  {activeTab === "admin" && (
                     <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-500" />
                        <input 
                          type="text" 
                          placeholder="Admin Secret Key"
                          className="w-full bg-gold-50/50 border border-gold-200/50 rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-gold-500 transition-colors"
                        />
                     </div>
                  )}
                </div>

                <div className="flex items-center justify-between text-[10px] uppercase tracking-widest">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" className="w-3 h-3 accent-gold-500" />
                    <span className="text-luxury-gray group-hover:text-foreground transition-colors">Remember me</span>
                  </label>
                  <button className="text-gold-500 hover:text-gold-600 transition-colors font-bold">Forgot Password?</button>
                </div>

                <button className={cn(
                  "w-full py-5 rounded-2xl uppercase text-[11px] tracking-[0.3em] font-bold flex items-center justify-center gap-3 transition-all",
                  activeTab === "admin" ? "bg-foreground text-white hover:bg-black" : "bg-gold-500 text-white hover:bg-gold-600 shadow-lg shadow-gold-500/20"
                )}>
                  Sign In 
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="text-center text-[10px] uppercase tracking-widest text-luxury-gray">
                  {activeTab === "customer" ? (
                    <>New to Masaya? <button className="text-gold-500 font-bold hover:underline">Create Account</button></>
                  ) : (
                    <>Security notice: Unauthorized access is prohibited</>
                  )}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      <Footer />
    </main>
  );
}
