"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, CheckCircle2 } from "lucide-react";

export default function PricingSection() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#010205] text-white">

      {/* 📱 MOBILE MENU */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-0 z-90 flex flex-col items-center justify-center bg-black/95 space-y-10 text-xl font-bold uppercase tracking-widest md:hidden"
          >
            <Link href="/" onClick={() => setIsMenuOpen(false)}>Intelligence</Link>
            <Link href="/pricing" className="text-cyan-400" onClick={() => setIsMenuOpen(false)}>Pricing</Link>
            <Link href="/infrastructure" onClick={() => setIsMenuOpen(false)}>Infrastructure</Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 🌌 LAYER 1: VIBRANT SIDE SMOKES */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute -left-[10%] top-0 h-full w-[50%] bg-cyan-600/20 blur-[160px] animate-pulse" />
        <div className="absolute -right-[10%] top-0 h-full w-[50%] bg-purple-700/20 blur-[160px] animate-pulse delay-1000" />
      </div>

      {/* 🕸️ LAYER 2: BOLD NEURAL MESH */}
      <div className="absolute inset-0 z-10 opacity-40 mix-blend-screen pointer-events-none">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="heavy-mesh" width="200" height="200" patternUnits="userSpaceOnUse">
              <path d="M 100 0 L 100 200 M 0 100 L 200 100" stroke="rgba(34, 211, 238, 0.2)" strokeWidth="1" fill="none" />
              <path d="M 0 0 L 200 200" stroke="rgba(168, 85, 247, 0.2)" strokeWidth="1" fill="none" />
              <circle cx="100" cy="100" r="2.5" fill="#22d3ee" className="animate-pulse" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#heavy-mesh)" />
        </svg>
      </div>

      {/* ✨ LAYER 3: MEGA DIAMOND STARS */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {[...Array(45)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.6, 1] }}
            transition={{ duration: Math.random() * 3 + 2, repeat: Infinity }}
            className="absolute rounded-full bg-white shadow-[0_0_15px_4px_rgba(255,255,255,0.7),0_0_30px_4px_rgba(34,211,238,0.3)]"
            style={{
              width: `${Math.random() * 4 + 4}px`,
              height: `${Math.random() * 4 + 4}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* ❄️ LAYER 4: GRAIN (2026 SAFE) */}
      <div className="absolute inset-0 z-30 opacity-[0.05] pointer-events-none mix-blend-overlay bg-[url('/noise.png')] bg-repeat" />

      {/* 💳 LAYER 5: 3D PRICING CARDS */}
      <div className="relative z-40 mx-auto max-w-7xl px-6 pt-44 pb-24">
        <div className="text-center mb-24">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none"
          >
            <span className="bg-linear-to-b from-white via-white to-white/10 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(34,211,238,0.5)]">
              Diamond Tier
            </span>
          </motion.h1>

          <p className="mt-6 text-[10px] font-bold uppercase tracking-[1em] text-cyan-400/60 translate-x-[0.5em]">
            Scaling Intelligence 2026
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-4 lg:gap-8">
          <PricingCard title="ELITE" price="0" features={["1k Neural Tokens", "Basic Agent", "Std Support"]} color="cyan" scale={0.9} />
          <PricingCard title="PRO" price="49" features={["Unlimited Agents", "Deep Predictive AI", "Fast Compute"]} color="purple" featured scale={1.1} />
          <PricingCard title="INFINITY" price="199" features={["Full Neural Bridge", "Custom Training", "24/7 VIP Access"]} color="blue" scale={0.9} />
        </div>
      </div>
    </section>
  );
}

function PricingCard({ title, price, features, color, featured = false, scale }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      whileHover={{ scale: featured ? 1.15 : 1.05, y: -10 }}
      style={{ scale }}
      className={`group relative w-full max-w-100 rounded-[50px] border border-white/10 p-12 backdrop-blur-3xl transition-all duration-500 overflow-hidden
        ${featured ? 'bg-white/8 shadow-[0_0_100px_-20px_rgba(168,85,247,0.4)] border-purple-500/40 z-50' : 'bg-white/3 opacity-80 hover:opacity-100 z-40'}
      `}
    >
      <div className="absolute -inset-full z-10 rotate-45 bg-linear-to-r from-transparent via-white/20 to-transparent transition-all duration-1000 group-hover:left-full" />

      <h3 className={`text-sm font-black tracking-[0.4em] mb-6 ${color === 'purple' ? 'text-purple-400' : 'text-cyan-400'}`}>
        {title}
      </h3>

      <div className="flex items-baseline mb-10">
        <span className="text-2xl font-bold opacity-50">$</span>
        <span className="text-7xl font-black tracking-tighter">{price}</span>
        <span className="text-xs font-bold opacity-40 ml-2 uppercase tracking-widest">/mo</span>
      </div>

      <ul className="space-y-5 mb-12">
        {features.map((f: string, i: number) => (
          <li key={i} className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-white/50 group-hover:text-white transition-colors">
            <CheckCircle2 size={16} className={color === 'purple' ? 'text-purple-400' : 'text-cyan-400'} />
            {f}
          </li>
        ))}
      </ul>

      <button className={`w-full py-5 rounded-[22px] font-black tracking-[0.2em] uppercase text-[10px] transition-all
        ${featured ? 'bg-cyan-400 text-black shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:scale-105' : 'bg-white/10 text-white hover:bg-white hover:text-black'}
      `}>
        Activate Plan
      </button>

      <div className={`absolute -bottom-10 -right-10 h-32 w-32 rounded-full blur-[60px] opacity-10 group-hover:opacity-40 transition-opacity
        ${color === 'purple' ? 'bg-purple-500' : 'bg-cyan-500'}
      `} />
    </motion.div>
  );
}
