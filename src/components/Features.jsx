import React from 'react';
import { motion } from 'framer-motion';
import { Download, Bell, Zap, Quote } from 'lucide-react';

const springUp = {
  initial: { opacity: 0, y: 60, scale: 0.95 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, margin: "-100px" },
  transition: { type: "spring", stiffness: 80, damping: 20, mass: 1 }
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  },
  viewport: { once: true, margin: "-100px" }
};

const Features = () => {
  return (
    <section className="bg-[#F5F3EF] relative z-30 -mt-20">
      <motion.div 
        initial={{ y: 150 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ type: "spring", stiffness: 45, damping: 20, mass: 1 }}
        className="bg-[#0B0B0F] mx-2 md:mx-4 lg:mx-5 rounded-t-[2.5rem] md:rounded-t-[3.5rem] pt-24 pb-12 px-6 shadow-[0_-20px_60px_rgba(0,0,0,0.08)] overflow-hidden border-t border-l border-r border-white/[0.04]"
      >
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          className="max-w-7xl mx-auto"
        >
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <motion.h2 
            variants={springUp}
            className="text-4xl md:text-6xl font-bold text-white max-w-2xl leading-[1.1] tracking-tight"
          >
            Your ultimate Bitcoin wallet, packed with features to simplify your crypto journey
          </motion.h2>
          
          <motion.div 
            variants={springUp}
            className="flex flex-col items-start md:items-end gap-6 max-w-sm text-left md:text-right"
          >
            <p className="text-neutral-500 font-medium leading-relaxed">
              From advanced tools to seamless navigation, we've designed everything to elevate your Bitcoin experience.
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-[#1A1A1A] text-white rounded-full flex items-center gap-2 border border-white/5 font-bold text-sm hover:bg-[#222] transition-all"
            >
              <Download size={16} />
              Download now
            </motion.button>
          </motion.div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5 max-w-6xl mx-auto">
          
          {/* Card 1: Push Notifications */}
          <motion.div 
            variants={springUp}
            whileHover={{ scale: 1.01 }}
            className="h-[460px] rounded-[32px] bg-[#111111] border border-white/5 relative overflow-hidden group transition-all"
          >
            {/* Phone Visual from top */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[240px] h-[300px] mt-[-20px] transition-transform duration-500 group-hover:translate-y-2">
               <div className="relative w-full h-full bg-gradient-to-b from-[#A0D2EB] to-[#E5EAFC] rounded-[40px] border-[10px] border-[#18181B] shadow-2xl overflow-hidden">
                 {/* Decorative orange 3D object in bg */}
                 <div className="absolute -top-10 -left-10 w-40 h-60 bg-gradient-to-br from-[#FF8C42] to-[#FF3C38] rotate-12 blur-[2px]" />
                 
                 {/* Notch */}
                 <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#18181B] rounded-b-xl z-20" />
                 
                 {/* Notifications */}
                 <div className="absolute top-14 inset-x-3 space-y-2">
                   <div className="bg-white/60 backdrop-blur-md p-2.5 rounded-[16px] shadow-sm flex items-center gap-2.5 border border-white/40">
                     <div className="w-7 h-7 bg-orange-500 rounded-lg flex items-center justify-center shadow-md">
                       <span className="text-white text-[10px] font-bold">₿</span>
                     </div>
                     <div className="flex-1">
                       <div className="text-[11px] font-bold text-gray-900 leading-tight">You received 0.02 BTC ✨</div>
                       <div className="text-[9px] text-gray-600 font-medium">Tap to view this transaction</div>
                     </div>
                   </div>

                   <div className="bg-white/60 backdrop-blur-md p-2.5 rounded-[16px] shadow-sm flex items-center gap-2.5 border border-white/40">
                     <div className="w-7 h-7 bg-blue-500 rounded-lg flex items-center justify-center shadow-md">
                       <span className="text-white text-[12px] font-bold">⇌</span>
                     </div>
                     <div className="flex-1">
                       <div className="text-[11px] font-bold text-gray-900 leading-tight">Swap completed</div>
                       <div className="text-[9px] text-gray-600 font-medium">View details</div>
                     </div>
                   </div>
                 </div>

                 {/* Bottom Lock Screen Icons */}
                 <div className="absolute bottom-4 left-4 w-7 h-7 rounded-full bg-black/20 flex items-center justify-center">
                    <div className="w-3 h-3 border border-white/80 rounded-sm" />
                 </div>
                 <div className="absolute bottom-4 right-4 w-7 h-7 rounded-full bg-black/20 flex items-center justify-center">
                    <div className="w-3 h-3 bg-white/80 rounded-full" />
                 </div>
                 {/* Home Indicator */}
                 <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-20 h-1 bg-black/30 rounded-full" />
               </div>
            </div>

            {/* Text Area */}
            <div className="absolute bottom-8 left-8 right-8">
               <Bell className="w-5 h-5 text-white mb-4" />
               <h3 className="text-white text-xl font-bold tracking-tight mb-2">Push Notifications</h3>
               <p className="text-[#A1A1AA] text-sm font-medium leading-relaxed max-w-[280px]">
                 Stay on top of your activity with instant alerts for all transactions.
               </p>
            </div>
          </motion.div>

          {/* Card 2: Effortless Transactions */}
          <motion.div 
            variants={springUp}
            whileHover={{ scale: 1.01 }}
            className="h-[460px] rounded-[32px] bg-[#111111] border border-white/5 relative overflow-hidden group transition-all"
          >
             {/* Visual Area */}
             <div className="absolute top-0 left-0 w-full h-[300px] flex items-center justify-center">
               {/* Huge Background Glow */}
               <div className="absolute inset-0 bg-[#F5A623] opacity-20 blur-[100px] group-hover:opacity-30 transition-opacity duration-500" />
               
               {/* 3D Coin */}
               <motion.div 
                 animate={{ rotateY: [0, 360] }}
                 transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                 className="relative w-36 h-36 bg-gradient-to-br from-[#F39C12] to-[#E67E22] rounded-full flex items-center justify-center shadow-2xl border-[12px] border-[#F5CBA7]/90 transform-style-3d group-hover:scale-105 transition-transform"
               >
                 <div className="absolute inset-0 rounded-full border-[2px] border-[#F39C12]/50" />
                 <span className="text-white text-7xl font-bold drop-shadow-md">₿</span>
               </motion.div>
             </div>

             {/* Text Area */}
             <div className="absolute bottom-8 left-8 right-8">
               <Zap className="w-5 h-5 text-white mb-4" />
               <h3 className="text-white text-xl font-bold tracking-tight mb-2">Effortless Transactions</h3>
               <p className="text-[#A1A1AA] text-sm font-medium leading-relaxed max-w-[280px]">
                 Send and receive Bitcoin instantly with a user-friendly interface.
               </p>
             </div>
          </motion.div>

          {/* Card 3: Astronaut Quote */}
          <motion.div 
            variants={springUp}
            whileHover={{ scale: 1.01 }}
            className="h-[460px] rounded-[32px] bg-[#111111] border border-white/5 relative overflow-hidden group transition-all"
          >
             {/* Full Background Image */}
             <div className="absolute inset-0 z-0">
                <img 
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" 
                  alt="Astronaut" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                />
                {/* Dark Gradient Overlay for Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
             </div>

             {/* Text Area */}
             <div className="absolute bottom-8 left-8 right-8 z-10">
               <h3 className="text-white text-xl font-bold tracking-tight mb-3 leading-[1.3] max-w-[320px]">
                 "I've been working on a new electronic cash system that's fully peer-to-peer, with no trusted third party."
               </h3>
               <p className="text-[#A1A1AA] text-sm font-medium">
                 — Satoshi Nakamoto
               </p>
             </div>
          </motion.div>

          {/* Card 4: Portfolio Insights */}
          <motion.div 
            variants={springUp}
            whileHover={{ scale: 1.01 }}
            className="h-[460px] rounded-[32px] bg-[#111111] border border-white/5 relative overflow-hidden group transition-all perspective-1000"
          >
             {/* Visual Area */}
             <div className="absolute top-0 left-0 w-full h-[300px] flex items-center justify-center">
               {/* Background Glow */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-32 bg-white/20 blur-[80px] group-hover:bg-white/30 transition-colors duration-500" />
               
               {/* Tilted Glass Chart Card */}
               <motion.div 
                 className="relative w-[300px] h-[200px] bg-[#EAEAEA] rounded-2xl p-5 shadow-2xl border border-white/50"
                 style={{ transform: "rotateX(15deg) rotateY(-15deg) rotateZ(5deg)" }}
                 whileHover={{ transform: "rotateX(5deg) rotateY(-5deg) rotateZ(0deg) scale(1.05)" }}
                 transition={{ type: "spring", stiffness: 100, damping: 20 }}
               >
                 <div className="text-gray-900 font-bold text-lg mb-4">Portfolio</div>
                 {/* Mock Chart Lines */}
                 <div className="absolute top-12 bottom-4 left-4 right-4 flex items-end">
                    <svg viewBox="0 0 100 50" className="w-full h-full preserve-3d" style={{ overflow: 'visible' }}>
                      <path d="M0,40 L10,35 L20,45 L30,20 L40,30 L50,10 L60,25 L70,5 L80,15 L90,0 L100,20" fill="none" stroke="#FF6B00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M0,40 L10,35 L20,45 L30,20 L40,30 L50,10 L60,25 L70,5 L80,15 L90,0 L100,20 L100,50 L0,50 Z" fill="url(#orange-gradient)" opacity="0.3" />
                      <defs>
                        <linearGradient id="orange-gradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#FF6B00" />
                          <stop offset="100%" stopColor="#FF6B00" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                    </svg>
                 </div>
                 {/* Floating Price Pill */}
                 <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-md text-white text-[10px] font-bold py-1 px-3 rounded-full border border-white/10 shadow-lg">
                    $2,548
                 </div>
               </motion.div>
             </div>

             {/* Text Area */}
             <div className="absolute bottom-8 left-8 right-8">
               <div className="w-5 h-5 border-[2px] border-white rounded-full border-t-transparent border-r-transparent rotate-45 mb-4" />
               <h3 className="text-white text-xl font-bold tracking-tight mb-2">Real-Time Portfolio Insights</h3>
               <p className="text-[#A1A1AA] text-sm font-medium leading-relaxed max-w-[280px]">
                 Track your Bitcoin balance and transaction history with live updates.
               </p>
             </div>
          </motion.div>
          
        </div>
      </motion.div>
      </motion.div>
    </section>
  );
};

export default Features;
