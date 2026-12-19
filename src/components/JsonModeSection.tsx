"use client";

import { motion } from "framer-motion";

export function JsonModeSection() {
  return (
    <section
      id="mode-json"
      className="relative overflow-x-clip border-t border-[#1E1E24] bg-[#09090B] py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 h-[380px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6B00]/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Judul & Deskripsi */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs font-bold text-emerald-400">
            FITUR MODE JSON
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#F4F4F5] sm:text-4xl">
            Buat Klip Gratis Tanpa API Key
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            Minta klip dari Gemini web, dan kamu akan diberi file yang berisi rentang klip untuk diproses di Nexco Clip.
          </p>
        </div>

        {/* Foto Asli dari App */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mt-10 overflow-hidden rounded-2xl border border-[#1E1E24] bg-[#121216] p-2.5 shadow-[0_24px_80px_rgba(0,0,0,0.7)] sm:rounded-3xl sm:p-4"
        >
          <div className="overflow-hidden rounded-xl border border-[#1E1E24] bg-[#09090B] sm:rounded-2xl">
            <img
              src="/images/buat-klip-mode-json.png"
              alt="Tampilan asli fitur Mode JSON di aplikasi Nexco Clip"
              className="h-auto w-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
