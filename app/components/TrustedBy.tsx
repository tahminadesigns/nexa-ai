"use client";

import { useEffect, useRef } from "react";

const logos = [
  "AETHER",
  "AFIRA",
  "VERTEX",
  "QUANTUM",
  "CYBERDYNE",
  "NOVA",
  "SYNTHETECH",
  "NOVA",
];

export default function TrustedBy() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && el.classList.add("opacity-100", "translate-y-0"),
      { threshold: 0.3 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative mt-32 px-6 opacity-0 translate-y-14 transition-all duration-1000 overflow-hidden bg-[#05060f]" // ব্যাকগ্রাউন্ড কালার নিশ্চিত করা হলো
    >
      {/* 🌌 Background depth with more luxury glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.15),transparent_60%)]" />

      {/* ✨ Top divider - sharper and brighter */}
      <div className="mx-auto mb-12 h-px max-w-6xl bg-linear-to-r from-transparent via-cyan-300/60 to-transparent drop-shadow-[0_0_10px_rgba(0,255,255,0.5)]" />

      {/* 🔤 Title - More premium look */}
      <p className="mb-20 text-center text-xs font-medium tracking-[0.4em] text-cyan-100/70 uppercase">
        TRUSTED BY GLOBAL INNOVATORS
      </p>

      {/* 💠 Random diamond shining lines (Ultimate Shine) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Top-left wave */}
        <svg className="absolute left-[-10%] top-[30%] w-[40%] opacity-60 blur-[1px] animate-pulse" viewBox="0 0 400 100" fill="none">
          <path d="M0 50 Q 100 0, 200 50 T 400 50" stroke="url(#grad1)" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(0,255,255,0.8)]" />
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Right side sharp line */}
        <span className="absolute right-[15%] top-[40%] h-[1.5px] w-48 -rotate-12 bg-linear-to-r from-transparent via-purple-400 to-transparent blur-[0.5px] opacity-70 animate-pulse delay-300 drop-shadow-[0_0_10px_rgba(168,85,247,0.9)]" />
        
        {/* Bottom-center curve */}
        <svg className="absolute left-[35%] bottom-[25%] w-[30%] opacity-50 blur-[1px] animate-pulse delay-700" viewBox="0 0 300 50" fill="none">
          <path d="M0 25 Q 75 0, 150 25 T 300 25" stroke="url(#grad2)" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
          <defs>
            <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="transparent" />
              <stop offset="50%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 💎 Logo cloud (ULTIMATE DIAMOND SHINE EFFECT) */}
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-x-16 gap-y-12 md:grid-cols-4 place-items-center relative z-10">
        {logos.map((logo, i) => (
          <span
            key={i}
            className="
              relative text-xl font-bold tracking-widest
              bg-clip-text text-transparent
              bg-linear-to-b from-white via-cyan-200 to-cyan-400
              opacity-80
              transition-all duration-500
              hover:opacity-100 hover:scale-110
              hover:drop-shadow-[0_0_45px_rgba(56,189,248,1)]
              drop-shadow-[0_0_25px_rgba(56,189,248,0.7)]
              [text-shadow:0_0_15px_rgba(255,255,255,0.6),0_0_30px_rgba(0,255,255,0.4)]
              cursor-default
            "
          >
            {logo}
            {/* Extra sparkle on hover */}
            <span className="absolute -inset-2 bg-cyan-400/0 transition-all duration-500 group-hover:bg-cyan-400/5 blur-xl rounded-full -z-10"></span>
          </span>
        ))}
      </div>

      {/* ✨ Floating diamond sparkles - Sharper */}
      <div className="pointer-events-none absolute inset-0">
        <span className="absolute left-[22%] top-[28%] h-2.5 w-2.5 rotate-45 bg-cyan-100 blur-[1px] opacity-80 animate-pulse drop-shadow-[0_0_10px_rgba(0,255,255,0.9)]" />
        <span className="absolute right-[25%] top-[58%] h-2 w-2 rotate-45 bg-purple-200 blur-[1px] opacity-70 animate-pulse delay-500 drop-shadow-[0_0_10px_rgba(168,85,247,0.9)]" />
        <span className="absolute left-[50%] bottom-[20%] h-3 w-3 rotate-45 bg-cyan-200 blur-[1px] opacity-60 animate-pulse delay-1000 drop-shadow-[0_0_10px_rgba(56,189,248,0.9)]" />
      </div>

      {/* ✨ Bottom divider - brighter */}
      <div className="mx-auto mt-20 h-px max-w-6xl bg-linear-to-r from-transparent via-purple-400/60 to-transparent drop-shadow-[0_0_10px_rgba(168,85,247,0.5)]" />
    </section>
  );
}