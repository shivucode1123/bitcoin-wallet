import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Ecosystem from '../components/Ecosystem';
import SecuritySection from '../components/SecuritySection';
import WalletShowcase from '../components/WalletShowcase';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <Features />
      <Ecosystem />
      <SecuritySection />
      <WalletShowcase />
      <Footer />
    </motion.main>
  );
};

export default Home;