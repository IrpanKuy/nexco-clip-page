"use client";

import { motion } from "framer-motion";
import { CheckCircle2, XCircle } from "lucide-react";

const MANUAL_PROBLEMS = [
  "Harus menonton ulang video berjam-jam hanya untuk mencari beberapa momen menarik.",
  "Memotong video, mengatur posisi wajah, dan menyesuaikan layar vertikal satu per satu secara manual.",
  "Mengetik subtitle kata demi kata yang melelahkan dan memakan banyak waktu.",
  "Membutuhkan keahlian aplikasi editing yang rumit hanya untuk membuat beberapa klip harian.",
];

const NEXCO_SOLUTIONS = [
  {
    title: "Momen Menarik Dicari Otomatis:",
    desc: "Cukup masukkan video panjang, AI langsung menemukan bagian terbaik untuk dijadikan klip.",
  },
  {
    title: "Layout Langsung Rapi untuk HP:",
    desc: "Format video otomatis menyesuaikan tampilan vertikal yang nyaman ditonton di TikTok, Reels, dan Shorts.",
  },
  {
    title: "Subtitle & Judul Hook Otomatis:",
    desc: "Teks subtitle dan judul pembuka langsung dibuat tanpa perlu mengetik manual.",
  },
  {
    title: "Mudah Dipakai di HP & PC:",
    desc: "Siapa saja bisa langsung pakai tanpa ribet, cukup sekali bayar untuk akses selamanya.",
  },
];

export function ProblemSolutionSection() {
  return (
    <section className="border-t border-[#1E1E24] bg-[#09090B] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FF8A1F]">
            Bandingkan Sendiri
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F4F4F5] sm:text-4xl">
            Edit Klip Manual vs Pakai Nexco Clip
          </h2>
          <p className="mt-4 text-base text-[#A1A1AA]">
            Hemat waktu berjam-jam. Lihat perbedaan membuat klip secara manual dibanding otomatis menggunakan Nexco Clip.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left Card: Clip Manual */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl border border-red-900/40 bg-[#121216]/80 p-6 sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between">
              <span className="rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 font-mono text-xs font-semibold text-red-400">
                CLIP MANUAL
              </span>
              <span className="font-mono text-xs text-red-400/80">Lama &amp; Melelahkan</span>
            </div>

            <ul className="space-y-4">
              {MANUAL_PROBLEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-red-950/50 bg-[#09090B]/70 p-4"
                >
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                  <span className="text-sm leading-relaxed text-zinc-300">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Card: Pakai Nexco Clip */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="relative rounded-2xl border border-[#FF6B00]/65 bg-[#121216] p-6 shadow-[0_0_50px_rgba(255,107,0,0.12)] sm:p-8"
          >
            <div className="mb-6 flex items-center justify-between">
              <span className="rounded-full border border-[#FF6B00]/40 bg-[#FF6B00]/15 px-3 py-1 font-mono text-xs font-bold text-[#FF8A1F]">
                PAKAI NEXCO CLIP
              </span>
              <span className="font-mono text-xs font-semibold text-emerald-400">
                Cepat &amp; Praktis
              </span>
            </div>

            <ul className="space-y-4">
              {NEXCO_SOLUTIONS.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3 rounded-xl border border-[#1E1E24] bg-[#09090B] p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B00]" />
                  <p className="text-sm leading-relaxed text-[#A1A1AA]">
                    <strong className="text-[#F4F4F5]">{item.title}</strong> {item.desc}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
