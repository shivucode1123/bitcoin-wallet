import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { FaTwitter, FaLinkedin, FaFacebook } from 'react-icons/fa';
import { articlesData } from './Guides';
import Footer from '../components/Footer';

const ArticleDetail = () => {
  const { slug } = useParams();
  const article = articlesData.find(a => a.slug === slug);

  if (!article) return <div className="pt-40 text-center text-neutral-900">Article not found</div>;

  return (
    <>
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="pt-32 pb-32 bg-[#F8F9FA] min-h-screen relative"
      >
        {/* Subtle Grid Background */}
        <div className="absolute inset-0 z-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        <div className="max-w-5xl mx-auto px-6 relative z-10">
          
          {/* Top Left Back Button */}
          <div className="absolute left-6 top-0 hidden lg:block">
             <Link 
              to="/guides" 
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-white border border-neutral-100 rounded-full text-neutral-500 hover:text-brand-orange shadow-sm hover:shadow-md transition-all font-bold group"
            >
              <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> All articles
            </Link>
          </div>

          <div className="flex flex-col items-center text-center mb-20">
             {/* Author Info */}
             <motion.div 
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               className="flex items-center gap-3 mb-10"
             >
                <img 
                  src={article.author.avatar} 
                  alt={article.author.name}
                  className="w-12 h-12 rounded-xl object-cover border-2 border-white shadow-sm"
                />
                <div className="text-left">
                   <div className="text-[#1A1A1A] font-bold text-sm leading-none mb-1">{article.author.name}</div>
                   <div className="text-neutral-500 text-xs font-medium">{article.author.role}</div>
                </div>
             </motion.div>

             {/* Title */}
             <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-8xl font-bold text-[#1A1A1A] mb-10 tracking-tighter leading-[0.9] max-w-4xl"
             >
               {article.title}
             </motion.h1>

             {/* Date */}
             <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-neutral-400 font-medium text-lg"
             >
               {article.date}
             </motion.div>
          </div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="w-full aspect-[21/10] rounded-[3rem] overflow-hidden shadow-2xl mb-20"
          >
             <img 
              src={article.image} 
              alt={article.title}
              className="w-full h-full object-cover"
             />
          </motion.div>

          {/* Content */}
          <div className="max-w-3xl mx-auto">
            <div className="prose prose-xl prose-neutral max-w-none">
              <p className="text-2xl text-neutral-600 leading-relaxed font-medium mb-12">
                {article.desc}
              </p>
              <div className="space-y-10 text-neutral-500 leading-relaxed text-xl">
                <p>
                  In the rapidly evolving landscape of digital finance, Bitcoin remains the cornerstone of innovation. This guide explores the foundational principles that continue to drive its adoption worldwide.
                </p>
                <h2 className="text-4xl font-bold text-[#1A1A1A] mt-20 mb-8 tracking-tight">The Evolution of Bitcoin Ecosystem</h2>
                <p>
                  As we look toward the future, the integration of Layer 2 solutions and smart contract capabilities on Bitcoin is opening up unprecedented possibilities for developers and investors alike.
                </p>
                <blockquote className="border-l-4 border-brand-orange pl-8 my-16 italic text-3xl text-[#1A1A1A] font-medium leading-relaxed">
                  "Bitcoin is not just a currency; it's a new layer for the internet of value."
                </blockquote>
                <p>
                  Security remains paramount. By following institutional-grade protocols and leveraging hardware-grade encryption, users can participate in this new economy with absolute confidence.
                </p>
              </div>
            </div>

            {/* Social Share */}
            <div className="flex items-center gap-6 mt-20 pt-10 border-t border-neutral-100">
               <span className="text-neutral-400 font-bold text-xs uppercase tracking-widest">Share this article</span>
               <div className="flex gap-4">
                  {[FaTwitter, FaLinkedin, FaFacebook].map((Icon, i) => (
                    <button key={i} className="w-10 h-10 rounded-full bg-white border border-neutral-100 flex items-center justify-center text-neutral-400 hover:text-brand-orange hover:shadow-md transition-all">
                      <Icon size={18} />
                    </button>
                  ))}
               </div>
            </div>
          </div>
        </div>
      </motion.main>
      <Footer />
    </>
  );
};

export default ArticleDetail;