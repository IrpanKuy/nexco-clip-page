"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Check, Play } from "lucide-react";
import { siteConfig } from "@/config/site";

const ADVANTAGES = [
  "Tanpa Biaya Bulanan",
  "Bisa diakses di HP dan PCmu",
  "Akses Selamanya",
];

export function HeroSection() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const youtubeWatchUrl = `https://www.youtube.com/watch?v=${siteConfig.heroYoutubeId}`;
  const youtubeEmbedUrl = `https://www.youtube.com/embed/${siteConfig.heroYoutubeId}?autoplay=1&rel=0`;
  const youtubeThumbnailUrl = `https://i.ytimg.com/vi/${siteConfig.heroYoutubeId}/maxresdefault.jpg`;

  return (
    <section className="relative overflow-x-clip bg-[#09090B] bg-obsidian-grid pt-12 pb-16 sm:pt-16 lg:pt-20 lg:pb-24">
      {/* Ambient Radial Glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/2 h-[440px] w-[720px] -translate-x-1/2 rounded-full bg-[#FF6B00]/12 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Full-Width Centered Copywriting */}
        <div className="mx-auto max-w-4xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="font-display text-3xl leading-[1.15] font-extrabold tracking-tight text-[#F4F4F5] sm:text-5xl lg:text-[56px]"
          >
            Tools Ai Ubah 1 Video Panjang Jadi{" "}
            <span className="bg-gradient-to-r from-[#FF6B00] to-[#FF8A1F] bg-clip-text text-transparent">
              Klip Tanpa Ribet.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg"
          >
            Potong dan cari momen otomatis konten jadi Klip siap upload{" "}
            <strong className="text-[#F4F4F5]">TikTok, Reels, &amp; Shorts</strong>.
          </motion.p>

          {/* Single Primary Button */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="mt-8 flex justify-center"
          >
            <a
              href="#cara-kerja"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF6B00] px-7 py-3.5 text-sm font-extrabold text-black shadow-[0_0_28px_rgba(255,107,0,0.45)] transition-all hover:scale-[1.02] hover:bg-[#FF8A1F] sm:text-base"
            >
              Lihat Tools
              <ArrowDown className="h-4 w-4 sm:h-5 sm:w-5" />
            </a>
          </motion.div>

          {/* 3 Simple Advantages */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
          >
            {ADVANTAGES.map((item) => (
              <div
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-[#1E1E24] bg-[#121216]/90 px-4 py-2 text-xs font-semibold text-[#F4F4F5] sm:text-sm"
              >
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#FF6B00]/15 text-[#FF8A1F]">
                  <Check className="h-3 w-3 stroke-[2.5]" />
                </span>
                <span>{item}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Wide Clickable YouTube Video Container Below Hero Copywriting */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.26 }}
          className="relative mt-12"
        >
          <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-[#FF6B00]/18 via-transparent to-[#FF8A1F]/12 blur-2xl" />

          <div className="relative overflow-hidden rounded-2xl border border-[#1E1E24] bg-[#121216] p-2 shadow-[0_28px_80px_rgba(0,0,0,0.8)] sm:rounded-3xl sm:p-3">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#1E1E24] bg-black sm:rounded-2xl">
              {isVideoPlaying ? (
                <iframe
                  src={youtubeEmbedUrl}
                  title="Demo Video Nexco Clip"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setIsVideoPlaying(true)}
                  aria-label="Putar video demo YouTube Nexco Clip"
                  className="group relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden bg-[#09090B] text-left"
                >
                  <img
                    src={youtubeThumbnailUrl}
                    alt="Video Demo Nexco Clip"
                    className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/25" />

                  <div className="relative z-10 flex flex-col items-center gap-3 px-4 text-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FF6B00] text-black shadow-[0_0_40px_rgba(255,107,0,0.65)] transition-transform duration-200 group-hover:scale-110 sm:h-20 sm:w-20">
                      <Play className="ml-1 h-7 w-7 fill-black sm:h-8 sm:w-8" />
                    </span>
                    <span className="rounded-full border border-white/15 bg-black/75 px-4 py-1.5 text-xs font-semibold text-[#F4F4F5] backdrop-blur-md sm:text-sm">
                      Klik untuk Tonton Video Demo di YouTube
                    </span>
                  </div>
                </button>
              )}
            </div>

            <div className="mt-2.5 flex items-center justify-between px-2 pb-1 text-xs text-[#A1A1AA]">
              <span>Video Demo Nexco Clip</span>
              <a
                href={youtubeWatchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#FF8A1F] transition-colors hover:underline"
              >
                Buka di YouTube ↗
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
