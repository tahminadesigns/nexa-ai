"use client";

import Image from "next/image";

export default function BentoGrid() {
  return (
    <section className="relative mt-32 px-6">
      {/* 🌌 Section ambient glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.12),transparent_70%)]" />

      <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* 🔮 BIG CARD — Neural Network */}
        <div
          className="
            relative md:col-span-2 overflow-hidden rounded-3xl
            bg-white/3 backdrop-blur-2xl
            border border-white/10
            hover:border-cyan-500/50
            transition-all duration-500
            group
          "
        >
          {/* inner glow */}
          <div className="absolute -top-24 -left-24 h-72 w-72 bg-cyan-500/20 blur-[120px]" />
          <div className="absolute bottom-0 right-0 h-72 w-72 bg-purple-500/20 blur-[120px]" />

          {/* content */}
          <div className="relative z-10 p-10">
            <h3 className="text-3xl font-semibold text-white">
              Neural Network Integration
            </h3>
            <p className="mt-3 max-w-md text-white/50">
              Deep-learning powered architecture that continuously evolves with your data.
            </p>
          </div>

          {/* floating image */}
          <Image
            src="/images/brain.png"
            alt="AI Brain"
            width={420}
            height={420}
            className="
              absolute bottom-0 right-6
              drop-shadow-[0_0_40px_rgba(56,189,248,0.6)]
              animate-pulse
              group-hover:scale-105
              transition
              w-auto h-auto
            "
          />
        </div>

        {/* 🔐 CARD — Security */}
        <div
          className="
            relative overflow-hidden rounded-3xl
            bg-white/3 backdrop-blur-2xl
            border border-white/10
            hover:border-purple-500/50
            transition-all duration-500
            group
          "
        >
          <div className="absolute top-0 right-0 h-56 w-56 bg-purple-500/20 blur-[120px]" />

          <div className="relative z-10 p-8">
            <h4 className="text-xl font-semibold text-white">
              Military Grade Security
            </h4>
            <p className="mt-2 text-white/50 text-sm">
              End-to-end encryption with zero-trust infrastructure.
            </p>
          </div>

          <Image
            src="/images/lock.png"
            alt="Security"
            width={220}
            height={220}
            className="
              absolute bottom-4 right-4
              drop-shadow-[0_0_30px_rgba(168,85,247,0.7)]
              animate-pulse
              group-hover:scale-105
              transition
              w-auto h-auto
            "
          />
        </div>

        {/* 🌍 CARD — Global */}
        <div
          className="
            relative overflow-hidden rounded-3xl
            bg-white/3 backdrop-blur-2xl
            border border-white/10
            hover:border-cyan-500/50
            transition-all duration-500
            group
          "
        >
          <div className="absolute bottom-0 left-0 h-56 w-56 bg-cyan-500/20 blur-[120px]" />

          <div className="relative z-10 p-8">
            <h4 className="text-xl font-semibold text-white">
              Global Low Latency
            </h4>
            <p className="mt-2 text-white/50 text-sm">
              Worldwide edge deployment for real-time AI responses.
            </p>
          </div>

          <Image
            src="/images/map.png"
            alt="Global Map"
            width={240}
            height={240}
            className="
              absolute bottom-4 right-4
              drop-shadow-[0_0_30px_rgba(56,189,248,0.7)]
              animate-pulse
              group-hover:scale-105
              transition
              w-auto h-auto
            "
          />
        </div>
      </div>
    </section>
  );
}
