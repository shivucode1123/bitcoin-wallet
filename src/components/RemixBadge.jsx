import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
const MotionLink = motion(Link);
// Custom Framer SVG Icon
const FramerIcon = ({ className }) => (
  <svg viewBox="0 0 14 21" xmlns="http://www.w3.org/2000/svg" className={className} fill="currentColor">
    <path d="M0 0h14v7H7zm0 7h7l7 7H0zm7 7h7v7l-7-7z" />
  </svg>
);
const RemixBadge = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 1 }}
      className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-[100]"
    >
      <MotionLink
        to="/remix"
        // Continuous subtle floating animation
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="group relative flex items-center gap-3 bg-neutral-900/80 backdrop-blur-xl border border-white/10 px-5 py-3 rounded-full shadow-[0_20px_40px_rgba(0,0,0,0.4)] hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] transition-shadow overflow-hidden cursor-pointer"
      >
        {/* Subtle inner gradient glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        
        {/* Icon container */}
        <div className="w-6 h-6 rounded-full bg-white text-black flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(255,255,255,0.3)]">
          <FramerIcon className="w-3.5 h-3.5" />
        </div>
        
        {/* Text */}
        <span className="text-white font-medium text-[13px] tracking-wide pr-1">
          Remix for Free
        </span>
      </MotionLink>
    </motion.div>
  );
};
export default RemixBadge;