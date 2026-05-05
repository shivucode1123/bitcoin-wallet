import React, { useRef, useEffect } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion';

// Dapp cards - Landscape dimensions rotated 150 degrees, adjusted spread
const dapps = [
  {
    name: 'Magic Eden',
    bg: 'linear-gradient(135deg, #A855F7 0%, #E879F9 100%)',
    rotX: -25, rotY: 20, rotZ: 150,
    floatDuration: 4.5, floatDelay: 0.1,
    x: -380, // Moved slightly out from -320
    y: -170, // Moved slightly out from -140
    w: 360, h: 220,
    depth: 1.8,
    icon: (
      <div className="flex items-center gap-3 h-full px-5">
        <div className="text-white font-black text-4xl tracking-tighter">ME</div>
        <div className="text-white font-bold text-[12px] tracking-widest uppercase opacity-80">MAGIC EDEN</div>
      </div>
    )
  },
  {
    name: 'Oru',
    bg: 'bg-blue-500',
    rotX: -35, rotY: 0, rotZ: 150,
    floatDuration: 5.2, floatDelay: 0.8,
    x: 0,
    y: -340, // Moved slightly out from -280
    w: 360, h: 220,
    depth: 1.2,
    icon: (
      <div className="flex items-center justify-center h-full gap-4">
        <div className="w-20 h-14 bg-white rounded-full flex items-center justify-center shadow-lg">
          <div className="w-10 h-6 bg-blue-500 rounded-full" />
        </div>
      </div>
    )
  },
  {
    name: 'Gamma',
    bg: 'bg-gradient-to-br from-red-500 to-orange-500',
    rotX: -25, rotY: -20, rotZ: 150,
    floatDuration: 4.8, floatDelay: 0.3,
    x: 380, // Moved slightly out from 320
    y: -170, // Moved slightly out from -140
    w: 360, h: 220,
    depth: 2.0,
    icon: (
      <div className="flex items-center justify-center h-full">
        <div className="text-white font-black text-4xl tracking-tight">Gamma</div>
      </div>
    )
  },
  {
    name: 'SwanSwap',
    bg: 'bg-green-400',
    rotX: 25, rotY: 20, rotZ: 150,
    floatDuration: 5.5, floatDelay: 1.2,
    x: -380, // Moved slightly out from -320
    y: 170, // Moved slightly out from 140
    w: 360, h: 220,
    depth: 1.5,
    icon: (
      <div className="flex gap-1.5 items-end h-16 px-10">
        {[20, 50, 35, 70, 40, 60].map((h, i) => (
          <div key={i} className="flex-1 bg-white/40 rounded-sm" style={{ height: `${h}%` }} />
        ))}
      </div>
    )
  },
  {
    name: 'ARamp',
    bg: 'bg-indigo-600',
    rotX: 35, rotY: 0, rotZ: 150,
    floatDuration: 4.7, floatDelay: 0.5,
    x: 0,
    y: 340, // Moved slightly out from 280
    w: 360, h: 220,
    depth: 1.1,
    icon: (
      <div className="flex items-center justify-center h-full">
        <div className="w-16 h-16 border-4 border-white/30 rounded-full relative">
          <div className="w-16 h-16 border-4 border-white rounded-full absolute -top-1 -left-1" />
        </div>
      </div>
    )
  },
  {
    name: 'Coolchange',
    bg: 'bg-gray-800',
    rotX: 25, rotY: -20, rotZ: 150,
    floatDuration: 5.9, floatDelay: 0.2,
    x: 380, // Moved slightly out from 320
    y: 170, // Moved slightly out from 140
    w: 360, h: 220,
    depth: 1.7,
    icon: (
      <div className="flex items-center justify-center h-full">
        <div className="w-16 h-16 border-[7px] border-white/20 rounded-full flex items-center justify-center">
          <div className="w-6 h-6 bg-white rounded-full" />
        </div>
      </div>
    )
  },
];

