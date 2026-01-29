"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

const testimonials = [
  {
    name: "Aiden Cross",
    role: "CTO, Helix Systems",
    comment:
      "NexaAI transformed our decision engine. Precision, elegance, and speed combined.",
  },
  {
    name: "Luna Verne",
    role: "Product Lead, NovaCore",
    comment:
      "Luxury intelligence. It feels alive, responsive, and beautifully engineered.",
  },
  {
    name: "Orion Hale",
    role: "Founder, QuantumOps",
    comment:
      "We scaled faster than ever. NexaAI feels like a strategic partner.",
  },
];

type Star = {
  top: string;
  left: string;
  size: number;
  duration: number;
  delay: number;
};

export default function Testimonials() {
  const [active, setActive] = useState(1);
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  /* ⭐ STARS */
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
    <section className="relative overflow-hidden bg-[#010205] py-32 text-white">
      {/* SMOKE */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-[-10%] top-0 h-full w-[45%] bg-purple-600/30 blur-[220px]" />
        <div className="absolute right-[-10%] top-0 h-full w-[45%] bg-cyan-500/30 blur-[220px]" />
      </div>

      {/* STARS */}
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

      {/* TITLE */}
      <div className="relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl font-black">
          VOICES OF INNOVATION
        </h2>
        <p className="mt-4 text-white/70">
          Trusted by Industry Leaders
        </p>
      </div>

      {/* CARDS (FIXED SPACING) */}
      <div className="relative z-10 mt-32 min-h-105 flex justify-center items-center perspective-distant">
        {testimonials.map((item, i) => {
          const offset = i - active;

          return (
            <motion.div
              key={i}
              animate={{
                x: offset * (isMobile ? 0 : 260),
                scale: offset === 0 ? 1.05 : 0.88,
                rotateY: offset === 0 ? 0 : offset > 0 ? -18 : 18,
                opacity: Math.abs(offset) > 1 ? 0 : 1,
                zIndex: offset === 0 ? 30 : 10,
              }}
              transition={{
                type: "spring",
                stiffness: 120,
                damping: 18,
              }}
              className="absolute"
            >
              <Card data={item} active={offset === 0} />
            </motion.div>
          );
        })}
      </div>

      {/* DOTS */}
      <div className="relative z-10 mt-20 flex justify-center gap-4">
        {testimonials.map((_, i) => (
          <motion.button
            key={i}
            onClick={() => setActive(i)}
            whileHover={{ scale: 1.3 }}
            animate={{
              scale: active === i ? 1.4 : 1,
              boxShadow:
                active === i
                  ? "0 0 18px #22d3ee"
                  : "0 0 0 transparent",
            }}
            className={`h-3 w-3 rounded-full transition
              ${
                active === i
                  ? "bg-cyan-400"
                  : "border border-purple-400"
              }`}
          />
        ))}
      </div>
    </section>
  );
}

/* CARD */
function Card({ data, active }: { data: any; active: boolean }) {
  return (
    <div
      className={`w-[320px] rounded-3xl border
      border-cyan-400/40 bg-white/5 p-8 backdrop-blur-2xl
      shadow-[0_0_90px_rgba(34,211,238,0.45),0_0_160px_rgba(168,85,247,0.35)]
      transition ${
        active ? "" : "hover:scale-95"
      }`}
    >
      <div className="flex justify-center">
        <Image
          src="/images/robot.png"
          alt={data.name}
          width={90}
          height={90}
          className="rounded-full"
        />
      </div>

      <p className="mt-6 text-center text-white/80">
        “{data.comment}”
      </p>

      <div className="mt-6 text-center">
        <p className="font-semibold">{data.name}</p>
        <p className="text-sm text-white/50">{data.role}</p>
      </div>
    </div>
  );
}
