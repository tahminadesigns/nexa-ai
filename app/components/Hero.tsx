"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Header from "./Header";

type Star = {
  top: string;
  left: string;
  size: number;
  duration: number;
  delay: number;
};

export default function Hero() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const features = [
    {
      title: "Smart Content Generation",
      desc: "Premium AI-driven automation & intelligence.",
      path: "/features/content-generation",
    },
    {
      title: "AI-Powered Analytics",
      desc: "Premium AI-driven automation & intelligence.",
      path: "/features/analytics",
    },
    {
      title: "Automated Workflows",
      desc: "Premium AI-driven automation & intelligence.",
      path: "/features/workflows",
    },
  ];

  /* ⭐ LIVE TWINKLING STARS */
  const stars = useMemo<Star[]>(() => {
    const count = isMobile ? 45 : 80;
    return Array.from({ length: count }).map(() => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 2.2 + 1.8,
      duration: Math.random() * 3.5 + 2.5,
      delay: Math.random() * 4,
    }));
  }, [isMobile]);

  useEffect(() => {
    setMounted(true);
    setIsMobile(window.innerWidth < 768);

    const cards = document.querySelectorAll<HTMLElement>("[data-neon-card]");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("neon-active");
        }),
      { threshold: 0.3 }
    );
    cards.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  const tilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const c = e.currentTarget;
    const r = c.getBoundingClientRect();
    const rx = -((e.clientY - r.top) / r.height - 0.5) * 6;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 6;
    c.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px)`;
  };

  const resetTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "rotateX(0) rotateY(0)";
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#010205] text-white">
      <Header />

      {/* 🌌 SIDE SMOKES */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute -left-[10%] h-full w-[50%] bg-cyan-600/25 blur-[180px]" />
        <div className="absolute -right-[10%] h-full w-[50%] bg-purple-700/25 blur-[180px]" />
      </div>

      {/* ⭐ LIVE STARS (PREMIUM APPEAR) */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {mounted &&
          stars.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.4 }} // 🌟 cinematic entry
              animate={{
                opacity: [0.25, 0.95, 0.35, 0.9, 0.25],
                scale: [1, 1.4, 0.9, 1.25, 1],
              }}
              transition={{
                duration: s.duration,
                delay: s.delay + 0.4, // ⭐ smooth premium delay
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute rounded-full bg-white
              shadow-[0_0_12px_3px_rgba(255,255,255,0.6),0_0_26px_7px_rgba(34,211,238,0.3)]"
              style={{
                width: s.size,
                height: s.size,
                top: s.top,
                left: s.left,
              }}
            />
          ))}
      </div>

      {/* 🚀 HERO */}
      <div className="relative z-40 mx-auto max-w-4xl px-6 pt-36 text-center">
        <h1 className="text-4xl md:text-6xl font-black">
          <span className="bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Empower Your Future
          </span>
          <br />
          with NexaAI
        </h1>

        <p className="mt-6 text-white/70">
          Unlock the power of next-gen AI tools.
        </p>

        {/* PULSE GLOW BUTTON */}
        <div className="mt-10">
          <button
            onClick={() => router.push("/signup")}
            className="relative rounded-full bg-linear-to-r from-cyan-400 to-purple-500 px-10 py-4 font-medium text-black shadow-[0_0_50px_rgba(0,255,255,0.8)] hover:scale-110 transition active:scale-95"
          >
            Get Started
            <span className="absolute inset-0 rounded-full animate-ping bg-cyan-400/30" />
          </button>
        </div>

        {/* 🧠 FEATURES */}
        <div id="features" className="mt-24 grid gap-6 md:grid-cols-2">
          {features.map((f, i) => (
            <div
              key={f.title}
              data-neon-card
              onMouseMove={tilt}
              onMouseLeave={resetTilt}
              onClick={() => router.push(f.path)}
              className={`neon-card cursor-pointer ${
                i === 2 ? "md:col-span-2 mx-auto max-w-md" : ""
              }`}
            >
              <h3 className="text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-white/60">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 🌐 FLOATING IMAGES */}
      <div className="pointer-events-none absolute left-0 top-[38%] w-40 sm:w-56 opacity-60 sm:opacity-100">
        <Image src="/images/ai-chip.png" alt="AI" width={500} height={500} />
      </div>

      <div className="pointer-events-none absolute right-0 top-[38%] w-40 sm:w-56 opacity-60 sm:opacity-100">
        <Image src="/images/analytics.png" alt="Analytics" width={500} height={500} />
      </div>

      <style jsx global>{`
        .neon-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(24px);
          border-radius: 28px;
          padding: 2rem;
          border: 1px solid rgba(255, 255, 255, 0.12);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .neon-card.neon-active,
        .neon-card:hover {
          box-shadow: 0 0 40px rgba(34, 211, 238, 0.45),
            0 0 80px rgba(168, 85, 247, 0.35);
        }
      `}</style>
    </section>
  );
}