const WalletShowcase = () => {
  const containerRef = useRef(null);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20 });

  const stageRotateX = useTransform(springY, [-1, 1], [15, -15]);
  const stageRotateY = useTransform(springX, [-1, 1], [-15, 15]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section className="bg-[#F5F3EF] min-h-[160vh] py-32 px-6 flex flex-col items-center justify-center overflow-hidden relative">
      
      {/* Background Deep Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl aspect-square bg-[#E5E2DA] rounded-full blur-[220px] opacity-60 pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto relative z-10 flex flex-col items-center">

        {/* Heading Section */}
        <div className="text-center mb-16 max-w-5xl">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-[44px] md:text-[68px] font-bold text-[#111] tracking-tight leading-[1.05] mb-6"
          >
            Your comprehensive gateway to <br className="hidden md:block" /> Bitcoin dapps and tools
          </motion.h2>
        </div>

        {/* The Well Interaction Stage */}
        <div
          ref={containerRef}
          style={{ perspective: "3500px" }}
          className="relative h-[1000px] w-full flex items-center justify-center select-none"
        >
          {/* Static Center Focal Point (Plain Text) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="absolute z-50 text-center max-w-[280px]"
          >
            <p className="font-mono text-gray-900 text-sm md:text-base leading-relaxed font-semibold">
              'From trading to gaming, unlock the full potential of over 20 integrated dapps, all in one secure place.'
            </p>
          </motion.div>

          <motion.div
            style={{ 
              rotateX: stageRotateX, 
              rotateY: stageRotateY,
              transformStyle: "preserve-3d"
            }}
            className="relative w-full h-full flex items-center justify-center"
          >
            {dapps.map((dapp, i) => {
              const moveX = useTransform(springX, [-1, 1], [dapp.x - (70 * dapp.depth), dapp.x + (70 * dapp.depth)]);
              const moveY = useTransform(springY, [-1, 1], [dapp.y - (60 * dapp.depth), dapp.y + (60 * dapp.depth)]);

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.4, translateZ: -600 }}
                  whileInView={{ opacity: 1, scale: 1, translateZ: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, type: 'spring', stiffness: 35, damping: 15 }}
                  style={{
                    position: 'absolute',
                    x: moveX,
                    y: moveY,
                    zIndex: i + 10,
                    transformStyle: "preserve-3d"
                  }}
                  className="flex flex-col items-center gap-4"
                >
                  <motion.div
                    animate={{ 
                      y: [-15, 15, -15],
                      rotateX: [dapp.rotX - 2, dapp.rotX + 2, dapp.rotX - 2],
                      rotateY: [dapp.rotY - 2, dapp.rotY + 2, dapp.rotY - 2]
                    }}
                    transition={{
                      duration: dapp.floatDuration,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: dapp.floatDelay
                    }}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <motion.div
                      whileHover={{ 
                        rotateX: 0, rotateY: 0, rotateZ: 0, 
                        scale: 1.1, 
                        translateZ: 150 
                      }}
                      style={{
                        width: `${dapp.w}px`,
                        height: `${dapp.h}px`,
                        transform: `rotateZ(${dapp.rotZ}deg)`,
                        transformStyle: "preserve-3d",
                        background: dapp.bg.startsWith('linear-') ? dapp.bg : undefined
                      }}
                      className={`relative cursor-pointer group shadow-[0_60px_120px_rgba(0,0,0,0.25)] rounded-[40px] overflow-hidden ${dapp.bg.startsWith('bg-') ? dapp.bg : ''}`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-40 group-hover:opacity-60 transition-opacity" />
                      <div className="relative z-10 h-full flex items-center justify-center">
                        {dapp.icon}
                      </div>
                      
                      <div className="absolute bottom-6 left-0 right-0 text-center">
                        <span className="text-white font-bold text-[11px] tracking-widest uppercase opacity-60">
                          {dapp.name}
                        </span>
                      </div>

                      <div className="absolute inset-0 rounded-[40px] border border-white/10" />
                    </motion.div>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WalletShowcase;