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
import { FaApple, FaChrome, FaFirefox } from 'react-icons/fa';

const CTASection = () => {
  return (
    <section id="download" className="relative py-40 bg-[#0B0B0F] overflow-hidden flex flex-col items-center justify-center">
      <Particles />
      
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[1200px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.1),transparent_70%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold text-white mb-12 tracking-tight leading-[1.1]"
        >
          Experience Bitcoin <br /> like never before <br /> with Wallet
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col items-center gap-10"
        >
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-10 py-5 rounded-3xl bg-[#FF4500] text-white font-bold text-xl shadow-[0_20px_50px_rgba(255,69,0,0.3)] transition-all flex items-center gap-4 group"
          >
            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
               <Download size={14} className="text-white" />
            </div>
            Get Wallet for free
          </motion.button>

          <div className="flex flex-col items-center gap-6">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-colors cursor-pointer">
                   <FaApple size={24} />
                </div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-colors cursor-pointer">
                   <FaChrome size={24} />
                </div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-colors cursor-pointer">
                   <FaFirefox size={24} />
                </div>
             </div>
             <p className="text-neutral-500 text-sm font-medium">Also available in browsers</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
export default CTASection;
