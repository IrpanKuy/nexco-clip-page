"use client";

import { motion } from "framer-motion";
import {
  Captions,
  FileJson2,
  Pencil,
  ScanFace,
  SplitSquareVertical,
} from "lucide-react";

interface FeatureRow {
  id: string;
  badge: string;
  title: string;
  description: string;
  icon: typeof SplitSquareVertical;
  visual: React.ReactNode;
}

function StreamerSplitVisual() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#1E1E24] bg-[#121216] p-2.5 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
      <div className="overflow-hidden rounded-xl border border-[#1E1E24] bg-[#09090B]">
        <img
          src="/images/buat-klip-2d-streamer-3367.png"
          alt="Tampilan Auto Split untuk Klip Streamer di Nexco Clip"
          className="h-auto w-full object-cover"
        />
      </div>
    </div>
  );
}

function FaceTrackerVisual() {
  return (
    <div className="rounded-2xl border border-[#1E1E24] bg-[#121216] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.6)] sm:p-6">
      <div className="mb-4 flex items-center justify-between text-xs">
        <span className="font-semibold text-[#F4F4F5]">Fokus Wajah Otomatis</span>
        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-400">
          Aktif
        </span>
      </div>

      <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl border border-[#1E1E24] bg-gradient-to-br from-zinc-900 via-[#09090B] to-black p-4">
        {/* Background speakers */}
        <div className="flex w-full items-center justify-around opacity-40">
          <div className="h-16 w-16 rounded-full border border-zinc-700 bg-zinc-800/80" />
          <div className="h-16 w-16 rounded-full border border-zinc-700 bg-zinc-800/80" />
        </div>

        {/* Vertical 9:16 active tracking box */}
        <motion.div
          animate={{ x: [-44, 44, -44] }}
          transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
          className="absolute inset-y-3 flex w-28 flex-col items-center justify-between rounded-xl border-2 border-[#FF6B00] bg-[#FF6B00]/10 p-2 shadow-[0_0_28px_rgba(255,107,0,0.28)] sm:w-32"
        >
          <span className="rounded bg-[#FF6B00] px-2 py-0.5 text-[10px] font-bold text-black">
            Pembicara Aktif
          </span>
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#FF6B00]/60 bg-[#09090B]/80">
            <ScanFace className="h-6 w-6 text-[#FF8A1F]" />
          </div>
          <span className="text-[10px] font-medium text-[#F4F4F5]">
            Tengah Layar
          </span>
        </motion.div>
      </div>
    </div>
  );
}

function EditorVisual() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#1E1E24] bg-[#121216] p-2.5 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
      <div className="overflow-hidden rounded-xl border border-[#1E1E24] bg-[#09090B]">
        <img
          src="/images/hero-desktop-editor.png"
          alt="Tampilan Editor Video Nexco Clip"
          className="h-auto w-full object-cover"
        />
      </div>
    </div>
  );
}

