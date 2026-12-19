"use client";

import { CheckCircle2, KeyRound, ShieldCheck, Wallet } from "lucide-react";

export function ModeTransparencySection() {
  return (
    <section className="border-t border-[#1E1E24] bg-[#09090B] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FF8A1F]">
            Transparansi Total Tanpa Biaya Tersembunyi
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F4F4F5] sm:text-4xl">
            Dua Mode Kerja Fleksibel dalam 1 Lisensi Aplikasi
          </h2>
          <p className="mt-4 text-base text-[#A1A1AA]">
            Pilih gaya kerja yang paling cocok dengan kebutuhan Anda — tanpa markup kredit dari developer.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Opsi A */}
          <div className="rounded-2xl border border-emerald-500/40 bg-[#121216] p-6 sm:p-7">
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                <Wallet className="h-5 w-5" />
              </span>
              <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-bold text-emerald-400">
                OPSI A • RP 0 BIAYA API
              </span>
            </div>
            <h3 className="font-display text-xl font-bold text-[#F4F4F5]">
              Mode JSON (Sepenuhnya Gratis Rp 0)
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
              Pakai <strong className="text-[#F4F4F5]">7 Gemini Keahlian</strong> bawaan atau ChatGPT
              gratis → Copy JSON → Paste ke Nexco Clip → Render sepuasnya tanpa biaya API sedikit pun.
            </p>
          </div>

          {/* Opsi B */}
          <div className="rounded-2xl border border-[#FF6B00]/45 bg-[#121216] p-6 sm:p-7">
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF6B00]/15 text-[#FF8A1F]">
                <KeyRound className="h-5 w-5" />
              </span>
              <span className="rounded-full border border-[#FF6B00]/35 bg-[#FF6B00]/10 px-3 py-1 font-mono text-xs font-bold text-[#FF8A1F]">
                OPSI B • BYOK OTOMATIS
              </span>
            </div>
            <h3 className="font-display text-xl font-bold text-[#F4F4F5]">
              Mode Auto-Clip API (BYOK)
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
              Pakai API Key pribadi (Gemini / Groq Whisper juga menyediakan kuota gratis harian yang sangat lega) →{" "}
              <strong className="text-[#F4F4F5]">1 klik semua otomatis</strong> dari transkripsi hingga skor viralitas.
            </p>
          </div>
        </div>

        {/* Kesimpulan Bar */}
        <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#1E1E24] bg-[#121216] px-6 py-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-6 w-6 shrink-0 text-[#FF6B00]" />
            <p className="text-sm font-medium text-[#F4F4F5]">
              <strong>Kesimpulan:</strong> Kedua mode sudah{" "}
              <span className="text-[#FF8A1F]">termasuk gratis fitur penuhnya</span> dalam 1 lisensi
              aplikasi tanpa markup kredit dari developer!
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-semibold text-emerald-400">
            <CheckCircle2 className="h-4 w-4" />
            100% Transparan
          </span>
        </div>
      </div>
    </section>
  );
}
