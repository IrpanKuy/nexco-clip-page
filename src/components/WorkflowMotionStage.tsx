"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Captions,
  CheckCircle2,
  FolderCheck,
  Image as ImageIcon,
  LayoutTemplate,
  Link2,
  Pencil,
  Sparkles,
  Type,
} from "lucide-react";

interface WorkflowMotionStageProps {
  activeStep: number;
}

export function WorkflowMotionStage({ activeStep }: WorkflowMotionStageProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#1E1E24] bg-[#121216] shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
      {/* Subtle orange ambient glow */}
      <div className="pointer-events-none absolute -top-24 right-0 h-56 w-56 rounded-full bg-[#FF6B00]/15 blur-3xl" />

      {/* App Window Chrome */}
      <div className="flex items-center justify-between border-b border-[#1E1E24] bg-[#0D0D10] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B00]" />
          </div>
          <span className="ml-2 font-mono text-xs text-[#A1A1AA]">
            Nexco Clip
          </span>
        </div>
        <span className="rounded-full border border-[#FF6B00]/30 bg-[#FF6B00]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#FF8A1F]">
          Langkah 0{activeStep + 1} / 04
        </span>
      </div>

      {/* Stage Canvas */}
      <div className="relative min-h-[340px] p-5 sm:min-h-[380px] sm:p-6">
        <AnimatePresence mode="wait">
          {activeStep === 0 && <SceneInputAndStyle key="scene-0" />}
          {activeStep === 1 && <SceneAiClips key="scene-1" />}
          {activeStep === 2 && <SceneEditClip key="scene-2" />}
          {activeStep === 3 && <SceneSaveClip key="scene-3" />}
        </AnimatePresence>
      </div>
    </div>
  );
}

