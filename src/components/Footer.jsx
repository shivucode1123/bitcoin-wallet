import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaTwitter, FaLinkedin, FaInstagram, FaChevronRight } from 'react-icons/fa';
import { SiAppstore, SiGooglechrome, SiFirefoxbrowser } from 'react-icons/si';

/**
 * StarParticleCanvas - High-performance background animation
 * Diagonal falling star particles from top-right to bottom-left.
 */
const StarParticleCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Resize handler
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    // Particle settings
    const particleCount = 100;
    const particles = [];

    class Particle {
      constructor() {
        this.init();
      }

      init() {
        // Start from top or right side
        if (Math.random() > 0.5) {
          this.x = Math.random() * canvas.width + canvas.width * 0.2;
          this.y = -20;
        } else {
          this.x = canvas.width + 20;
          this.y = Math.random() * canvas.height * 0.5;
        }

        this.size = Math.random() * 2 + 0.5; // 0.5px to 2.5px
        this.speedX = -(Math.random() * 0.5 + 0.5); // Slow movement to left
        this.speedY = Math.random() * 0.8 + 0.8;    // Medium movement down
        this.opacity = 0;
        this.targetOpacity = Math.random() * 0.5 + 0.3;
        this.twinkleSpeed = Math.random() * 0.05 + 0.01;
        this.twinkleDir = 1;
        this.drift = Math.random() * 0.2 - 0.1; // Subtle drift variation
      }

      update() {
        this.x += this.speedX + this.drift;
        this.y += this.speedY;

        // Fade in
        if (this.opacity < this.targetOpacity) {
          this.opacity += 0.01;
        }

        // Twinkle effect (opacity flicker)
        this.opacity += this.twinkleDir * this.twinkleSpeed;
        if (this.opacity > this.targetOpacity || this.opacity < 0.2) {
          this.twinkleDir *= -1;
        }

        // Reset if out of bounds (fading out at edges implicitly by canvas clip or manual check)
        if (this.y > canvas.height + 20 || this.x < -20) {
          this.init();
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        
        // Soft glow (white/bluish)
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 3);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${this.opacity})`);
        gradient.addColorStop(0.5, `rgba(200, 220, 255, ${this.opacity * 0.5})`); // Bluish tint
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        ctx.fillStyle = gradient;
        ctx.fill();
      }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
      // Pre-distribute particles across the initial screen
      particles[i].x = Math.random() * canvas.width;
      particles[i].y = Math.random() * canvas.height;
      particles[i].opacity = Math.random() * particles[i].targetOpacity;
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        p.update();
        p.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full pointer-events-none opacity-60"
      style={{ filter: 'blur(0.5px)' }} // Soft focus for natural feel
    />
  );
};

const Footer = () => {
  return (
    <div className="px-2 md:px-4 pt-[60px] pb-4 bg-[#F5F3EF]"> 
      <footer className="relative bg-[#0B0B0F] pt-[180px] pb-8 px-6 md:px-12 overflow-hidden rounded-[32px] md:rounded-[48px] shadow-2xl flex flex-col items-center">

        {/* High-Performance Canvas Background */}
        <StarParticleCanvas />
        
        {/* Subtle Ambient Gradients */}
        <div className="absolute inset-0 pointer-events-none">
           <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-transparent to-orange-900/10 opacity-30" />
           <div className="absolute -bottom-1/2 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-t from-blue-600/10 via-transparent to-transparent blur-[120px]" />
        </div>

        <div className="max-w-7xl w-full relative z-10">

          {/* Main CTA Section */}
          <div className="flex flex-col items-center text-center mb-[140px] max-w-xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-[40px] font-bold text-white mb-10 tracking-tight leading-[1.1]"
            >
              Experience Bitcoin like never before with Wallet
            </motion.h2>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-[#FF4D00] text-white px-7 py-3.5 rounded-2xl font-bold text-md mb-10 flex items-center gap-3 shadow-[0_15px_30px_rgba(255,77,0,0.15)]"
            >
              <div className="w-5 h-5 bg-white/20 rounded-md flex items-center justify-center">
                <span className="text-white text-[10px]">₿</span>
              </div>
              Get Wallet for free
            </motion.button>

            <div className="flex flex-col items-center gap-4">
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center p-1.5 backdrop-blur-sm border border-white/5 hover:bg-white/20 transition-all cursor-pointer group">
                   <SiAppstore className="text-[#0070C9] group-hover:scale-110 transition-transform" size={18} />
                </div>
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center p-1.5 backdrop-blur-sm border border-white/5 hover:bg-white/20 transition-all cursor-pointer group">
                   <SiGooglechrome className="text-[#4285F4] group-hover:scale-110 transition-transform" size={18} />
                </div>
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center p-1.5 backdrop-blur-sm border border-white/5 hover:bg-white/20 transition-all cursor-pointer group">
                   <SiFirefoxbrowser className="text-[#FF7139] group-hover:scale-110 transition-transform" size={18} />
                </div>
              </div>
              <p className="text-neutral-500 text-[10px] font-medium uppercase tracking-[0.2em] opacity-60">Also available in browsers</p>
            </div>
          </div>

          {/* Bottom Navigation Section */}
          <div className="flex flex-col md:flex-row justify-between items-end gap-10 border-t border-white/10 pt-6">
            <div className="flex flex-col gap-2 text-left">
              <a href="#" className="text-neutral-600 hover:text-white transition-colors text-[11px] font-bold uppercase tracking-wider">Home</a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors text-[11px] font-bold uppercase tracking-wider">Guides</a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors text-[11px] font-bold uppercase tracking-wider">Support</a>
              <a href="#" className="text-neutral-400 hover:text-white transition-colors text-[11px] font-bold uppercase tracking-wider">404</a>
            </div>

            <div className="w-full md:w-auto space-y-4">
              <div className="flex items-center justify-end gap-5">
                <span className="text-neutral-600 text-[11px] font-bold uppercase tracking-widest">Stay in touch</span>
                <div className="flex gap-4">
                  <a href="#" className="text-neutral-500 hover:text-white transition-colors"><FaTwitter size={15} /></a>
                  <a href="#" className="text-neutral-500 hover:text-white transition-colors"><FaLinkedin size={15} /></a>
                  <a href="#" className="text-neutral-500 hover:text-white transition-colors"><FaInstagram size={15} /></a>
                </div>
              </div>

              <div className="relative group max-w-[280px] ml-auto">
                <div className="flex items-center bg-white/5 border border-white/10 rounded-xl overflow-hidden focus-within:border-white/20 transition-all">
                  <input
                    type="email"
                    placeholder="name@email.com"
                    className="w-full bg-transparent px-4 py-2.5 text-[11px] text-white placeholder:text-neutral-600 focus:outline-none"
                  />
                  <button className="bg-white/10 hover:bg-white/15 text-white px-4 py-2.5 flex items-center gap-2 transition-all border-l border-white/10">
                    <span className="text-[10px] font-black uppercase tracking-tighter">Subscribe</span>
                    <FaChevronRight size={8} className="opacity-50" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-end opacity-20">
            <div className="bg-white/5 border border-white/10 rounded-lg px-2 py-1 flex items-center gap-2 text-[8px] font-bold text-white">
              <span>Made in Wallet</span>
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
};

export default Footer;
