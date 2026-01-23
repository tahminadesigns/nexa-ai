"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [stars, setStars] = useState<number[]>([]);

  useEffect(() => {
    setStars(Array.from({ length: 18 }, (_, i) => i));
  }, []);

  return (
    <footer className="relative mt-40 overflow-hidden px-6">
      {/* ✨ subtle star particles */}
      {stars.map((i) => (
        <span
          key={i}
          className="absolute h-0.5 w-0.5 rounded-full bg-white/70 animate-pulse"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${i * 0.4}s`,
          }}
        />
      ))}

      {/* ambient neon glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/4 h-105 w-105 rounded-full bg-cyan-400/20 blur-[160px]" />
        <div className="absolute bottom-0 right-1/4 h-90 w-90 rounded-full bg-purple-500/20 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl rounded-3xl bg-white/3 backdrop-blur-2xl border border-white/10 px-8 py-16">
        {/* grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-14">
          {/* brand */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-semibold bg-linear-to-r from-cyan-300 via-white to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(56,189,248,0.6)]">
              Midnight AI
            </h3>

            <p className="mt-4 max-w-md text-white/50">
              Enterprise-grade AI infrastructure with ultra-low latency,
              military-grade security, and diamond-grade design.
            </p>

            {/* ✉️ Newsletter */}
            <div className="mt-8 flex w-full max-w-md gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="
                  w-full rounded-full px-5 py-3
                  bg-white/5
                  border border-white/10
                  text-white placeholder:text-white/40
                  backdrop-blur-xl
                  focus:outline-none focus:border-cyan-400/60
                "
              />
              <button
                className="
                  shrink-0 rounded-full px-6
                  bg-linear-to-r from-cyan-400 to-purple-500
                  text-black font-medium
                  shadow-[0_0_30px_rgba(56,189,248,0.6)]
                  hover:scale-105 transition
                "
              >
                Join
              </button>
            </div>
          </div>

          {/* links */}
          <div>
            <p className="mb-4 text-sm font-medium text-white/70">
              Product
            </p>
            <ul className="space-y-3 text-white/50">
              <li><Link href="#" className="hover:text-cyan-300 transition">Features</Link></li>
              <li><Link href="#" className="hover:text-cyan-300 transition">Pricing</Link></li>
              <li><Link href="#" className="hover:text-cyan-300 transition">Security</Link></li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-sm font-medium text-white/70">
              Company
            </p>
            <ul className="space-y-3 text-white/50">
              <li><Link href="#" className="hover:text-purple-300 transition">About</Link></li>
              <li><Link href="#" className="hover:text-purple-300 transition">Careers</Link></li>
              <li><Link href="#" className="hover:text-purple-300 transition">Contact</Link></li>
            </ul>
          </div>
        </div>

        {/* divider */}
        <div className="my-12 h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />

        {/* bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/40">
          <p>© {new Date().getFullYear()} Midnight AI. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-cyan-300 transition">Privacy</Link>
            <Link href="#" className="hover:text-cyan-300 transition">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
