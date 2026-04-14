"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  BarChart3, 
  Package, 
  Plus, 
  Settings, 
  Bell, 
  Search, 
  MoreVertical, 
  TrendingUp, 
  AlertCircle,
  Edit,
  Trash2
} from "lucide-react";
import { cn } from "@/lib/utils";

const inventory = [
  { id: "1", name: "Meteorite Petit Ring", price: 95, stock: 12, status: "In Stock" },
  { id: "2", name: "Eclat Dangling Earrings", price: 155, stock: 0, status: "Out of Stock" },
  { id: "3", name: "Celestial Pendant Necklace", price: 210, stock: 3, status: "Low Stock" },
  { id: "4", name: "Golden Weaver Bracelet", price: 130, stock: 24, status: "In Stock" },
];

export default function AdminDashboard() {
  const [activeView, setActiveView] = useState<"overview" | "products" | "notifications">("overview");

  return (
    <div className="flex min-h-screen bg-canvas">
      {/* iOS Sidebar */}
      <aside className="w-72 glass-panel m-4 rounded-[32px] ios-shadow p-8 flex flex-col fixed h-[calc(100vh-32px)]">
        <div className="mb-12">
          <h1 className="text-xl font-serif tracking-[0.3em] uppercase">Masaya</h1>
          <p className="text-[10px] text-luxury-gray uppercase tracking-widest mt-1">Admin Portal</p>
        </div>

        <nav className="flex-1 space-y-2">
           {[
             { id: "overview", label: "Dashboard", icon: BarChart3 },
             { id: "products", label: "Inventory", icon: Package },
             { id: "notifications", label: "Alerts", icon: Bell },
             { id: "settings", label: "Settings", icon: Settings },
           ].map((item) => (
             <button
               key={item.id}
               onClick={() => setActiveView(item.id as any)}
               className={cn(
                 "w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl text-[11px] uppercase tracking-widest font-bold transition-all",
                 activeView === item.id 
                    ? "bg-foreground text-white shadow-lg" 
                    : "text-luxury-gray hover:bg-black/5"
               )}
             >
               <item.icon className="w-4 h-4" />
               {item.label}
             </button>
           ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-black/5">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 rounded-full bg-gold-200 flex items-center justify-center text-gold-700 font-bold">A</div>
             <div>
                <p className="text-[11px] font-bold">Admin User</p>
                <p className="text-[9px] text-luxury-gray">Super Admin</p>
             </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-80 p-12">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-serif tracking-tight">System Overview</h2>
            <p className="text-sm text-luxury-gray">Welcome back, maintaining Masaya's excellence.</p>
          </div>
          <div className="flex bg-white rounded-2xl ios-shadow border border-black/5 px-4 py-2 items-center gap-3 w-80">
            <Search className="w-4 h-4 text-luxury-gray" />
            <input type="text" placeholder="Search resources..." className="bg-transparent text-sm focus:outline-none w-full" />
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
           {[
             { label: "Total Revenue", value: "₹4,20,500", trend: "+12.5%", color: "text-green-500" },
             { label: "Active Orders", value: "48", trend: "Normal", color: "text-blue-500" },
             { label: "Low Stock Items", value: "3 Items", trend: "Urgent", color: "text-red-500" },
           ].map((stat, i) => (
             <motion.div 
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1 }}
               key={stat.label} 
               className="glass-panel p-6 rounded-3xl ios-shadow"
             >
                <p className="text-[10px] uppercase tracking-widest text-luxury-gray mb-2">{stat.label}</p>
                <h3 className="text-2xl font-serif mb-2">{stat.value}</h3>
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold">
                   <TrendingUp className={cn("w-3 h-3", stat.color)} />
                   <span className={stat.color}>{stat.trend}</span>
                </div>
             </motion.div>
           ))}
        </div>

        {/* Inventory Management Section */}
        <section className="glass-panel rounded-[32px] ios-shadow overflow-hidden">
          <div className="p-8 border-b border-black/5 flex justify-between items-center bg-white/50">
             <div>
                <h3 className="text-xl font-serif tracking-tight">Active Inventory</h3>
                <p className="text-[10px] text-luxury-gray uppercase tracking-widest">Real-time stock monitoring</p>
             </div>
             <button className="bg-foreground text-white px-6 py-3 rounded-2xl flex items-center gap-3 text-[10px] uppercase tracking-widest font-bold hover:scale-[1.02] transition-transform">
                <Plus className="w-4 h-4" />
                Add New Product
             </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-black/[0.02] text-[10px] uppercase tracking-widest text-luxury-gray">
                  <th className="px-8 py-5 text-left font-bold">Product Name</th>
                  <th className="px-8 py-5 text-left font-bold">Base Price</th>
                  <th className="px-8 py-5 text-left font-bold">Inventory</th>
                  <th className="px-8 py-5 text-left font-bold">Status</th>
                  <th className="px-8 py-5 text-right font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {inventory.map((item) => (
                  <tr key={item.id} className="hover:bg-black/[0.01] transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-12 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0" />
                        <span className="text-sm font-medium">{item.name}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-sm">₹{item.price * 90}</td>
                    <td className="px-8 py-6">
                       <span className={cn(
                         "text-xs font-bold px-3 py-1 rounded-full",
                         item.stock === 0 ? "bg-red-50 text-red-500" : item.stock < 5 ? "bg-orange-50 text-orange-500" : "bg-green-50 text-green-500"
                       )}>
                         {item.stock} Units
                       </span>
                    </td>
                    <td className="px-8 py-6">
                       <div className="flex items-center gap-2">
                          <div className={cn(
                            "w-1.5 h-1.5 rounded-full",
                            item.stock === 0 ? "bg-red-500" : item.stock < 5 ? "bg-orange-500" : "bg-green-500"
                          )} />
                          <span className="text-[10px] uppercase tracking-widest font-bold">{item.status}</span>
                       </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                       <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-2 hover:bg-black/5 rounded-lg text-luxury-gray">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="p-2 hover:bg-red-50 rounded-lg text-red-400">
                            <Trash2 className="w-4 h-4" />
                          </button>
                       </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Notifications / Alerts Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="glass-panel p-8 rounded-[32px] ios-shadow">
              <div className="flex items-center justify-between mb-8">
                 <h3 className="text-lg font-serif tracking-tight">Inventory Alerts</h3>
                 <span className="bg-red-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">3 NEW</span>
              </div>
              <div className="space-y-4">
                 {[
                   { msg: "Eclat Earings went out of stock.", time: "2 mins ago", type: "error" },
                   { msg: "Celestial Necklace is low on stock (3 remaining).", time: "1 hour ago", type: "warning" },
                   { msg: "Monthly stock report is ready for download.", time: "2 hours ago", type: "info" },
                 ].map((alert, idx) => (
                   <div key={idx} className="flex gap-4 p-4 rounded-2xl bg-black/[0.02] border border-black/5 items-start">
                      <div className={cn(
                        "p-2 rounded-xl mt-0.5",
                        alert.type === "error" ? "bg-red-100 text-red-500" : alert.type === "warning" ? "bg-orange-100 text-orange-500" : "bg-blue-100 text-blue-500"
                      )}>
                        <AlertCircle className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                         <p className="text-[11px] font-medium leading-relaxed">{alert.msg}</p>
                         <p className="text-[9px] text-luxury-gray uppercase tracking-widest mt-1">{alert.time}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           <div className="glass-panel p-8 rounded-[32px] ios-shadow">
              <h3 className="text-lg font-serif tracking-tight mb-8">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-4">
                 {[
                   { label: "Update Prices", icon: TrendingUp },
                   { label: "Ship Orders", icon: Package },
                   { label: "Customer List", icon: Settings },
                   { label: "Export Data", icon: BarChart3 },
                 ].map((action, idx) => (
                   <button key={idx} className="flex flex-col items-center justify-center gap-3 p-6 rounded-[24px] bg-white border border-black/[0.03] hover:shadow-lg transition-all active:scale-95 group">
                      <div className="p-3 rounded-2xl bg-gold-50 text-gold-600 group-hover:bg-gold-500 group-hover:text-white transition-colors">
                        <action.icon className="w-5 h-5" />
                      </div>
                      <span className="text-[9px] uppercase tracking-[0.2em] font-bold">{action.label}</span>
                   </button>
                 ))}
              </div>
           </div>
        </div>
      </main>
    </div>
  );
}