function SceneInputAndStyle() {
  const fullUrl = "https://youtube.com/watch?v=VideoPanjangKamu";
  const [typedCount, setTypedCount] = useState(0);

  useEffect(() => {
    setTypedCount(0);
    const interval = setInterval(() => {
      setTypedCount((prev) => {
        if (prev >= fullUrl.length) {
          return fullUrl.length;
        }
        return prev + 2;
      });
    }, 55);
    return () => clearInterval(interval);
  }, []);

  const styleOptions = [
    { icon: Captions, label: "Gaya Auto Subtitle", value: "Teks Dinamis Kuning" },
    { icon: Type, label: "Title Hook", value: "Aktif di Atas Video" },
    { icon: ImageIcon, label: "Gambar Logo", value: "Watermark Channel" },
    { icon: LayoutTemplate, label: "Layout Video", value: "Podcast / Streamer" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="flex h-full flex-col justify-between gap-4"
    >
      {/* YouTube URL Input */}
      <div className="rounded-xl border border-[#1E1E24] bg-[#09090B] p-3.5">
        <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#A1A1AA]">
          <Link2 className="h-4 w-4 text-[#FF8A1F]" />
          <span>Link Video YouTube</span>
        </div>
        <div className="flex items-center justify-between gap-2 rounded-lg border border-[#FF6B00]/40 bg-[#121216] px-3 py-2.5 font-mono text-xs text-[#F4F4F5]">
          <span className="truncate">
            {fullUrl.slice(0, typedCount)}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.7 }}
              className="ml-0.5 inline-block h-3.5 w-1.5 bg-[#FF6B00] align-middle"
            />
          </span>
          <span className="shrink-0 rounded bg-[#FF6B00] px-2.5 py-1 text-[10px] font-bold text-black">
            Siap
          </span>
        </div>
      </div>

      {/* Style Configuration Cards */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {styleOptions.map((opt, idx) => {
          const Icon = opt.icon;
          return (
            <motion.div
              key={opt.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + idx * 0.08 }}
              className="flex items-center gap-3 rounded-xl border border-[#1E1E24] bg-[#09090B] p-3"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FF6B00]/15 text-[#FF8A1F]">
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] text-[#A1A1AA]">{opt.label}</p>
                <p className="truncate text-xs font-semibold text-[#F4F4F5]">
                  {opt.value}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

function SceneAiClips() {
  const clips = [
    {
      title: "Klip #1 — Momen Paling Seru & Lucu",
      duration: "00:38 detik",
    },
    {
      title: "Klip #2 — Pembahasan Inti yang Mengundang Komentar",
      duration: "00:45 detik",
    },
    {
      title: "Klip #3 — Reaksi Paling Mengejutkan",
      duration: "00:32 detik",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="flex h-full flex-col justify-between gap-4"
    >
      <div className="flex items-center justify-between rounded-xl border border-[#FF6B00]/35 bg-[#FF6B00]/10 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-4 w-4 text-[#FF8A1F]" />
          <span className="text-xs font-semibold text-[#F4F4F5]">
            AI Selesai Menganalisis Konten
          </span>
        </div>
        <span className="rounded-full bg-[#FF6B00] px-2.5 py-0.5 text-[11px] font-bold text-black">
          3 Klip Siap
        </span>
      </div>

      <div className="space-y-3">
        {clips.map((clip, i) => (
          <motion.div
            key={clip.title}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.12 }}
            className="flex items-center justify-between gap-3 rounded-xl border border-[#1E1E24] bg-[#09090B] px-4 py-3.5"
          >
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-[#F4F4F5] sm:text-sm">
                {clip.title}
              </p>
              <p className="mt-0.5 text-xs text-[#A1A1AA]">
                Durasi {clip.duration} • Siap ditinjau
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Selesai
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

function SceneEditClip() {
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setIsEditing(false);
    const t = setTimeout(() => setIsEditing(true), 900);
    const loop = setInterval(() => {
      setIsEditing((prev) => !prev);
    }, 2800);
    return () => {
      clearTimeout(t);
      clearInterval(loop);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="flex h-full flex-col justify-between gap-4"
    >
      <div className="flex items-center justify-between rounded-xl border border-[#1E1E24] bg-[#09090B] px-4 py-3">
        <span className="text-xs font-medium text-[#A1A1AA]">
          Kurang pas dengan potongan AI?
        </span>
        <motion.span
          animate={{ scale: isEditing ? 1 : [1, 1.06, 1] }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#FF6B00] px-3 py-1.5 text-xs font-bold text-black"
        >
          <Pencil className="h-3.5 w-3.5" />
          Edit Klip
        </motion.span>
      </div>

      {/* Simple Visual Editor */}
      <div className="flex flex-1 flex-col justify-between gap-3 rounded-xl border border-[#1E1E24] bg-[#09090B] p-4">
        <div className="flex items-center justify-center py-2">
          <div className="relative flex h-36 w-24 flex-col items-center justify-between overflow-hidden rounded-xl border-2 border-[#FF6B00] bg-gradient-to-b from-zinc-800 via-[#121216] to-black p-2 shadow-[0_0_24px_rgba(255,107,0,0.2)]">
            <span className="rounded bg-white px-1.5 py-0.5 text-[8px] font-bold text-black">
              Title Hook
            </span>
            <span className="text-[10px] font-semibold text-[#A1A1AA]">
              Preview Video
            </span>
            <motion.span
              animate={{ scale: isEditing ? [1, 1.08, 1] : 1 }}
              className="rounded bg-[#FF6B00] px-2 py-0.5 text-[9px] font-extrabold text-black"
            >
              Subtitle
            </motion.span>
          </div>
        </div>

        {/* Simple Timeline Bars */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[11px] text-[#A1A1AA]">
            <span className="w-16 shrink-0">Potongan</span>
            <div className="relative h-3 flex-1 rounded-full bg-[#1E1E24]">
              <motion.div
                animate={{
                  left: isEditing ? "14%" : "8%",
                  width: isEditing ? "62%" : "72%",
                }}
                transition={{ duration: 0.5 }}
                className="absolute top-0 bottom-0 rounded-full bg-[#FF6B00]"
              />
            </div>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-[#A1A1AA]">
            <span className="w-16 shrink-0">Subtitle</span>
            <div className="relative h-3 flex-1 rounded-full bg-[#1E1E24]">
              <motion.div
                animate={{
                  left: isEditing ? "18%" : "10%",
                  width: isEditing ? "54%" : "64%",
                }}
                transition={{ duration: 0.5 }}
                className="absolute top-0 bottom-0 rounded-full bg-amber-400/85"
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function SceneSaveClip() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          return 100;
        }
        return prev + 5;
      });
    }, 55);
    return () => clearInterval(interval);
  }, []);

  const done = progress >= 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
      className="flex h-full flex-col justify-between gap-4"
    >
      {/* Progress Bar */}
      <div className="rounded-xl border border-[#1E1E24] bg-[#09090B] p-4">
        <div className="mb-2.5 flex items-center justify-between text-xs">
          <span className="font-semibold text-[#F4F4F5]">
            {done ? "Klip Berhasil Disimpan!" : "Menyimpan Klip Pilihan..."}
          </span>
          <span className="font-mono font-bold text-[#FF8A1F]">{progress}%</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#1E1E24]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FF8A1F]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Saved Confirmation */}
      <motion.div
        animate={{ opacity: done ? 1 : 0.45, scale: done ? 1 : 0.98 }}
        className="flex flex-1 flex-col items-center justify-center rounded-xl border border-emerald-500/35 bg-[#09090B] p-6 text-center"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
          <FolderCheck className="h-6 w-6" />
        </span>
        <p className="mt-3 font-display text-base font-bold text-[#F4F4F5]">
          Video Klip Siap Upload
        </p>
        <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
          Langsung tersimpan di perangkatmu dan siap dibagikan ke TikTok, Instagram Reels, atau YouTube Shorts.
        </p>
      </motion.div>
    </motion.div>
  );
}
