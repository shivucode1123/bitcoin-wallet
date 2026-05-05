import React from 'react';
import { motion } from 'framer-motion';
import { FcGoogle } from 'react-icons/fc';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
// A component that fetches a real screenshot of a live website and auto-scrolls it!
// No fake mouse, no fake colors - 100% real websites.
const ScrollingWebsite = ({ url, delay, isAesthetic }) => {
  // Using thum.io for real websites, or direct URL for aesthetic photos/videos
  const screenshotUrl = isAesthetic ? url : `https://image.thum.io/get/width/600/crop/1200/${url}`;
  return (
    <div className="w-full h-full bg-white relative flex flex-col pointer-events-none overflow-hidden">
       {/* Mac-style Browser Top Bar */}
       <div className="absolute top-0 left-0 w-full h-4 bg-white/90 backdrop-blur-md border-b border-neutral-200 flex items-center px-1.5 gap-1 z-20 shrink-0">
          <div className="w-1.5 h-1.5 rounded-full bg-red-400"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-yellow-400"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-green-400"></div>
       </div>
       
       {/* The Real Website Image Auto-Scrolling */}
       <motion.div 
         animate={{ y: ["0%", "-50%", "0%"] }} 
         transition={{ duration: 15, repeat: Infinity, delay: delay, ease: "linear" }}
         className="w-full relative mt-4" // mt-4 pushes it below the absolute browser header
       >
         <img 
           src={screenshotUrl} 
           alt={`Live preview of ${url}`}
           className="w-full h-auto object-cover"
         />
       </motion.div>
    </div>
  );
};
const RemixPage = () => {
  // 8 REAL websites (popular SaaS and Dev tools)
  const websites = [
    { url: "https://framer.com", delay: 0 },
    { url: "https://linear.app", delay: 2 },
    { url: "https://vercel.com", delay: 4 },
    { url: "https://stripe.com", delay: 1 },
    { url: "https://supabase.com", delay: 3 },
    { url: "https://tailwindui.com", delay: 5 },
    { url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800", isAesthetic: true, delay: 1.5 },
    { url: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800", isAesthetic: true, delay: 3.5 },
  ];
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen w-full bg-[#fcfbf9] flex flex-col md:flex-row overflow-hidden font-sans"
    >
      {/* LEFT SIDE - AUTHENTICATION */}
      <div className="w-full md:w-[60%] lg:w-[60%] h-screen overflow-y-auto flex flex-col justify-center items-center px-8 bg-white border-r border-neutral-200 relative z-20">
        
        {/* Back button */}
        <Link to="/" className="absolute top-8 left-8 md:left-12 flex items-center gap-2 text-neutral-500 hover:text-neutral-900 transition-colors group">
          <div className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center group-hover:bg-neutral-200 transition-colors border border-neutral-200">
            <ArrowLeft className="w-4 h-4" />
          </div>
          <span className="text-sm font-medium">Back to Home</span>
        </Link>
        {/* Content Container */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-[320px] mx-auto flex flex-col"
        >
          {/* Logo / Icon */}
          <div className="w-10 h-10 rounded-xl bg-white border border-neutral-200 flex items-center justify-center mb-6 shadow-sm">
            <svg viewBox="0 0 14 21" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-neutral-900" fill="currentColor">
              <path d="M0 0h14v7H7zm0 7h7l7 7H0zm7 7h7v7l-7-7z" />
            </svg>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-neutral-900 tracking-tight mb-2">
            Welcome to Framer
          </h1>
          <p className="text-neutral-500 text-[14px] mb-8 leading-relaxed">
            Start publishing now. Join thousands of designers and developers building the future of the web.
          </p>
          {/* Google Button */}
          <button className="w-full flex items-center justify-center gap-3 bg-white border border-neutral-200 text-neutral-700 py-3 rounded-xl font-medium text-sm transition-all hover:bg-neutral-50 shadow-sm hover:shadow active:scale-[0.98]">
            <FcGoogle className="w-4 h-4" />
            Continue with Google
          </button>
          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="h-[1px] flex-1 bg-neutral-200" />
            <span className="text-neutral-400 text-xs font-medium uppercase tracking-wider">or</span>
            <div className="h-[1px] flex-1 bg-neutral-200" />
          </div>
          {/* Email Form */}
          <form className="flex flex-col gap-4">
            <div className="space-y-1.5">
              <label className="text-[13px] font-medium text-neutral-700">Email Address</label>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all"
              />
            </div>
            <button 
              type="button" 
              className="w-full bg-neutral-900 text-white py-3 rounded-xl font-bold text-sm mt-1 hover:bg-neutral-800 transition-colors shadow-md active:scale-[0.98]"
            >
               Continue
            </button>
          </form>
        </motion.div>
      </div>
      {/* RIGHT SIDE - REAL LIVE WEBSITE SCREENSHOTS */}
      <div className="hidden md:flex flex-1 md:w-[40%] lg:w-[40%] h-screen relative bg-neutral-50 overflow-hidden items-center justify-center p-6 border-l border-neutral-200">
        
        {/* Soft ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] h-[100%] bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.05),transparent_70%)] pointer-events-none blur-3xl" />
        
        {/* Animated Grid Container - 2 columns */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full h-full max-w-lg mx-auto grid grid-cols-2 gap-3 content-center relative z-10"
        >
          {websites.map((site, index) => (
            <motion.div
              key={index}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.05 }}
              whileHover={{ scale: 1.02, zIndex: 30 }}
              className="relative w-full aspect-[4/3] rounded-lg overflow-hidden bg-white border border-neutral-200/80 shadow-sm group cursor-pointer"
            >
              {/* Renders the REAL scrolling website */}
              <ScrollingWebsite url={site.url} delay={site.delay} isAesthetic={site.isAesthetic} />
              
              {/* Subtle hover overlay */}
              <div className="absolute inset-0 bg-neutral-900/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};
export default RemixPage;
