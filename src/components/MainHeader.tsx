"use client";
import React from "react";
import { Search, Phone, ShoppingCart, MessageSquare, ChevronDown } from "lucide-react";

export default function MainHeader() {
  return (
    <div className="bg-[#0c1511] border-b border-white/5 py-6">
      <div className="max-w-[1240px] mx-auto px-6 flex justify-between items-center gap-12">
        {/* Logo - Refined Branding */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 bg-white/5 rounded-full border border-white/20 flex items-center justify-center rotate-3 group-hover:rotate-0 transition-all shadow-xl shadow-black/20">
             <span className="text-xl font-bold text-white tracking-tighter">DT</span>
          </div>
          <div className="flex flex-col">
            <h1 className="text-white text-2xl font-black uppercase leading-none tracking-widest italic group-hover:text-primary transition-colors">
              DUO TECH
            </h1>
            <p className="text-white/30 text-[9px] font-bold uppercase tracking-[0.4em] mt-0.5">
              Strategic AI Solutions
            </p>
          </div>
        </div>

        {/* Brand Menu - From Screenshot */}
        <div className="hidden lg:flex items-center gap-10 text-white/60 text-sm font-bold tracking-tight">
           <a href="#" className="hover:text-white transition-colors flex items-center gap-1">Shop <ChevronDown size={14}/></a>
           <a href="#" className="hover:text-white transition-colors">Science</a>
           <a href="#" className="hover:text-white transition-colors">Brand</a>
           <a href="#" className="hover:text-white transition-colors">About Us</a>
        </div>

        {/* Global Hub - Elevated Search */}
        <div className="hidden lg:flex flex-1 max-w-[300px] relative items-center group">
          <input 
            type="text" 
            placeholder="Search solutions..." 
            className="w-full bg-white/5 border border-white/10 focus:border-white/40 px-6 py-2.5 rounded-full outline-none text-sm text-white transition-all font-medium placeholder:text-white/20"
          />
          <div className="absolute right-4 text-white/20">
             <Search size={16} />
          </div>
        </div>

        {/* Action Hub - Professional Contact */}
        <div className="flex items-center gap-8">
           <div className="text-white/60 text-sm font-bold hover:text-white cursor-pointer transition-all">Account</div>
           <div className="text-white/60 text-sm font-bold hover:text-white cursor-pointer transition-all">Waitlist</div>
           <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-white hover:text-white transition-all cursor-pointer relative group">
              <ShoppingCart size={20} />
              <div className="absolute -top-1 -right-1 bg-white text-black text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">0</div>
           </div>
        </div>
      </div>
    </div>
  );
}
