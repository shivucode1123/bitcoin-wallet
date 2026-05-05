import React from 'react';
import { motion } from 'framer-motion';
import { Shield, AlertTriangle, Fingerprint } from 'lucide-react';

const features = [
  { name: 'Multi-sig Support', icon: <Shield size={16} /> },
  { name: 'Threat Monitoring', icon: <AlertTriangle size={16} /> },
  { name: 'Biometric Authentication', icon: <Fingerprint size={16} /> },
];

const SecuritySection = () => {
  return (
    <section className="bg-[#F5F3EF] py-28 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-5">
              <h2 className="text-[42px] md:text-[56px] font-bold text-[#111111] tracking-tight leading-[1.1]">
                Security that lets you <br />
                <span className="text-[#111111]">sleep easy</span>
              </h2>
              <p className="text-[#6B7280] text-lg font-medium leading-relaxed max-w-sm">
                Secure access with fingerprint or facial recognition for an added layer of personal security.
              </p>
            </div>

            {/* Feature Pills */}
            <div className="flex flex-col gap-3">
              {features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#F4F3F1] text-[#111111] w-fit border border-[#E8E5E0] shadow-sm"
                >
                  <span className="text-[#555]">{feature.icon}</span>
                  <span className="font-semibold text-[15px]">{feature.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Visual - Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative h-[480px] bg-[#111111] rounded-[32px] overflow-hidden shadow-2xl flex items-center justify-center"
          >
            {/* Subtle dot grid */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '22px 22px' }}
            />

            {/* Phone Back mockup */}
            <div className="relative w-[200px] h-[340px]">
              {/* Silver/metallic phone body */}
              <div className="absolute inset-0 rounded-[36px] overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.6)]"
                style={{
                  background: 'linear-gradient(160deg, #C8C8C8 0%, #A0A0A0 30%, #D8D8D8 55%, #888 80%, #BBB 100%)',
                }}
              >
                {/* Metallic sheen */}
                <div className="absolute inset-0 rounded-[36px]"
                  style={{
                    background: 'linear-gradient(120deg, rgba(255,255,255,0.4) 0%, transparent 50%, rgba(0,0,0,0.2) 100%)',
                  }}
                />

                {/* Camera / Face ID module */}
                <div className="absolute top-8 left-1/2 -translate-x-1/2 w-[90px] h-[90px] bg-[#0A0A0A] rounded-[20px] flex items-center justify-center shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] border border-[#222]">
                  {/* Face ID outline - green */}
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    {/* Corners */}
                    <path d="M4 14 L4 4 L14 4" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M34 4 L44 4 L44 14" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M44 34 L44 44 L34 44" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M14 44 L4 44 L4 34" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                    {/* Face */}
                    <circle cx="17" cy="20" r="2.5" fill="#22C55E"/>
                    <circle cx="31" cy="20" r="2.5" fill="#22C55E"/>
                    <path d="M16 30 Q24 36 32 30" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
                  </svg>
                </div>

                {/* Apple logo style center mark */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-8 h-8 opacity-20">
                  <div className="w-full h-full rounded-full bg-white/30" />
                </div>
              </div>
            </div>

            {/* Glow below phone */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] h-[100px] bg-white/5 blur-[50px] rounded-full pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default SecuritySection;
