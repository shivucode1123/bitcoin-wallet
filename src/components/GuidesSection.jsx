import React from 'react';
import { motion } from 'framer-motion';
import { Download, Globe, Apple, Play } from 'lucide-react';
const Particles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full opacity-20"
          initial={{
            x: Math.random() * 1200,
            y: Math.random() * 800,
            scale: Math.random() * 0.5 + 0.5,
          }}
          animate={{
            y: [null, -100],
            opacity: [0.2, 0.8, 0],
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};
const CTASection = () => {
  return (
    <section className="relative py-40 bg-[#0a0a0a] overflow-hidden flex flex-col items-center justify-center">
      <Particles />
      <div className="absolute bottom-[-20%] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-orange-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-bold text-white mb-12 tracking-tight leading-[1.1]"
        >
          Experience Bitcoin <br /> like never before <br /> with Wallet.
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col items-center gap-12"
        >
          <button className="px-10 py-5 rounded-full bg-orange-500 text-white font-bold text-xl hover:bg-orange-600 transition-all shadow-[0_0_40px_rgba(249,115,22,0.2)] hover:shadow-[0_0_60px_rgba(249,115,22,0.4)] flex items-center gap-4 group">
            <Download className="w-6 h-6 group-hover:translate-y-1 transition-transform" />
            Download for free
          </button>
          <div className="flex flex-wrap justify-center gap-8 items-center">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                <Apple className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-bold text-sm tracking-tight">App Store</span>
            </div>
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                <Play className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-bold text-sm tracking-tight">Google Play</span>
            </div>
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-bold text-sm tracking-tight">Browser</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
export default CTASection;
