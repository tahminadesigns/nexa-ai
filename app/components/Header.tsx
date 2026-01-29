"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 z-50 w-full">
      <div className="mx-auto max-w-7xl px-6 pt-8">
        <div className="flex items-center justify-between">

          {/* LOGO AS THE HOME BUTTON */}
          {/* এই লিঙ্কের ভেতরে লোগো এবং নাম দুইটাই আছে, তাই পুরোটাতে ক্লিক করলে হোম পেজে যাবে */}
          <Link href="/" className="flex items-center gap-3 group">
            <Image
              src="/logo.png"
              alt="NexaAI"
              width={82}
              height={82}
            
              className="w-auto h-auto drop-shadow-[0_0_14px_rgba(0,255,255,0.7)] transition group-hover:scale-110"
loading="eager"
            />
            <span className="text-xl font-semibold tracking-wide bg-linear-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              NexaAI
            </span>
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex gap-12 text-sm text-white/70">
            {["Features", "Pricing", "Testimonials"].map((item) => (
              
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                className="group relative font-medium"
              >
                <span className="transition group-hover:text-cyan-300">
                  {item}
                </span>


                {/* LUXURY GLOW UNDERLINE */}
                <span className="absolute -bottom-2 left-1/2 h-0.5 w-0 -translate-x-1/2 bg-linear-to-r from-cyan-400 to-purple-500 transition-all duration-500 group-hover:w-full group-hover:shadow-[0_0_12px_rgba(0,255,255,0.9)]" />
              </Link>
            ))}
          </nav>

          {/* ACTIONS */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/login"
              className="text-sm text-white/60 hover:text-cyan-300 transition"
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="rounded-full border border-cyan-400/40 px-6 py-2 text-sm font-medium text-cyan-300 shadow-[0_0_30px_rgba(0,255,255,0.35)] hover:bg-cyan-400/10 hover:scale-105 transition"
            >
              Sign Up
            </Link>
          </div>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-cyan-300"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {/* MOBILE MENU */}
        {open && (
          <div className="mt-6 rounded-2xl bg-black/70 backdrop-blur-xl p-6 text-white/80 shadow-[0_0_40px_rgba(0,255,255,0.3)] md:hidden">
            <div className="flex flex-col gap-5">
              <Link href="/features" onClick={() => setOpen(false)}>Features</Link>
              <Link href="/pricing" onClick={() => setOpen(false)}>Pricing</Link>
              <Link href="/testimonials" onClick={() => setOpen(false)}>Testimonials</Link>
              <hr className="border-white/10" />
              <Link href="/login" onClick={() => setOpen(false)}>Login</Link>
              <Link
                href="/signup"
                onClick={() => setOpen(false)}
                className="rounded-full bg-linear-to-r from-cyan-400 to-purple-500 py-2 text-center text-black"
              >
                Sign Up
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}