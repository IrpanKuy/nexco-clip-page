"use client";

import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const INCLUDED_BENEFITS = [
  "Akses aplikasi di PC Windows maupun HP Android dalam satu paket.",
  "Bebas biaya langganan bulanan — cukup bayar sekali untuk pakai selamanya.",
  "Otomatis mencari momen menarik dan memotongnya menjadi klip siap upload.",
  "Sudah dilengkapi Auto Subtitle, Face Tracker, Auto Split Streamer, dan Editor.",
  "Bisa membuat klip secara gratis tanpa API Key lewat fitur Mode JSON.",
  "Gratis pembaruan aplikasi dan bantuan panduan pemasangan lewat WhatsApp.",
];

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="relative overflow-x-clip border-t border-[#1E1E24] bg-[#09090B] py-20 sm:py-24"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF6B00]/12 blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Main Pricing Heading */}
        <div className="text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FF8A1F]">
            Penawaran Spesial
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F4F4F5] sm:text-4xl">
            Sekali Bayar, Pakai Selamanya di HP &amp; PC
          </h2>
          <p className="mt-3 text-base text-[#A1A1AA]">
            Tidak perlu pusing memikirkan tagihan bulanan. Langsung dapatkan semua fitur lengkapnya dalam satu akses.
          </p>
        </div>

        {/* Single Centered Pricing Card */}
        <div className="mx-auto mt-10 max-w-xl rounded-3xl border-2 border-[#FF6B00] bg-[#121216] p-6 shadow-[0_0_70px_rgba(255,107,0,0.2)] sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6B00] px-3.5 py-1 font-mono text-xs font-extrabold uppercase text-black">
              <Sparkles className="h-3.5 w-3.5" />
              Akses Selamanya
            </span>
            <span className="font-mono text-xs font-semibold text-emerald-400">
              Tanpa Biaya Bulanan
            </span>
          </div>

          <h3 className="mt-5 font-display text-2xl font-extrabold text-[#F4F4F5] sm:text-3xl">
            Nexco Clip — Paket Lengkap
          </h3>

          {/* Price Block */}
          <div className="mt-5 rounded-2xl border border-[#1E1E24] bg-[#09090B] p-5">
            <p className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
              Harga Promo
            </p>
            <div className="mt-1.5 flex flex-wrap items-baseline gap-3">
              <span className="font-display text-4xl font-extrabold text-[#FF8A1F] sm:text-5xl">
                {siteConfig.promoPrice}
              </span>
              <span className="text-sm text-[#A1A1AA]">
                Sekali bayar untuk selamanya
              </span>
            </div>
          </div>

          {/* Benefit Checklist */}
          <div className="mt-7">
            <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
              Manfaat yang Kamu Dapatkan:
            </p>
            <ul className="space-y-3.5">
              {INCLUDED_BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF6B00]" />
                  <p className="text-sm leading-relaxed text-[#F4F4F5]">
                    {benefit}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Checkout CTA */}
          <div className="mt-8 space-y-4">
            <a
              href={siteConfig.lynkIdUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FF6B00] px-6 py-4 text-base font-extrabold text-black shadow-[0_0_32px_rgba(255,107,0,0.45)] transition-all hover:scale-[1.01] hover:bg-[#FF8A1F]"
            >
              Dapatkan Akses Sekarang
              <ArrowRight className="h-5 w-5" />
            </a>

            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#1E1E24] bg-[#09090B] px-5 py-3 text-sm font-medium text-[#A1A1AA] transition-colors hover:border-emerald-500/40 hover:text-[#F4F4F5]"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              Masih ada pertanyaan? Hubungi via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
