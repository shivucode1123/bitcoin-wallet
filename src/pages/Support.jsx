import React from 'react';
import { motion } from 'framer-motion';
import { FaTwitter, FaDiscord } from 'react-icons/fa';
import Footer from '../components/Footer';

const Support = () => {
  return (
    <>
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="pt-40 bg-[#0B0B0F] min-h-screen relative overflow-hidden font-sans"
      >
        {/* GLOBAL BACKGROUND EFFECTS */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          {/* Top Center Mixed Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[700px] bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.15)_0%,rgba(139,92,246,0.15)_50%,transparent_70%)] blur-[100px] opacity-60" />
          
          {/* Dotted Grid Pattern - More visible behind community section */}
          <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 0.5px, transparent 0.5px)', backgroundSize: '40px 40px' }} />
          
          {/* Star-like particles */}
          <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-white rounded-full opacity-20 blur-[1px]" />
          <div className="absolute top-1/2 right-1/3 w-0.5 h-0.5 bg-white rounded-full opacity-30" />
          <div className="absolute bottom-1/3 left-1/2 w-1 h-1 bg-white rounded-full opacity-10 blur-[1.5px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center">
          
          {/* SECTION 1: HEADER TEXT */}
          <div className="flex flex-col items-center text-center mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="px-3 py-1 rounded-full bg-[#1A1A1A] border border-white/5 text-neutral-400 text-[10px] font-bold uppercase tracking-wider mb-6"
            >
              Get help
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold text-white tracking-tighter leading-[1.05] max-w-2xl"
            >
              Get support or <br /> Share Your Feedback
            </motion.h1>
          </div>

          {/* SECTION 2: FORM CARD */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="w-full max-w-[600px] p-10 rounded-[32px] bg-[#111111]/80 border border-white/[0.05] shadow-2xl backdrop-blur-xl mb-32"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-neutral-500 font-bold text-xs ml-1">Name</label>
                  <input 
                    type="text" 
                    placeholder="Akim"
                    className="w-full bg-[#1A1A1A] border border-transparent rounded-xl px-5 py-3.5 text-white placeholder:text-neutral-700 focus:outline-none focus:border-white/10 transition-all font-medium text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-neutral-500 font-bold text-xs ml-1">Email</label>
                  <input 
                    type="email" 
                    placeholder="Perminov"
                    className="w-full bg-[#1A1A1A] border border-transparent rounded-xl px-5 py-3.5 text-white placeholder:text-neutral-700 focus:outline-none focus:border-white/10 transition-all font-medium text-sm"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-neutral-500 font-bold text-xs ml-1">Describe your use case</label>
                <textarea 
                  rows={4}
                  placeholder="Use case"
                  className="w-full bg-[#1A1A1A] border border-transparent rounded-xl px-5 py-3.5 text-white placeholder:text-neutral-700 focus:outline-none focus:border-white/10 transition-all font-medium text-sm resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.01, brightness: 1.1 }}
                whileTap={{ scale: 0.99 }}
                className="w-full bg-[#EEEEEE] text-black font-black py-4 rounded-xl text-base hover:bg-white transition-all mt-2"
              >
                Submit
              </motion.button>
            </form>
          </motion.div>

          {/* Community Section */}
          <div className="relative flex flex-col items-center text-center pb-40 w-full">
            {/* Section-specific Spotlight Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none z-0" />

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-white mb-16 tracking-tight relative z-10"
            >
              Join the community
            </motion.h2>

            <div className="flex flex-col md:flex-row justify-center gap-8 w-full max-w-3xl relative z-10">
              {[
                {
                  icon: <FaTwitter size={36} />,
                  name: 'Twitter',
                  desc: 'Join us on Twitter'
                },
                {
                  icon: <FaDiscord size={36} />,
                  name: 'Discord',
                  desc: 'Join us on Discord'
                }
              ].map((card, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  whileHover={{ 
                    scale: 1.02, 
                    borderColor: 'rgba(255,255,255,0.1)',
                    backgroundColor: 'rgba(22, 22, 22, 0.9)'
                  }}
                  className="flex-1 min-w-[300px] p-12 rounded-[40px] bg-[#111111]/90 border border-white/[0.04] backdrop-blur-xl flex flex-col items-center group cursor-pointer transition-all duration-500 shadow-2xl"
                >
                  <div className="text-white mb-8 group-hover:scale-110 transition-transform duration-500">
                    {card.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-1">{card.name}</h3>
                  <p className="text-neutral-500 text-sm font-medium">{card.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </motion.main>
      <Footer />
    </>
  );
};

export default Support;
