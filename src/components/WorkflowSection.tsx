"use client";

import { useEffect, useRef, useState } from "react";
import { WorkflowMotionStage } from "./WorkflowMotionStage";

const STEPS = [
  {
    number: "01",
    title: "Isi Link YouTube dan Atur Gaya",
    copy: "Masukkan link YouTube atau pilih video dari perangkatmu, lalu atur gaya auto subtitle, judul hook, gambar logo, dan layout videonya sesuai keinginan.",
  },
  {
    number: "02",
    title: "Konten Dianalisis AI dan Diberi Hasil Klipnya",
    copy: "Kontenmu akan langsung dianalisis oleh AI untuk menemukan bagian paling menarik dan kamu langsung mendapatkan daftar hasil klipnya.",
  },
  {
    number: "03",
    title: "Tidak Puas dengan Hasil Klip? Edit Videomu Sendiri",
    copy: "Kalau ada potongan atau tampilan yang kurang pas, cukup klik tombol Edit untuk mengatur ulang klip dan videomu sendiri dengan mudah.",
  },
  {
    number: "04",
    title: "Simpan Klip Jika Sudah Cocok",
    copy: "Setelah hasilnya dirasa pas, simpan klip yang kamu pilih ke HP atau PC dan langsung siap upload ke TikTok, Reels, maupun Shorts.",
  },
];

export function WorkflowSection() {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-step-index"));
            if (!Number.isNaN(idx)) {
              setActiveStep(idx);
            }
          }
        });
      },
      {
        rootMargin: "-38% 0px -38% 0px",
        threshold: 0.1,
      }
    );

    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleStepClick = (idx: number) => {
    setActiveStep(idx);
    stepRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <section
      id="cara-kerja"
      className="relative overflow-x-clip border-t border-[#1E1E24] bg-[#09090B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FF8A1F]">
            Alur Penggunaan Sederhana
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#F4F4F5] sm:text-4xl">
            Bagaimana Nexco Clip Bekerja?
          </h2>
          <p className="mt-3 text-base text-[#A1A1AA]">
            Dari video panjang hingga menjadi klip siap upload hanya dalam 4 langkah mudah.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Scroll-Observed Narrative Step Cards */}
          <div className="space-y-6 lg:col-span-5 lg:space-y-10">
            {STEPS.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <div
                  key={step.number}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  data-step-index={idx}
                  className="lg:min-h-[260px] lg:flex lg:flex-col lg:justify-center"
                >
                  <button
                    type="button"
                    onClick={() => handleStepClick(idx)}
                    className={`relative w-full overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 sm:p-6 ${
                      isActive
                        ? "border-[#FF6B00] bg-[#121216] opacity-100 shadow-[0_0_32px_rgba(255,107,0,0.14)]"
                        : "border-[#1E1E24] bg-[#121216]/60 opacity-55 hover:border-zinc-700 hover:opacity-85"
                    }`}
                  >
                    {/* Glowing Left Accent Bar */}
                    <span
                      className={`absolute top-0 bottom-0 left-0 w-1 transition-colors ${
                        isActive ? "bg-[#FF6B00]" : "bg-transparent"
                      }`}
                    />

                    <div className="flex items-start gap-3.5">
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold transition-colors ${
                          isActive
                            ? "bg-[#FF6B00] text-black"
                            : "bg-[#1E1E24] text-[#A1A1AA]"
                        }`}
                      >
                        {step.number}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold text-[#F4F4F5] sm:text-lg">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                          {step.copy}
                        </p>
                      </div>
                    </div>
                  </button>

                  {/* Mobile Inline Stage */}
                  <div className="mt-4 lg:hidden">
                    <WorkflowMotionStage activeStep={idx} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Desktop Sticky Motion Graphic Stage */}
          <div className="hidden lg:sticky lg:top-24 lg:col-span-7 lg:block">
            <WorkflowMotionStage activeStep={activeStep} />
          </div>
        </div>
      </div>
    </section>
  );
}