function AutoSubtitleVisual() {
  const words = ["AUTO", "SUBTITLE", "LANGSUNG", "RAPI!"];

  return (
    <div className="rounded-2xl border border-[#1E1E24] bg-[#121216] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.6)] sm:p-6">
      <div className="mb-4 flex items-center justify-between text-xs">
        <span className="font-semibold text-[#F4F4F5]">Pratinjau Auto Subtitle</span>
        <span className="rounded-full border border-[#FF6B00]/35 bg-[#FF6B00]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#FF8A1F]">
          Otomatis
        </span>
      </div>

      <div className="flex aspect-[16/10] flex-col items-center justify-between rounded-xl border border-[#1E1E24] bg-gradient-to-b from-zinc-900 via-[#09090B] to-black p-5">
        <div className="w-full space-y-2">
          <div className="h-2 w-2/3 rounded-full bg-zinc-800" />
          <div className="h-2 w-1/2 rounded-full bg-zinc-800/70" />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-[#1E1E24] bg-[#121216]/90 px-4 py-3">
          {words.map((word, idx) => (
            <motion.span
              key={word}
              animate={{
                scale: [1, 1.12, 1],
                backgroundColor: [
                  "rgba(255,107,0,0.12)",
                  "rgba(255,107,0,0.95)",
                  "rgba(255,107,0,0.12)",
                ],
                color: ["#F4F4F5", "#09090B", "#F4F4F5"],
              }}
              transition={{
                repeat: Infinity,
                duration: 2.2,
                delay: idx * 0.4,
              }}
              className="rounded-md px-2.5 py-1 font-display text-xs font-extrabold tracking-wide sm:text-sm"
            >
              {word}
            </motion.span>
          ))}
        </div>

        <p className="text-center text-xs text-[#A1A1AA]">
          Teks mengikuti suara secara otomatis &amp; bisa diedit kapan saja
        </p>
      </div>
    </div>
  );
}

function JsonModeVisual() {
  return (
    <div className="rounded-2xl border border-[#1E1E24] bg-[#121216] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.6)] sm:p-6">
      <div className="mb-4 flex items-center justify-between text-xs">
        <span className="font-semibold text-[#F4F4F5]">Tanpa API Key</span>
        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-400">
          Gratis
        </span>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between rounded-xl border border-[#1E1E24] bg-[#09090B] px-4 py-3">
          <span className="text-xs font-medium text-[#F4F4F5]">
            1. Minta daftar klip di Gemini Web
          </span>
          <span className="text-xs font-semibold text-emerald-400">Gratis</span>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-[#1E1E24] bg-[#09090B] px-4 py-3">
          <span className="text-xs font-medium text-[#F4F4F5]">
            2. Dapat file berisi rentang waktu klip
          </span>
          <span className="text-xs font-semibold text-[#FF8A1F]">Siap Pakai</span>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-[#FF6B00]/45 bg-[#FF6B00]/10 px-4 py-3">
          <span className="text-xs font-semibold text-[#F4F4F5]">
            3. Proses langsung di Nexco Clip
          </span>
          <span className="rounded bg-[#FF6B00] px-2 py-0.5 text-[11px] font-bold text-black">
            Jadi Klip
          </span>
        </div>
      </div>
    </div>
  );
}

const FEATURES: FeatureRow[] = [
  {
    id: "auto-split",
    badge: "Keunggulan 01",
    title: "Auto Split untuk Klip Streamer",
    description:
      "Cocok untuk konten gaming dan live streaming. Aplikasi otomatis memisahkan kamera wajah dan layar game agar tampil rapi dalam format vertikal tanpa saling menutupi.",
    icon: SplitSquareVertical,
    visual: <StreamerSplitVisual />,
  },
  {
    id: "face-tracker",
    badge: "Keunggulan 02",
    title: "Dilengkapi Fitur Face Tracker",
    description:
      "Kamera otomatis mengikuti wajah pembicara yang sedang aktif. Cocok untuk video podcast atau wawancara agar subjek selalu berada di tengah layar.",
    icon: ScanFace,
    visual: <FaceTrackerVisual />,
  },
  {
    id: "editor",
    badge: "Keunggulan 03",
    title: "Dilengkapi Fitur Editor untuk Video yang Tidak Sesuai",
    description:
      "Jika hasil potongan AI masih ada yang kurang pas, kamu bisa langsung memperbaikinya sendiri di editor bawaan—geser durasi, rapikan posisi video, atau ubah teksnya dengan mudah.",
    icon: Pencil,
    visual: <EditorVisual />,
  },
  {
    id: "auto-subtitle",
    badge: "Keunggulan 04",
    title: "Generate Auto Subtitle",
    description:
      "Subtitle otomatis dibuat mengikuti ucapan di dalam video sehingga penonton tetap paham dan betah menonton hingga akhir.",
    icon: Captions,
    visual: <AutoSubtitleVisual />,
  },
  {
    id: "mode-json",
    badge: "Keunggulan 05",
    title: "Dilengkapi Mode JSON untuk Buat Klip Tanpa API Key",
    description:
      "Tidak punya API key? Tidak masalah. Kamu tetap bisa membuat klip secara gratis dengan memanfaatkan Gemini web dan memasukkan hasilnya ke Nexco Clip.",
    icon: FileJson2,
    visual: <JsonModeVisual />,
  },
];

export function FeaturesBentoSection() {
  return (
    <section
      id="fitur"
      className="border-t border-[#1E1E24] bg-[#0B0B0E] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FF8A1F]">
            Keunggulan Nexco Clip
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F4F4F5] sm:text-4xl">
            Semua yang Kamu Butuhkan untuk Bikin Klip Berkualitas
          </h2>
          <p className="mt-4 text-base text-[#A1A1AA]">
            Fitur lengkap yang dirancang supaya proses bikin klip terasa cepat, rapi, dan mudah dipakai siapa saja.
          </p>
        </div>

        {/* Alternating Zig-Zag Rows */}
        <div className="mt-16 space-y-16 lg:space-y-24">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            const visualFirstOnDesktop = index % 2 === 1;

            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45 }}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                {/* Text Column */}
                <div
                  className={`lg:col-span-5 ${
                    visualFirstOnDesktop ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6B00]/30 bg-[#FF6B00]/10 px-3 py-1 font-mono text-xs font-semibold text-[#FF8A1F]">
                    <Icon className="h-3.5 w-3.5" />
                    <span>{feature.badge}</span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-[#F4F4F5] sm:text-3xl">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
                    {feature.description}
                  </p>
                </div>

                {/* Visual Element Column */}
                <div
                  className={`lg:col-span-7 ${
                    visualFirstOnDesktop ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  {feature.visual}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
