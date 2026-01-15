"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation"; // Navigation এর জন্য
import Header from "./Header";

export default function Hero() {
  const router = useRouter(); // Router initialize করা হলো
  const cardsRef = useRef<HTMLDivElement[]>([]);

  /* ===== Feature Data for Cards ===== */
  const features = [
    {
      title: "Smart Content Generation",
      desc: "Premium AI-driven automation & intelligence.",
      path: "/features/content-generation", // এই পেজে যাবে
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

  /* ===== Scroll-based glow ===== */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("neon-active");
          }
        });
      },
      { threshold: 0.3 }
    );

    cardsRef.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* ===== Apple-style tilt ===== */
  const tilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = -(y / rect.height - 0.5) * 6;
    const ry = (x / rect.width - 0.5) * 6;
    card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
  };

  const resetTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "rotateX(0) rotateY(0)";
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#05060f] pt-36 text-white">
      <Header />

      {/* LEFT GLOW LINE */}
      <svg className="absolute left-0 top-0 h-full w-[40%]">
        <path
          d="M80 0 C 240 320, 240 640, 80 900"
          stroke="url(#l)"
          strokeWidth="2"
          fill="none"
          className="drop-shadow-[0_0_25px_rgba(0,255,255,0.9)]"
        />
        <defs>
          <linearGradient id="l" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
      </svg>

      {/* RIGHT GLOW LINE */}
      <svg className="absolute right-0 top-0 h-full w-[40%]">
        <path
          d="M320 0 C 160 320, 160 640, 320 900"
          stroke="url(#r)"
          strokeWidth="2"
          fill="none"
          className="drop-shadow-[0_0_25px_rgba(168,85,247,0.9)]"
        />
        <defs>
          <linearGradient id="r" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
      </svg>

      {/* FLOATING IMAGES */}
      <div className="absolute left-2 top-[40%] -translate-y-1/2 scale-75 lg:left-6 lg:scale-100 pointer-events-none">
        <Image src="/images/ai-chip.png" alt="AI" width={410} height={410} />
      </div>

      <div className="absolute right-2 top-[40%] -translate-y-1/2 scale-75 lg:right-6 lg:scale-100 pointer-events-none">
        <Image src="/images/analytics.png" alt="Analytics" width={380} height={380} />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <h1 className="text-4xl font-bold md:text-6xl">
          <span className="bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Empower Your Future
          </span>
          <br />with NexaAI
        </h1>

        <p className="mt-6 text-white/70">
          Unlock the power of next-gen AI tools.
        </p>

        {/* PULSE GLOW BUTTON - Click to Signup */}
        <div className="mt-10">
          <button 
            onClick={() => router.push('/signup')} 
            className="relative rounded-full bg-linear-to-r from-cyan-400 to-purple-500 px-10 py-4 font-medium text-black shadow-[0_0_50px_rgba(0,255,255,0.8)] hover:scale-110 transition active:scale-95"
          >
            Get Started
            <span className="absolute inset-0 rounded-full animate-ping bg-cyan-400/30" />
          </button>
        </div>

        {/* FEATURE CARDS */}
        <div className="mt-24 grid gap-6 md:grid-cols-2">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              ref={(el) => {
                if (el) cardsRef.current[i] = el;
              }}
              onMouseMove={tilt}
              onMouseLeave={resetTilt}
              onClick={() => router.push(feature.path)} 
              className={`neon-card neon-idle cursor-pointer group ${
                i === 2 ? "md:col-span-2 mx-auto max-w-md" : ""
              }`}
            >
              <h3 className="font-semibold group-hover:text-cyan-400 transition-colors">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-white/60">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}