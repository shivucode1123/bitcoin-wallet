import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowLeft, ArrowUpDown, Zap, Delete } from "lucide-react";

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const scrollSmooth = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 30,
    restDelta: 0.001
  });

  // Header - Shrinks and goes behind the phone very early
  const headerScale = useTransform(scrollSmooth, [0, 0.35], [1, 0.4]);
  const headerOpacity = useTransform(scrollSmooth, [0, 0.25, 0.4], [1, 0.8, 0]);
  const headerY = useTransform(scrollSmooth, [0, 0.35], [0, 120]);

  // Phone - Continuous smooth slide taking longer to finish
  const phoneScale = useTransform(scrollSmooth, [0, 0.6], [0.85, 1]);
  const phoneY = useTransform(scrollSmooth, [0, 0.6], ["25vh", "-5vh"]);

  // Cards appear and position themselves before the phone finishes moving
  const cardsOpacity = useTransform(scrollSmooth, [0.1, 0.4], [0, 1]);
  const cardsY = useTransform(scrollSmooth, [0.1, 0.4], [50, 0]);

  const card1X = useTransform(scrollSmooth, [0.1, 0.4], [0, -340]);
  const card1Y = useTransform(scrollSmooth, [0.1, 0.4], [0, -100]);
  const card2X = useTransform(scrollSmooth, [0.1, 0.4], [0, -380]);
  const card2Y = useTransform(scrollSmooth, [0.1, 0.4], [0, 60]);
  const card3X = useTransform(scrollSmooth, [0.1, 0.4], [0, -340]);
  const card3Y = useTransform(scrollSmooth, [0.1, 0.4], [0, 240]);

  const card4X = useTransform(scrollSmooth, [0.1, 0.4], [0, 340]);
  const card4Y = useTransform(scrollSmooth, [0.1, 0.4], [0, -80]);
  const card5X = useTransform(scrollSmooth, [0.1, 0.4], [0, 380]);
  const card5Y = useTransform(scrollSmooth, [0.1, 0.4], [0, 80]);
  const card6X = useTransform(scrollSmooth, [0.1, 0.4], [0, 340]);
  const card6Y = useTransform(scrollSmooth, [0.1, 0.4], [0, 260]);

  // Bottom content smoothly comes in at the end of the phone's movement
  const bottomContentOpacity = useTransform(scrollSmooth, [0.4, 0.7], [0, 1]);
  const bottomContentY = useTransform(scrollSmooth, [0.4, 0.7], [40, 0]);

  return (
    <div ref={containerRef} className="relative h-[180vh] bg-[#F5F3EF] text-[#111] font-['Inter'] overflow-hidden">
      {/* Soft Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#F7EFE5] rounded-full mix-blend-multiply filter blur-[100px] opacity-70" />
      <div className="absolute top-[20%] right-[-10%] w-[40vw] h-[40vw] bg-[#F8E28B]/30 rounded-full mix-blend-multiply filter blur-[120px] opacity-60" />
      <div className="absolute bottom-[20%] left-[20%] w-[60vw] h-[60vw] bg-[#E94E4E]/10 rounded-full mix-blend-multiply filter blur-[150px] opacity-50 pointer-events-none" />

      <div className="sticky top-0 h-screen w-full flex flex-col items-center pt-32 pointer-events-none">

        {/* Heading */}
        <motion.div
          style={{ scale: headerScale, opacity: headerOpacity, y: headerY }}
          className="text-center z-10 px-4 absolute top-[15vh] w-full"
        >
          <h1 className="text-[4rem] md:text-[6.5rem] font-medium leading-[0.95] tracking-tight text-[#111]">
            Reimagine How <br /> You Interact With <br /> Bitcoin
          </h1>
        </motion.div>

        {/* Phone & Cards Container */}
        <motion.div
          style={{
            scale: phoneScale,
            y: phoneY,
          }}
          className="absolute top-[35vh] left-1/2 -translate-x-1/2 z-20 w-[80vw] md:w-full md:max-w-[320px] h-[75vh] md:h-[85vh] pointer-events-auto flex flex-col items-center"
        >
          {/* Cards */}
          <motion.div style={{ opacity: cardsOpacity, y: cardsY }} className="absolute inset-0 pointer-events-none">
            <FloatingCard style={{ x: card1X, y: card1Y, rotate: -6 }} name="Wam" type="Sent" amount="$4,000" iconColor="bg-[#F8E28B]" />
            <FloatingCard style={{ x: card2X, y: card2Y, rotate: -3 }} name="RSIC" type="Received" amount="$1,200" iconColor="bg-[#E5E5E5]" />
            <FloatingCard style={{ x: card3X, y: card3Y, rotate: -4 }} name="Lobo" type="Received" amount="$8,450" iconColor="bg-[#F4BD95]" />
            <FloatingCard style={{ x: card4X, y: card4Y, rotate: 6 }} name="BTC" type="Received" amount="$43,010" iconColor="bg-[#D1E1F5]" />
            <FloatingCard style={{ x: card5X, y: card5Y, rotate: 3 }} name="BDC" type="Sent" amount="$670" iconColor="bg-[#E6D9F2]" />
            <FloatingCard style={{ x: card6X, y: card6Y, rotate: 4 }} name="USDC" type="Sent" amount="$80" iconColor="bg-[#D9F2E6]" />
          </motion.div>

          {/* iPhone Frame */}
          <div className="relative w-full h-full bg-black rounded-[3.5rem] p-2 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.2)] border-[0.5px] border-white/20 z-30 overflow-hidden flex-shrink-0">
            <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-full z-40" />
            <div className="w-full h-full bg-white rounded-[2.8rem] overflow-hidden relative font-sans text-black">
              <div className="p-6 flex flex-col h-full">
                <div className="flex justify-between items-center mb-5">
                  <span className="text-[10px] font-bold">9:41</span>
                  <div className="flex gap-1 items-center opacity-40 scale-75">
                    <Zap size={11} fill="currentColor" />
                    <div className="w-3.5 h-1.5 bg-black rounded-sm" />
                  </div>
                </div>
                <ArrowLeft className="w-4 h-4 mb-4 opacity-60" />
                <h2 className="text-xl font-bold mb-6 tracking-tight">Swap</h2>
                <div className="space-y-3.5">
                  <div className="p-5 bg-[#F8F8F8] rounded-[1.5rem] border border-[#007AFF] shadow-[0_0_0_1px_rgba(0,122,255,0.2)]">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-[#F7931A] rounded-full flex items-center justify-center text-white text-[10px] font-bold">₿</div>
                      <div>
                        <p className="text-[14px] font-medium tracking-tight">Bitcoin</p>
                        <p className="text-[11px] text-gray-400 font-medium">$BTC</p>
                      </div>
                      <div className="ml-auto text-xl font-medium tracking-tight">0.01</div>
                    </div>
                  </div>
                  <div className="flex justify-center -my-3.5 relative z-10">
                    <div className="bg-white p-2 rounded-full border border-black/5 shadow-sm">
                      <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />
                    </div>
                  </div>
                  <div className="p-5 bg-[#F8F8F8] rounded-[1.5rem]">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white text-[10px] font-bold italic">R</div>
                      <div>
                        <p className="text-[14px] font-medium tracking-tight">Runecoin</p>
                        <p className="text-[11px] text-gray-400 font-medium">$RSIC</p>
                      </div>
                      <div className="ml-auto text-xl font-medium tracking-tight text-gray-300">312,607.00</div>
                    </div>
                  </div>
                </div>
                <div className="flex-1 grid grid-cols-3 gap-y-1 text-center items-center mt-4">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, '.', 0].map((num) => (
                    <div key={num} className="text-xl font-medium py-1">{num}</div>
                  ))}
                  <div className="flex justify-center items-center">
                    <Delete className="w-5 h-5 opacity-30" />
                  </div>
                </div>
                <button className="w-full bg-[#111] text-white py-4 rounded-[1.2rem] font-bold text-sm mt-3 hover:scale-[0.98] transition-transform">
                  Swap
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Content - Positioned visually below the phone inside the same animating container */}
          <motion.div
            style={{ opacity: bottomContentOpacity, y: bottomContentY }}
            className="mt-12 text-center px-4 w-[120%] flex flex-col items-center z-40 pb-20 pointer-events-auto"
          >
            <p className="text-[16px] text-gray-600 font-medium mb-8 leading-relaxed tracking-tight max-w-[340px]">
              From transactions to dapps — explore every corner of the Bitcoin universe with ease.
            </p>
            <button className="bg-[#FF3B00] hover:bg-[#E63500] text-white px-8 py-4 rounded-xl font-bold shadow-[0_10px_30px_rgba(255,59,0,0.3)] transition-all text-[15px] flex items-center gap-2 hover:scale-105 active:scale-95">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.19 2.31-.88 3.5-.8 1.19.05 2.15.42 2.91 1.05-1.92 1.16-1.57 3.59.39 4.38-.45 1.14-.98 2.2-1.63 3.14-.58.84-1.25 1.48-1.99 2.1L17.05 20.28zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.02 4.47-3.74 4.25z" /></svg>
              Download for free
            </button>
            <div className="mt-8 flex flex-col items-center gap-4">
              <div className="flex gap-3">
                <div className="w-10 h-10 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center text-gray-400 hover:text-black transition-colors cursor-pointer">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.19 2.31-.88 3.5-.8 1.19.05 2.15.42 2.91 1.05-1.92 1.16-1.57 3.59.39 4.38-.45 1.14-.98 2.2-1.63 3.14-.58.84-1.25 1.48-1.99 2.1L17.05 20.28zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.02 4.47-3.74 4.25z" /></svg>
                </div>
                <div className="w-10 h-10 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center text-gray-400 hover:text-black transition-colors cursor-pointer">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.85 17.514l-2.055-1.63c-.886.643-1.968 1.002-3.145 1.002-2.822 0-5.116-2.185-5.326-4.96h10.938c.032-.423.05-.853.05-1.293 0-4.32-3.32-7.825-7.41-7.825-4.09 0-7.41 3.504-7.41 7.825s3.32 7.825 7.41 7.825c2.096 0 3.99-.854 5.38-2.24l1.568 1.296zm-9.358-8.232c.5-1.895 2.167-3.29 4.208-3.29 1.634 0 3.024.96 3.753 2.378H8.492v.912z" /></svg>
                </div>
                <div className="w-10 h-10 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center text-gray-400 hover:text-black transition-colors cursor-pointer">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M11.968 0C5.367 0 0 5.366 0 11.968s5.367 11.968 11.968 11.968 11.968-5.366 11.968-11.968S18.57 0 11.968 0zm7.14 8.78c-.287-2.614-2.164-4.887-4.88-5.617 2.19 2.146 3.42 5.093 3.636 8.35h2.158c-.16-1.026-.454-2.016-.914-2.733zm-11.393.535C8.985 6.645 10.378 4.24 12 1.62c1.62 2.62 3.013 5.025 4.283 7.696H7.715zM2.872 10.61c.46-.717.754-1.707.915-2.733h2.157c.217-3.257 1.446-6.204 3.636-8.35-2.716.73-4.593 3.003-4.88 5.617C3.962 6.55 3.324 8.455 2.872 10.61zm-1.02 2.72c0-1.42.274-2.775.76-4.01h4.63c-.15 1.25-.23 2.54-.23 3.86 0 1.54.103 3.05.297 4.51H2.528A10.323 10.323 0 0 1 1.85 13.33zm16.142 8.448c-1.353-2.666-2.668-5.074-4.22-7.666h6.417c-.365 2.6-1.503 4.96-3.14 6.892.353.284.664.63.943.974zm-2.023-8.81h-8.08c1.336 2.308 2.58 4.453 3.93 6.786 1.35-2.333 2.593-4.478 3.93-6.786zm-11.9 8.81c.28-.344.59-.69.943-.974-1.637-1.93-2.775-4.29-3.14-6.89h6.417c-1.55 2.59-2.865 5-4.22 7.665z" /></svg>
                </div>
              </div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Also available in browsers</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

const FloatingCard = ({ style, name, type, amount, iconColor }) => (
  <motion.div
    style={style}
    className="absolute w-[260px] p-4 bg-white/60 backdrop-blur-xl rounded-[1.5rem] border border-black/5 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.08)] hidden md:block z-10"
  >
    <div className="flex items-center gap-3">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${iconColor}`}>
        <div className="w-3.5 h-3.5 bg-black/10 rounded-full" />
      </div>
      <div>
        <p className="text-[11px] font-bold text-[#111]">{name}</p>
        <p className="text-[9px] text-gray-400 font-medium">{type}</p>
      </div>
      <div className="ml-auto text-right">
        <p className="text-[11px] font-bold text-[#111]">{amount}</p>
        <p className="text-[8px] text-gray-400 font-mono tracking-tighter">1a...f6d9f</p>
      </div>
    </div>
  </motion.div>
);

export default Hero;