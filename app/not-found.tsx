"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Home } from "lucide-react";

const SECTION_TAG_CLASS =
  "inline-flex items-center border border-l-[4px] px-4 py-2 text-[12px] font-bold uppercase tracking-[0.12em] shadow-none";
const SECTION_TAG_STYLE: React.CSSProperties = {
  backgroundColor: "#000000",
  borderColor: "#000000",
  borderLeftColor: "#e30e04",
  color: "#ffffff",
};

export default function NotFound() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#000000] text-[#ffffff] flex items-center pt-28 pb-24">
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden select-none z-10"
        aria-hidden="true"
      >
        <div className="h-full mx-auto max-w-[1440px] relative px-6 md:px-16">
          <div
            className="absolute left-6 md:left-16 top-0 bottom-0 w-[1px]"
            style={{ backgroundColor: "#393939" }}
          />
          <div
            className="absolute right-6 md:right-16 top-0 bottom-0 w-[1px]"
            style={{ backgroundColor: "#393939" }}
          />
        </div>
      </div>

      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-6 md:px-16">
        <div className="max-w-3xl">
          <div className={SECTION_TAG_CLASS} style={SECTION_TAG_STYLE}>
            <span>ERROR 404</span>
          </div>

          <h1 className="mt-6 font-['Kontora',sans-serif] text-[clamp(2.75rem,8vw,5.5rem)] font-bold uppercase leading-[0.92] tracking-[-0.055em] text-[#ffffff]">
            <span>PAGE NOT </span>
            <span className="text-[#e30e04]">FOUND.</span>
          </h1>

          <div
            aria-hidden="true"
            className="mt-6 h-[3px] w-28 bg-[#e30e04] md:w-40"
          />

          <p className="mt-8 max-w-xl text-base leading-relaxed text-[#ffffff]/75 md:text-lg font-light">
            The speaker profile or page you are looking for is no longer available or has been moved. Return to the home page or explore our curated global speaker portfolio.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex rounded-full border p-1"
              style={{ borderColor: "rgba(255, 255, 255, 0.18)" }}
            >
              <Link
                href="/"
                className="flex flex-1 items-center justify-center gap-3 rounded-full bg-[#000000] px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.1em] text-white hover:bg-[#e30e04] transition-colors"
              >
                <Home size={16} />
                <span>Back to Home</span>
                <ArrowRight size={16} />
              </Link>
            </motion.div>

            <Link
              href="/find-a-speaker"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 hover:border-white/50 backdrop-blur-sm px-6 py-3.5 text-[12px] font-bold uppercase tracking-[0.1em] text-white transition-colors"
            >
              <span>Explore Speakers</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
