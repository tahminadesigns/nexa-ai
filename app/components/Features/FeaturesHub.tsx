"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const features = [
  {
    id: "1",
    title: "AUTONOMOUS AGENTS",
    img: "/images/brain.png",
    glowColor: "rgba(34, 211, 238, 0.4)", // Cyan
    borderColor: "border-cyan-400/40",
  },
  {
    id: "2",
    title: "PREDICTIVE INTELLIGENCE",
    img: "/images/graph.png",
    glowColor: "rgba(168, 85, 247, 0.4)", // Purple
    borderColor: "border-purple-400/40",
  },
  {
    id: "3",
    title: "NEURAL BRIDGE CONNECTIVITY",
    img: "/images/neural.png",
    glowColor: "rgba(56, 189, 248, 0.4)", // Blue
    borderColor: "border-blue-400/40",
  },
  {
    id: "4",
    title: "SAFEVAULT SECURITY",
    img: "/images/lock.png",
    glowColor: "rgba(139, 92, 246, 0.4)", // Indigo
    borderColor: "border-indigo-400/40",
  },
];

export default function FeaturesHub() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#020205] px-6 py-32">
      
      {/* 🌌 1. NEON SMOKES & BACKGROUND LINES */}
      <div className="absolute inset-0 -z-10">
        {/* Massive Neon Smoke Clouds */}
        <div className="absolute -left-1/4 top-0 h-200 w-200 rounded-full bg-cyan-600/15 blur-[160px] animate-pulse" />
        <div className="absolute -right-1/4 bottom-0 h-200 w-200 rounded-full bg-purple-700/15 blur-[160px] animate-pulse delay-1000" />
        <div className="absolute left-1/3 top-1/4 h-150 w-150 rounded-full bg-blue-600/10 blur-[140px]" />

        {/* Futuristic Grid Lines */}
        <div 
          className="absolute inset-0 opacity-[0.15]" 
          style={{ 
            backgroundImage: `linear-gradient(#1e293b 1px, transparent 1px), linear-gradient(90deg, #1e293b 1px, transparent 1px)`,
            backgroundSize: '100px 100px'
          }} 
        />
        {/* Dynamic Neural Lines (SVG Pattern) */}
        <svg className="absolute inset-0 h-full w-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="neural-pattern" width="200" height="200" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#22d3ee" />
              <path d="M2 2 L100 50 M100 50 L150 150" stroke="#22d3ee" strokeWidth="0.2" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#neural-pattern)" />
        </svg>
      </div>

      {/* 🧠 2. DIAMOND SHINE TITLE */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="mx-auto max-w-5xl text-center"
      >
        <h1 className="relative text-5xl font-black tracking-[0.2em] text-white md:text-7xl uppercase">
          <span className="relative z-10 bg-linear-to-b from-white via-cyan-100 to-white/30 bg-clip-text text-transparent [text-shadow:0_0_30px_rgba(255,255,255,0.5)]">
            ARCHITECTS OF <br />
            THE AUTONOMOUS FUTURE
          </span>
          {/* Diamond Glow behind text */}
          <div className="absolute left-1/2 top-1/2 -z-10 h-32 w-full -translate-x-1/2 -translate-y-1/2 bg-cyan-400/20 blur-[100px]" />
        </h1>
        <p className="mt-10 text-[10px] font-bold uppercase tracking-[0.6em] text-cyan-400/60">
          Explore the four pillars of NexaAI’s 2026 intelligence engine.
        </p>
      </motion.div>

      {/* 🟦 3. SHINING DIAMOND CARDS */}
      <div className="mx-auto mt-28 grid max-w-7xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -15 }}
            className={`group relative overflow-hidden rounded-[40px] border ${item.borderColor} bg-white/3 p-10 backdrop-blur-3xl transition-all duration-500 hover:border-white/40 hover:shadow-[0_0_50px_rgba(255,255,255,0.1)]`}
          >
            {/* 💎 DIAMOND LIGHT SWIPE (The Shine) */}
            <div className="absolute -inset-full z-20 block h-full w-full rotate-45 bg-linear-to-r from-transparent via-white/20 to-transparent transition-all duration-1000 group-hover:left-full" />

            {/* Inner Atmospheric Glow */}
            <div 
              className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ background: `radial-gradient(circle at center, ${item.glowColor}, transparent 70%)` }}
            />

            {/* Feature Number */}
            <span className="absolute left-8 top-8 text-sm font-bold tracking-widest text-white/10 group-hover:text-cyan-400/40 transition-colors">
              0{item.id}
            </span>

            <div className="relative z-30 flex flex-col items-center">
              {/* Image with extreme outer glow */}
              <div className="relative mb-14 h-44 w-44">
                <div className="absolute inset-0 animate-pulse rounded-full bg-white/5 blur-3xl group-hover:bg-cyan-400/20" />
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="relative z-10 object-contain transition-transform duration-700 group-hover:scale-110 group-hover:drop-shadow-[0_0_25px_rgba(255,255,255,0.6)]"
                />
              </div>

              {/* Title with Shine */}
              <h3 className="text-center text-[12px] font-black tracking-[0.3em] text-white/80 transition-all duration-500 group-hover:text-white group-hover:[text-shadow:0_0_15px_rgba(255,255,255,0.8)] uppercase">
                {item.title}
              </h3>
            </div>

            {/* Bottom Neon Accent */}
            <div className="absolute bottom-0 left-0 h-1 w-full scale-x-0 bg-linear-to-r from-transparent via-white to-transparent transition-transform duration-700 group-hover:scale-x-100" />
          </motion.div>
        ))}
      </div>

    </section>
  );
}