"use client";

import { useEffect, useState } from "react";

function StatItem({
  value,
  label,
  suffix = "",
}: {
  value: number;
  label: string;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const increment = value / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div
      className="
        relative rounded-3xl p-8 text-center
        bg-white/3 backdrop-blur-2xl
        border border-white/10
        hover:border-cyan-400/60
        transition-all duration-500
        group overflow-hidden
      "
    >
      {/* diamond glow background */}
      <div className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition">
        <div className="absolute -top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute top-1/3 left-1/4 h-40 w-40 rounded-full bg-purple-500/20 blur-2xl" />
      </div>

      {/* number */}
      <h3
        className="
          text-4xl md:text-5xl font-semibold
          bg-linear-to-r from-cyan-300 via-white to-purple-400
          bg-clip-text text-transparent
          drop-shadow-[0_0_20px_rgba(56,189,248,0.6)]
          animate-pulse
        "
      >
        {count}
        {suffix}
      </h3>

      {/* label */}
      <p
        className="
          mt-2 text-sm md:text-base
          bg-linear-to-r from-white/80 to-cyan-200
          bg-clip-text text-transparent
          drop-shadow-[0_0_12px_rgba(168,85,247,0.4)]
        "
      >
        {label}
      </p>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="relative mt-32 px-6">
      {/* ambient midnight neon background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.15),transparent_70%)]" />

      <div className="mx-auto max-w-7xl">
        {/* heading */}
        <div className="mb-14 text-center">
          <h2
            className="
              text-3xl md:text-4xl font-semibold
              bg-linear-to-r from-cyan-300 via-white to-purple-400
              bg-clip-text text-transparent
              drop-shadow-[0_0_25px_rgba(56,189,248,0.6)]
            "
          >
            Trusted at Scale
          </h2>
          <p
            className="
              mt-3 max-w-xl mx-auto
              bg-linear-to-r from-white/70 to-cyan-200
              bg-clip-text text-transparent
            "
          >
            Powering next-generation products for teams worldwide.
          </p>
        </div>

        {/* stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatItem value={120} suffix="+" label="Enterprise Clients" />
          <StatItem value={98} suffix="%" label="Uptime Reliability" />
          <StatItem value={40} suffix="ms" label="Avg Response Time" />
          <StatItem value={15} suffix="B+" label="Data Points Processed" />
        </div>
      </div>
    </section>
  );
}
