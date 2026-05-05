import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

export const articlesData = [
  {
    id: 1,
    date: 'Apr 8, 2022',
    title: 'Getting Started with Bitcoin Wallets',
    desc: 'Bitcoin wallets are the gateway to the Bitcoin network, allowing you to store, send, and receive your digital assets.',
    image: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&q=80&w=1000',
    imageBg: 'bg-[#E0F7FA]',
    slug: 'getting-started-with-bitcoin-wallets',
    author: {
      name: 'Arthur Moore',
      role: 'Blockchain Lead',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100'
    }
  },
  {
    id: 2,
    date: 'May 12, 2022',
    title: 'What Are Ordinals and Why Are They Important?',
    desc: 'Ordinals are a new way to inscribe data directly onto the Bitcoin blockchain, opening up a world of possibilities for NFTs and more.',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=1000',
    imageBg: 'bg-[#FFF9C4]',
    slug: 'what-are-ordinals',
    author: {
      name: 'Sarah Chen',
      role: 'Protocol Engineer',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100'
    }
  },
  {
    id: 3,
    date: 'Jun 01, 2022',
    title: 'How to Secure Your Crypto Assets',
    desc: 'When it comes to cryptocurrency, security is paramount. Unlike traditional banking, managing your crypto security is entirely your responsibility.',
    image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=1000',
    imageBg: 'bg-[#E3F2FD]',
    slug: 'how-to-secure-your-crypto-assets',
    author: {
      name: 'James Wilson',
      role: 'Security Expert',
      avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100'
    }
  },
  {
    id: 4,
    date: 'Jul 15, 2022',
    title: 'What Is Bitcoin Layer 2 and How Does It Work?',
    desc: 'The Bitcoin network is powerful, but it has its limitations, such as higher fees during peak times. Layer 2 solutions aim to solve these issues.',
    image: 'https://images.unsplash.com/photo-1640340434855-6084b1f4901c?auto=format&fit=crop&q=80&w=1000',
    imageBg: 'bg-[#F3E5F5]',
    slug: 'what-is-bitcoin-layer-2',
    author: {
      name: 'Elena Rodriguez',
      role: 'Product Manager',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100'
    }
  },
  {
    id: 5,
    date: 'Aug 20, 2022',
    title: 'A Beginner\'s Guide to Bitcoin Mining',
    desc: 'Bitcoin mining is the backbone of the Bitcoin network, ensuring transactions are validated and new coins are created.',
    image: 'https://images.unsplash.com/photo-1516245834210-c4c142787335?auto=format&fit=crop&q=80&w=1000',
    imageBg: 'bg-[#F1F8E9]',
    slug: 'a-beginners-guide-to-bitcoin-mining',
    author: {
      name: 'David Park',
      role: 'Infrastructure Architect',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100'
    }
  },
  {
    id: 6,
    date: 'Sep 05, 2022',
    title: 'The Future of Bitcoin Self-Custody',
    desc: 'Take full control of your wealth. Discover why self-custody is the ultimate expression of financial sovereignty in the digital age.',
    image: 'https://images.unsplash.com/photo-1512733596533-7b00ccf8ebaf?auto=format&fit=crop&q=80&w=1000',
    imageBg: 'bg-[#FFEBEE]',
    slug: 'the-future-of-bitcoin-self-custody',
    author: {
      name: 'Michael Stern',
      role: 'Crypto Philosopher',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100'
    }
  }
];

const Guides = () => {
  return (
    <>
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="pt-40 pb-32 bg-[#F8F9FA] min-h-screen relative overflow-hidden"
      >
        <div className="absolute inset-0 z-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto mb-20">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-4 py-1 rounded-full bg-neutral-200 text-neutral-600 text-xs font-bold uppercase tracking-widest mb-6"
            >
              Articles
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-7xl font-bold text-[#1A1A1A] mb-8 tracking-tighter leading-[1]"
            >
              Your Ultimate Guide to <br /> Exploring the Bitcoin <br /> Ecosystem and Beyond
            </motion.h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {articlesData.map((article, i) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#FFFFFF] rounded-[3rem] overflow-hidden border border-neutral-100 shadow-sm hover:shadow-xl transition-all duration-500 group flex flex-col"
              >
                <Link to={`/guides/${article.slug}`} className="flex flex-col h-full">
                  <div className="aspect-[16/10] relative overflow-hidden">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500" />
                  </div>
                  
                  <div className="p-8 md:p-12 flex flex-col flex-1">
                    <span className="text-neutral-400 text-sm font-medium mb-4">{article.date}</span>
                    <h3 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-6 tracking-tight leading-tight group-hover:text-brand-orange transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-neutral-500 mb-10 leading-relaxed text-lg font-medium">
                      {article.desc}
                    </p>
                    <div className="mt-auto flex items-center gap-2 text-brand-orange font-bold text-lg group-hover:gap-3 transition-all">
                      Read more <ArrowRight size={22} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.main>
      <Footer />
    </>
  );
};

export default Guides;
