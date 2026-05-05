import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Fingerprint, Activity, LineChart, Lock } from 'lucide-react';
const FeaturesGrid = () => {
  return (
    <section className="relative py-32 bg-[#Fdfcfaf0] dark:bg-neutral-950 overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[2.8rem] md:text-[4.5rem] font-bold text-neutral-950 dark:text-white tracking-tighter leading-[0.9] mb-6"
          >
            Everything you need <br />
            <span className="text-neutral-400 dark:text-neutral-500">nothing you don't.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-neutral-500 dark:text-neutral-400 font-medium"
          >
            Designed to bring simplicity to Bitcoin without compromising on security or advanced features.
          </motion.p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          
          {/* Main Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="md:col-span-2 md:row-span-2 rounded-[40px] bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-white/5 p-12 flex flex-col justify-between group overflow-hidden relative"
          >
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-orange-500/5 to-transparent pointer-events-none" />
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-orange-500/10 flex items-center justify-center mb-8 group-hover:rotate-12 transition-transform duration-500">
                <Shield className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-4xl font-bold text-neutral-900 dark:text-white mb-6 tracking-tight leading-tight">
                Secure your Bitcoin with <br /> hardware-grade protection.
              </h3>
              <p className="text-neutral-500 dark:text-neutral-400 text-lg max-w-md leading-relaxed">
                Your private keys never leave your device. We use the Secure Enclave to keep your assets safe from any external threats.
              </p>
            </div>
            <div className="relative z-10 flex gap-4 mt-8">
              <div className="px-6 py-3 rounded-full bg-neutral-100 dark:bg-white/5 text-neutral-900 dark:text-white font-bold text-sm">Biometric Lock</div>
              <div className="px-6 py-3 rounded-full bg-neutral-100 dark:bg-white/5 text-neutral-900 dark:text-white font-bold text-sm">2FA Enabled</div>
            </div>
          </motion.div>
          {/* Side Card 1 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-[40px] bg-orange-500 p-10 flex flex-col justify-between group shadow-2xl shadow-orange-500/20"
          >
            <Zap className="w-12 h-12 text-white group-hover:scale-110 transition-transform" />
            <div>
              <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">Lightning Fast Transactions</h3>
              <p className="text-white/80 font-medium">Send and receive BTC instantly with near-zero fees using the Lightning Network.</p>
            </div>
          </motion.div>
          {/* Side Card 2 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="rounded-[40px] bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-white/5 p-10 flex flex-col justify-between group"
          >
            <div className="w-12 h-12 rounded-xl bg-neutral-100 dark:bg-white/5 flex items-center justify-center group-hover:rotate-12 transition-transform">
              <LineChart className="w-6 h-6 text-neutral-900 dark:text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4 tracking-tight">Real-time Analytics</h3>
              <p className="text-neutral-500 dark:text-neutral-400 font-medium">Track your portfolio value and history with beautiful, interactive charts.</p>
            </div>
          </motion.div>
          {/* Bottom Cards */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="rounded-[40px] bg-neutral-900 p-8 flex items-center gap-6 group hover:bg-neutral-800 transition-colors"
          >
            <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center shrink-0">
              <Fingerprint className="w-7 h-7 text-white" />
            </div>
            <div>
              <h4 className="text-white font-bold text-lg mb-1 tracking-tight">Biometric Auth</h4>
              <p className="text-neutral-500 text-sm font-medium">Secure FaceID access</p>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="rounded-[40px] bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-white/5 p-8 flex items-center gap-6 group"
          >
            <div className="w-14 h-14 rounded-2xl bg-neutral-100 dark:bg-white/5 flex items-center justify-center shrink-0">
              <Activity className="w-7 h-7 text-neutral-900 dark:text-white" />
            </div>
            <div>
              <h4 className="text-neutral-900 dark:text-white font-bold text-lg mb-1 tracking-tight">Live Activity</h4>
              <p className="text-neutral-500 text-sm font-medium">Instant txn alerts</p>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="rounded-[40px] bg-white dark:bg-neutral-900 border border-neutral-200/50 dark:border-white/5 p-8 flex items-center gap-6 group"
          >
            <div className="w-14 h-14 rounded-2xl bg-neutral-100 dark:bg-white/5 flex items-center justify-center shrink-0">
              <Lock className="w-7 h-7 text-neutral-900 dark:text-white" />
            </div>
            <div>
              <h4 className="text-neutral-900 dark:text-white font-bold text-lg mb-1 tracking-tight">Private Keys</h4>
              <p className="text-neutral-500 text-sm font-medium">Your keys, your BTC</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
export default FeaturesGrid;
