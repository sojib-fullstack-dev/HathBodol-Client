"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Leaf, Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative isolate min-h-[600px] overflow-hidden bg-[#173529] text-white sm:min-h-[660px]">
      <div
        role="img"
        aria-label="A masonry collage of pre-loved marketplace goods including electronics, fashion, furniture, books, and vehicles"
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/hero-bg.jpg')",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(18,43,32,0.52)_0%,rgba(18,43,32,0.34)_38%,rgba(18,43,32,0.12)_72%,rgba(18,43,32,0.06)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-32 top-8 -z-10 size-96 rounded-full bg-[#f3a75c]/15 blur-3xl"
      />

      <div className="mx-auto flex min-h-[600px] max-w-7xl items-center px-5 py-20 sm:min-h-[660px] sm:px-6 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative z-10 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#122b20]/60 px-3.5 py-2 text-xs font-semibold tracking-wide text-[#ffe0b6] shadow-sm backdrop-blur-md">
            <Leaf aria-hidden="true" size={15} />
            THE MARKETPLACE FOR PRE-LOVED GOODS
          </div>
          <h1 className="mt-7 text-[clamp(3.35rem,7.3vw,6.1rem)] font-semibold leading-[0.98] tracking-[-0.075em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.65)]">
            Buy &amp; sell.
            <br />
            <span className="font-serif font-medium italic text-[#ffc17f]">Pre-loved finds.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-white/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.7)] sm:text-lg sm:leading-8">
            Shop second-hand furniture, electronics, fashion, books, and more—or sell the
            things you no longer need. Find your next great deal on HathBodol.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/register?role=seller"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f3a75c] px-6 py-3.5 text-sm font-semibold text-[#23372b] shadow-md transition hover:-translate-y-0.5 hover:bg-[#ffc17f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc17f]"
            >
              Start selling <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
            <Link
              href="/browse"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/45 bg-[#122b20]/50 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-[#122b20]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore listings <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
          <div className="mt-9 inline-flex items-center gap-3 rounded-full border border-white/20 bg-[#122b20]/55 py-2 pl-2 pr-4 text-sm text-white/90 backdrop-blur-md">
            <span className="grid size-9 place-items-center rounded-full bg-[#d6f0bb] text-[#27553b]">
              <Sparkles aria-hidden="true" size={17} />
            </span>
            <span>
              <strong className="font-semibold text-white">Good finds.</strong>{" "}
              Great second lives.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
