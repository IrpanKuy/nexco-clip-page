"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ClipboardCopy,
  MonitorCheck,
  Play,
  Sparkles,
  Terminal,
} from "lucide-react";

interface JsonModeMotionStageProps {
  activePhase: number;
}

const GEMINI_KEAHLIAN_PRESETS = [
  "Podcast",
  "Gaming",
  "Edukasi",
  "Motivasi",
  "Kajian",
  "Komedi",
  "Storytelling",
];

export function JsonModeMotionStage({ activePhase }: JsonModeMotionStageProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#1E1E24] bg-[#121216] shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
      <div className="pointer-events-none absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -top-24 -right-20 h-56 w-56 rounded-full bg-[#FF6B00]/15 blur-3xl" />

      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-[#1E1E24] bg-[#0D0D10] px-4 py-3">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-[#FF8A1F]" />
          <span className="font-mono text-xs text-[#F4F4F5]">
            {activePhase === 3
              ? "Nexco Clip Desktop • Tampilan Asli Mode JSON"
              : "Mode JSON • Rp 0 Token AI"}
          </span>
        </div>
        <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-400">
          Fase 0{activePhase + 1} / 04
        </span>
      </div>

      <div className="min-h-[370px] p-5 sm:min-h-[410px] sm:p-6">
        <AnimatePresence mode="wait">
          {activePhase === 0 && <PhaseCopyTemplate key="json-p0" />}
          {activePhase === 1 && <PhaseFreeAiWeb key="json-p1" />}
          {activePhase === 2 && <PhasePasteAndGenerate key="json-p2" />}
          {activePhase === 3 && <PhaseRealAppScreenshot key="json-p3" />}
        </AnimatePresence>
      </div>
    </div>
  );
}

