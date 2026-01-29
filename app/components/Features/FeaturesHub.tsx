"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

const features = [
  {
    id: "01",
    title: "AUTONOMOUS AGENTS",
    img: "/images/brain.png",
    desc: "Self-governing AI systems operating with strategic autonomy.",
  },
  {
    id: "02",
    title: "PREDICTIVE INTELLIGENCE",
    img: "/images/graph.png",
    desc: "Forecast-driven decision intelligence at enterprise scale.",
  },
  {
    id: "03",
    title: "NEURAL BRIDGE",
    img: "/images/neural.png",
    desc: "Seamless AI-to-human cognition synchronization.",
  },
  {
    id: "04",
    title: "SAFEVAULT SECURITY",
    img: "/images/lock.png",
    desc: "Military-grade AI security with zero-trust architecture.",
  },
];

type Star = {
  top: string;
  left: string;
  size: number;
  duration: number;
  delay: number;
};

export default function Features() {
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  /* ⭐ STARS — SAME SYSTEM */
  const stars = useMemo<Star[]>(() => {
    const count = isMobile ? 40 : 70;
    return Array.from({ length: count }).map(() => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 1.8 + 1.2,
      duration: Math.random() * 3 + 3,
      delay: Math.random() * 4,
    }));
  }, [isMobile]);

  useEffect(() => {
    setMounted(true);
    setIsMobile(window.innerWidth < 768);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#010205] py-28 text-white">
      {/* 🌌 SMOKE */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-[-10%] top-0 h-full w-[45%] bg-purple-600/30 blur-[220px]" />
        <div className="absolute right-[-10%] top-0 h-full w-[45%] bg-cyan-500/30 blur-[220px]" />
      </div>

      {/* ⭐ STARS */}
      <div className="absolute inset-0 pointer-events-none">
        {mounted &&
          stars.map((s, i) => (
            <motion.span
              key={i}
              animate={{ opacity: [0.3, 1, 0.4], scale: [1, 1.5, 1] }}
              transition={{
                duration: s.duration,
                delay: s.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute rounded-full bg-white
              shadow-[0_0_12px_3px_rgba(255,255,255,0.6),0_0_30px_8px_rgba(34,211,238,0.35)]"
              style={{
                width: s.size,
                height: s.size,
                top: s.top,
                left: s.left,
              }}
            />
          ))}
      </div>

      {/* 🧠 TITLE */}
      <div className="relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl font-black tracking-[0.35em] uppercase">
          FEATURES HUB
        </h2>
        <p className="mt-4 text-white/60 uppercase tracking-[0.4em] text-xs">
          Architecture of Autonomous Intelligence
        </p>
      </div>

      {/* 💎 CARDS — SIDE BY SIDE */}
      <div className="relative z-10 mt-24 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
            >
              <FeatureCard data={item} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 💎 FEATURE CARD */
function FeatureCard({ data }: { data: any }) {
  return (
    <div
      className="relative h-full rounded-3xl border border-cyan-400/40
      bg-white/5 p-10 backdrop-blur-2xl
      shadow-[0_0_90px_rgba(34,211,238,0.45),0_0_160px_rgba(168,85,247,0.35)]
      transition hover:-translate-y-3 hover:scale-[1.02]"
    >
      <span className="absolute left-8 top-6 text-sm font-bold tracking-widest text-white/10">
        {data.id}
      </span>

      <div className="flex justify-center">
        <Image
          src={data.img}
          alt={data.title}
          width={120}
          height={120}
          className="drop-shadow-[0_0_18px_rgba(255,255,255,0.55)]"
        />
      </div>

      <h3 className="mt-10 text-center text-sm font-black tracking-[0.35em] uppercase text-white">
        {data.title}
      </h3>

      <p className="mt-6 text-center text-white/65 text-sm">
        {data.desc}
      </p>
    </div>
  );
}

