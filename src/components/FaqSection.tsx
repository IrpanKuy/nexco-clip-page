"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Apakah benar bisa membuat klip tanpa harus bayar API key?",
    a: "Ya, Nexco Clip memiliki Mode JSON. Kamu cukup meminta daftar klip dari Gemini web secara gratis, lalu file tersebut langsung diproses di Nexco Clip menjadi video klip.",
  },
  {
    q: "Apakah benar cukup bayar sekali saja?",
    a: "Benar. Sekali beli, kamu sudah mendapatkan akses penuh aplikasi untuk digunakan di PC Windows maupun HP Android tanpa biaya langganan bulanan lagi.",
  },
  {
    q: "Bagaimana jika hasil klip dari AI ada yang kurang sesuai?",
    a: "Kamu bisa langsung menekan tombol Edit untuk menyesuaikan ulang potongan durasi, posisi wajah, judul, maupun subtitle sesuai seleramu.",
  },
  {
    q: "Apakah mendukung video berbahasa Indonesia?",
    a: "Ya, Nexco Clip mendukung penuh video berbahasa Indonesia, termasuk pembuatan subtitle otomatis yang juga bisa kamu rapikan lagi jika diperlukan.",
  },
  {
    q: "Bagaimana cara mendapatkan aplikasinya setelah membeli?",
    a: "Setelah pembayaran selesai melalui Lynk.id, link download aplikasi untuk PC dan HP langsung tersedia, lengkap dengan bantuan panduan lewat WhatsApp bila dibutuhkan.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-t border-[#1E1E24] bg-[#09090B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FF8A1F]">
            FAQ
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F4F4F5] sm:text-4xl">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="mt-3 text-base text-[#A1A1AA]">
            Masih ragu soal Mode JSON gratis, lisensi lifetime, atau cara download? Cek jawabannya di sini.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-[#FF6B00]/60 bg-[#121216]"
                    : "border-[#1E1E24] bg-[#121216]/70 hover:border-zinc-700"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="font-display text-sm font-bold text-[#F4F4F5] sm:text-base">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#FF8A1F] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#1E1E24]/80 px-5 pt-3 pb-5 text-sm leading-relaxed text-[#A1A1AA] sm:px-6">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
