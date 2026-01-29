"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Github, Chrome } from "lucide-react";

type Star = {
  top: string;
  left: string;
  size: number;
  duration: number;
  delay: number;
};

export default function Login() {
  const [mounted, setMounted] = useState(false);
  const [password, setPassword] = useState("");
  const [isMobile, setIsMobile] = useState(false);

  const stars = useMemo<Star[]>(() => {
    const count = isMobile ? 35 : 70;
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

  const strength =
    password.length > 10 ? "Strong" : password.length > 5 ? "Medium" : "Weak";

  return (
    <section className="relative min-h-screen bg-[#010205] overflow-hidden px-6 text-white">
      {/* 🌌 background glow */}
      <div className="absolute inset-0">
        <div className="absolute left-[-10%] h-full w-[45%] bg-purple-600/30 blur-[220px]" />
        <div className="absolute right-[-10%] h-full w-[45%] bg-cyan-500/30 blur-[220px]" />
      </div>

      {/* ⭐ stars */}
      <div className="absolute inset-0 pointer-events-none">
        {mounted &&
          stars.map((s, i) => (
            <motion.span
              key={i}
              animate={{ opacity: [0.3, 1, 0.4] }}
              transition={{
                duration: s.duration,
                delay: s.delay,
                repeat: Infinity,
              }}
              className="absolute rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]"
              style={{
                width: s.size,
                height: s.size,
                top: s.top,
                left: s.left,
              }}
            />
          ))}
      </div>

      {/* ✅ FIXED SPACING (THIS IS THE MAIN CHANGE) */}
      <div className="relative z-10 flex min-h-screen justify-center pt-40 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-md rounded-3xl border border-cyan-400/40 bg-white/5 backdrop-blur-xl p-10
          shadow-[0_0_120px_rgba(34,211,238,0.45)]"
        >
          <h1 className="text-center text-3xl font-black">
            Welcome Back
          </h1>
          <p className="text-center text-white/60 mt-2">
            Login to your NexaAI account
          </p>

          <form className="mt-10 space-y-6">
            {/* email */}
            <div className="relative">
              <input
                required
                type="email"
                className="peer w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-cyan-400"
              />
              <label className="absolute left-5 top-4 text-white/50 transition-all
                peer-focus:-top-2 peer-focus:text-xs peer-focus:text-cyan-400
                peer-valid:-top-2 peer-valid:text-xs">
                Email
              </label>
            </div>

            {/* password */}
            <div className="relative">
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="peer w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 outline-none focus:border-cyan-400"
              />
              <label className="absolute left-5 top-4 text-white/50 transition-all
                peer-focus:-top-2 peer-focus:text-xs peer-focus:text-cyan-400
                peer-valid:-top-2 peer-valid:text-xs">
                Password
              </label>

              <p className="mt-2 text-xs text-white/60">
                Strength:{" "}
                <span
                  className={
                    strength === "Strong"
                      ? "text-green-400"
                      : strength === "Medium"
                      ? "text-yellow-400"
                      : "text-red-400"
                  }
                >
                  {strength}
                </span>
              </p>
            </div>

            <button className="w-full py-4 rounded-full bg-linear-to-r from-cyan-400 to-purple-500 font-bold text-black hover:scale-105 transition
              shadow-[0_0_40px_rgba(34,211,238,0.8)]">
              Login
            </button>
          </form>

          {/* social login */}
          <div className="mt-8 space-y-3">
            <button className="w-full flex items-center justify-center gap-3 rounded-full border border-white/20 py-3 hover:bg-white/10 transition">
              <Chrome size={18} /> Continue with Google
            </button>
            <button className="w-full flex items-center justify-center gap-3 rounded-full border border-white/20 py-3 hover:bg-white/10 transition">
              <Github size={18} /> Continue with GitHub
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
