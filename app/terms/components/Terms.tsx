"use client";

import { useEffect, useState } from "react";

export default function Terms() {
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
        <div className="absolute top-1/2 left-1/4 h-96 w-96 bg-purple-500/20 blur-[160px]" />
      </div>

      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-white">
          Terms & Conditions
        </h1>
        <p className="mt-6 text-white/60 text-lg">
          Please read our terms carefully. Full details coming soon.
        </p>
      </div>
    </main>
  );
}