function PhaseCopyTemplate() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
    const t = setTimeout(() => setCopied(true), 800);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
      className="flex h-full flex-col justify-between gap-4"
    >
      {/* Button Pulse */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <motion.div
          animate={{ scale: copied ? [1, 0.95, 1] : [1, 1.03, 1] }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-xl bg-[#FF6B00] px-4 py-2 text-xs font-bold text-black shadow-[0_0_24px_rgba(255,107,0,0.4)]"
        >
          <ClipboardCopy className="h-3.5 w-3.5" />
          Salin Template JSON
        </motion.div>

        <AnimatePresence>
          {copied && (
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-400"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Format JSON tersalin!
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* JSON Schema Card */}
      <div className="rounded-xl border border-[#1E1E24] bg-[#09090B] p-3.5 font-mono text-[11px] leading-relaxed">
        <div className="mb-2 flex items-center justify-between text-[10px] text-[#A1A1AA]">
          <span>template_nexcoclip.json</span>
          <span className="text-[#FF8A1F]">Format Resmi</span>
        </div>
        <pre className="overflow-x-auto text-zinc-300">
{`{
  "title": "Judul Klip Menarik",
  "startTime": "00:00:05.000",
  "endTime": "00:00:42.000",
  "caption": "Caption siap upload TikTok/Reels",
  "hashtags": "#fyp #viral #nexcoclip"
}`}
        </pre>
      </div>

      {/* 7 Gemini Keahlian Badges */}
      <div className="rounded-xl border border-[#1E1E24] bg-[#09090B] p-3.5">
        <p className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-[#F4F4F5]">
          <Sparkles className="h-3.5 w-3.5 text-[#FF8A1F]" />
          7 Preset Gemini Keahlian Bawaan Aplikasi:
        </p>
        <div className="flex flex-wrap gap-1.5">
          {GEMINI_KEAHLIAN_PRESETS.map((preset, idx) => (
            <motion.span
              key={preset}
              initial={{ opacity: 0.4, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.08 }}
              className="rounded-lg border border-[#FF6B00]/30 bg-[#FF6B00]/10 px-2.5 py-1 font-mono text-[11px] font-medium text-[#FF8A1F]"
            >
              {preset}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function PhaseFreeAiWeb() {
  const snippet = `[
  {
    "title": "Reaksi Panik Dikejar Boss!",
    "startTime": "00:00:05.000",
    "endTime": "00:00:42.000",
    "caption": "Detik-detik nyaris kena jumpscare!",
    "hashtags": "#fyp #viral #gaming"
  }
]`;

  const [chars, setChars] = useState(0);

  useEffect(() => {
    setChars(0);
    const interval = setInterval(() => {
      setChars((prev) => {
        if (prev >= snippet.length) {
          return snippet.length;
        }
        return prev + 6;
      });
    }, 32);
    return () => clearInterval(interval);
  }, [snippet.length]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
      className="flex h-full flex-col justify-between gap-3.5"
    >
      {/* AI Web Chat Header */}
      <div className="flex items-center justify-between rounded-xl border border-[#1E1E24] bg-[#09090B] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="text-xs font-semibold text-[#F4F4F5]">
            Gemini Web / ChatGPT (Akun Gratis)
          </span>
        </div>
        <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-400">
          Rp 0 / Gratis
        </span>
      </div>

      {/* User Prompt */}
      <div className="ml-auto max-w-[88%] rounded-xl border border-[#FF6B00]/30 bg-[#FF6B00]/10 px-3.5 py-2.5 text-xs text-[#F4F4F5]">
        Analisa transkrip/video ini &amp; keluarkan 5 momen viral sesuai Template JSON Nexco Clip.
      </div>

      {/* AI Streaming Response */}
      <div className="flex-1 rounded-xl border border-[#1E1E24] bg-[#09090B] p-3.5 font-mono text-[11px] leading-relaxed">
        <div className="mb-1.5 flex items-center justify-between text-[10px] text-[#A1A1AA]">
          <span>Output AI Terstruktur</span>
          <span className="text-emerald-400">Ready to Copy</span>
        </div>
        <pre className="overflow-x-auto text-emerald-300">
          {snippet.slice(0, chars)}
          <span className="inline-block h-3.5 w-1.5 animate-pulse bg-[#FF8A1F] align-middle" />
        </pre>
      </div>
    </motion.div>
  );
}

function PhasePasteAndGenerate() {
  const [validated, setValidated] = useState(false);

  useEffect(() => {
    setValidated(false);
    const t = setTimeout(() => setValidated(true), 550);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
      className="flex h-full flex-col justify-between gap-4"
    >
      {/* Input Box */}
      <div className="rounded-xl border border-[#1E1E24] bg-[#09090B] p-3.5">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-[#A1A1AA]">
            buat_klip_json_input
          </span>
          <motion.span
            animate={{
              scale: validated ? [0.95, 1.04, 1] : 1,
              opacity: validated ? 1 : 0.4,
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            5 klip valid • 5 punya caption &amp; hashtag
          </motion.span>
        </div>

        <motion.div
          initial={{ y: -14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45 }}
          className="rounded-lg border border-emerald-500/30 bg-[#121216] p-2.5 font-mono text-[11px] text-zinc-300"
        >
          {`"startTime": "00:00:05.000", "endTime": "00:00:42.000", "title": "Reaksi Panik Dikejar Boss!" ...`}
        </motion.div>
      </div>

      {/* Generate CTA + Instant Live Preview */}
      <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_auto]">
        <div className="rounded-xl border border-[#1E1E24] bg-[#09090B] p-3.5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-[#F4F4F5]">
                Langsung Masuk Live Preview 2D
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-emerald-400">
                Pemakaian Kuota API: Rp 0 (Tanpa API Key)
              </p>
            </div>
            <span className="rounded-lg bg-[#FF6B00]/15 px-2.5 py-1 font-mono text-xs font-bold text-[#FF8A1F]">
              5 Klip Siap
            </span>
          </div>
        </div>

        <motion.div
          animate={{
            boxShadow: validated
              ? [
                  "0 0 0px rgba(255,107,0,0)",
                  "0 0 28px rgba(255,107,0,0.65)",
                  "0 0 12px rgba(255,107,0,0.35)",
                ]
              : "none",
          }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#FF6B00] px-5 py-3.5 text-xs font-extrabold text-black"
        >
          <Play className="h-4 w-4 fill-black" />
          Generate Klip
        </motion.div>
      </div>
    </motion.div>
  );
}

function PhaseRealAppScreenshot() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="flex h-full flex-col justify-between gap-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#F4F4F5]">
          <MonitorCheck className="h-3.5 w-3.5 text-[#FF8A1F]" />
          Screenshot Asli Halaman Buat Klip → Metode JSON
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-400">
          <CheckCircle2 className="h-3.5 w-3.5" />
          7 klip valid siap diproses • Rp 0 Biaya API
        </span>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#1E1E24] bg-[#09090B]">
        <img
          src="/images/buat-klip-mode-json.png"
          alt="Screenshot asli Mode JSON di aplikasi desktop Nexco Clip"
          className="h-auto w-full object-cover"
        />
      </div>
    </motion.div>
  );
}
