import React from "react";
import { motion } from "framer-motion";

const cards = [
  {
    title: "Mint and Secure SRC-20 Tokens",
    icons: [
      "https://cdn-icons-png.flaticon.com/512/616/616408.png",
      "https://cdn-icons-png.flaticon.com/512/4712/4712109.png",
    ],
  },
  {
    title: "Trade, Collect, and Inscribe Ordinals",
    icons: [
      "https://cdn-icons-png.flaticon.com/512/4140/4140048.png",
      "https://cdn-icons-png.flaticon.com/512/4140/4140051.png",
      "https://cdn-icons-png.flaticon.com/512/616/616430.png",
    ],
  },
  {
    title: "Purchase STX tokens to power L2 apps on Stacks.",
    icons: [
      "https://cdn-icons-png.flaticon.com/512/5968/5968260.png",
    ],
  },
];

export default function Ecosystem() {
  return (
    <section className="bg-[#F5F3EF]">
      {/* Continuing the seamless dark border box */}
      <div className="bg-[#0B0B0F] mx-2 md:mx-4 lg:mx-5 rounded-b-[2.5rem] md:rounded-b-[3.5rem] pt-16 pb-32 px-6 border-b border-l border-r border-white/[0.04] relative overflow-hidden">

        {/* Soft background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#FF8C42] opacity-[0.03] blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto text-center relative z-10">

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-[36px] md:text-[56px] font-bold text-white leading-[1.1] mb-20 tracking-tight"
          >
            Explore, create, and trade <br />
            seamlessly <span className="text-white/40">in the Bitcoin</span> <br />
            <span className="text-white/40">ecosystem.</span>
          </motion.h2>

          {/* Overlapping Cards Layout */}
          <div className="flex flex-col md:flex-row justify-center items-center mt-10 mb-8">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, rotate: 0 }}
                style={{
                  zIndex: index + 1,
                  marginLeft: index > 0 ? '-40px' : '0',
                  transform: index === 0 ? 'rotate(-3deg)' : index === 2 ? 'rotate(3deg)' : 'rotate(0deg)',
                  transformOrigin: 'bottom center',
                }}
                className="group relative rounded-3xl p-8 w-full max-w-[360px] h-[270px] flex flex-col justify-between bg-gradient-to-b from-[#1C1C22] to-[#111115] border border-white/[0.07] transition-all duration-500 overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.7)] hover:z-50"
              >
                {/* Glow Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-3xl" />

                {/* Overlapping Icons */}
                <div className="flex -space-x-3">
                  {card.icons.map((icon, i) => (
                    <div
                      key={i}
                      style={{ zIndex: card.icons.length - i }}
                      className="relative w-[72px] h-[72px] rounded-2xl bg-gradient-to-b from-[#2C2C34] to-[#1C1C22] flex items-center justify-center border border-white/[0.08] shadow-xl overflow-hidden"
                    >
                      <img src={icon} alt="icon" className="w-12 h-12 object-contain drop-shadow-md" />
                    </div>
                  ))}
                </div>

                {/* Text */}
                <p className="text-white text-left font-semibold text-[16px] leading-snug pr-2 relative z-10">
                  {card.title}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

