"use client";

import { useEffect, useState } from "react";

export default function About() {
  const [stars, setStars] = useState<number[]>([]);

  useEffect(() => setStars(Array.from({ length: 16 }, (_, i) => i)), []);

  return (
    <main className="relative min-h-screen overflow-hidden px-6 pt-40 bg-black text-white">
      {stars.map((i) => (
        <span
          key={i}
          className="absolute h-0.5 w-0.5 rounded-full bg-white/60 animate-pulse"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${i * 0.6}s`,
          }}
        />
      ))}

      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-1/4 h-96 w-96 bg-cyan-400/20 blur-[160px]" />
      </div>

      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-5xl md:text-6xl font-bold bg-linear-to-r from-purple-400 to-cyan-300 bg-clip-text text-transparent">
          About Nexa AI
        </h1>
        <p className="mt-6 text-white/60 text-lg">
          We design intelligence that feels premium, powerful, and human.
        </p>
      </div>
    </main>
  );
}

