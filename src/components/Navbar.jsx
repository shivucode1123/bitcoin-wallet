import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Guides', href: '/guides' },
    { name: 'Support', href: '/support' },
  ];

  return (
    <div className="fixed top-8 left-0 right-0 z-[100] flex justify-center items-center px-6 pointer-events-none">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="pointer-events-auto"
      >
        <div 
          className={`
            relative flex items-center gap-10
            px-7 py-2.5
            bg-[#121212]
            rounded-full shadow-2xl
            transition-all duration-500
            ${isScrolled ? 'shadow-red-500/10' : ''}
          `}
        >
          {/* Brand Logo - Red Background (Matching user's style) */}
          <Link to="/" className="flex items-center justify-center bg-[#E94E4E] w-5 h-5 rounded-md shadow-lg shadow-red-500/30 hover:scale-110 transition-transform active:scale-95">
             <span className="text-[10px] font-bold text-white">₿</span>
          </Link>

          {/* Links */}
          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-[13px] font-bold text-gray-300 hover:text-white transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Remix CTA */}
          <a
            href="https://framer.com/login/?origin=framer-web&redirect=https%3A%2F%2Fframer.com%2Fprojects%2Fnew%3Fduplicate%3DnasE63fRTzwlXz8HQOQr%26via%3Dakims15&via=akims15"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] font-bold text-white hover:opacity-80 transition-opacity"
          >
            Remix for free
          </a>
        </div>
      </motion.nav>
    </div>
  );
};

export default Navbar;
