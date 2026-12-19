"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Gamepad2, Mic, Volume2, VolumeX } from "lucide-react";
import { AutoPlayVideo } from "./AutoPlayVideo";

const SHOWCASE_TABS = [
  {
    id: "podcast" as const,
    tabLabel: "Podcast Style",
    icon: Mic,
    title: "Hasil Klip Podcast Style",
    description:
      "Fokus otomatis mengarah ke pembicara yang sedang berbicara, lengkap dengan judul pembuka dan subtitle agar nyaman ditonton di HP.",
    video: "/videos/showcase-podcast-after.mp4",
  },
  {
    id: "streamer" as const,
    tabLabel: "Streamer Style",
    icon: Gamepad2,
    title: "Hasil Klip Streamer Style",
    description:
      "Kamera wajah dan layar permainan dipisah rapi secara otomatis dalam tampilan vertikal sehingga keduanya tetap jelas terlihat.",
    video: "/videos/showcase-streamer-after.mp4",
  },
];

export function ShowcaseSection() {
  const [unmutedTab, setUnmutedTab] = useState<"podcast" | "streamer" | null>(
    null
  );

  const toggleSound = (id: "podcast" | "streamer") => {
    setUnmutedTab((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="showcase"
      className="border-t border-[#1E1E24] bg-[#0B0B0E] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FF8A1F]">
            Contoh Hasil Klip
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F4F4F5] sm:text-4xl">
            Lihat Langsung Hasil Klip Vertikalnya
          </h2>
          <p className="mt-4 text-base text-[#A1A1AA]">
            Siap upload langsung ke TikTok, Instagram Reels, dan YouTube Shorts.
          </p>
        </div>

        {/* 2 Vertical Showcase Tabs: Podcast Style (Top) & Streamer Style (Bottom) */}
        <div className="mt-12 space-y-8">
          {SHOWCASE_TABS.map((item) => {
            const Icon = item.icon;
            const isMuted = unmutedTab !== item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45 }}
                className="rounded-3xl border border-[#1E1E24] bg-[#121216] p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
                  {/* Left: Tab Info & Sound Button */}
                  <div className="text-center md:col-span-6 md:text-left">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF6B00]/35 bg-[#FF6B00]/15 px-3.5 py-1 font-mono text-xs font-bold text-[#FF8A1F]">
                      <Icon className="h-3.5 w-3.5" />
                      {item.tabLabel}
                    </span>

                    <h3 className="mt-4 font-display text-2xl font-extrabold text-[#F4F4F5] sm:text-3xl">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                      {item.description}
                    </p>

                    <div className="mt-6 flex justify-center md:justify-start">
                      <button
                        type="button"
                        onClick={() => toggleSound(item.id)}
                        className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all ${
                          isMuted
                            ? "border-[#1E1E24] bg-[#09090B] text-[#F4F4F5] hover:border-[#FF6B00]/50"
                            : "border-[#FF6B00] bg-[#FF6B00]/15 text-[#FF8A1F]"
                        }`}
                      >
                        {isMuted ? (
                          <>
                            <VolumeX className="h-4 w-4 text-[#A1A1AA]" />
                            Aktifkan Suara
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-4 w-4 text-[#FF8A1F]" />
                            Matikan Suara
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Right: Vertical 9:16 Video Only */}
                  <div className="flex justify-center md:col-span-6">
                    <div className="w-full max-w-[270px] overflow-hidden rounded-[26px] border-2 border-[#FF6B00]/65 bg-black shadow-[0_0_40px_rgba(255,107,0,0.18)] sm:max-w-[290px]">
                      <AutoPlayVideo
                        src={item.video}
                        muted={isMuted}
                        aspectClass="aspect-[9/16]"
                        className="object-cover"
                        ariaLabel={`${item.title} video vertikal`}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
