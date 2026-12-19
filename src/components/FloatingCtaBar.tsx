"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export function FloatingCtaBar() {
  const [pastHero, setPastHero] = useState(false);
  const [pricingVisible, setPricingVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setPastHero(window.scrollY > 520);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const pricingEl = document.getElementById("pricing");
    if (!pricingEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setPricingVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(pricingEl);
    return () => observer.disconnect();
  }, []);

  const showBar = pastHero && !pricingVisible;

  return (
    <AnimatePresence>
      {showBar && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-3xl"
        >
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#FF6B00]/55 bg-[#121216]/95 px-4 py-2.5 shadow-[0_18px_50px_rgba(0,0,0,0.85),0_0_28px_rgba(255,107,0,0.18)] backdrop-blur-xl sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <img
                src="/images/nexcoclipnobg.png"
                alt="Nexco Clip"
                className="h-7 w-auto shrink-0 object-contain"
              />
              <div className="min-w-0">
                <p className="truncate font-display text-xs font-extrabold text-[#F4F4F5] sm:text-sm">
                  Akses Selamanya •{" "}
                  <span className="text-[#FF8A1F]">{siteConfig.promoPrice}</span>
                </p>
                <p className="hidden font-mono text-[11px] text-[#A1A1AA] sm:block">
                  Bisa di HP &amp; PC • Tanpa Biaya Bulanan
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tanya via WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#1E1E24] bg-[#09090B] text-emerald-400 transition-colors hover:border-emerald-500/50"
              >
                <MessageCircle className="h-4 w-4" />
              </a>

              <a
                href={siteConfig.lynkIdUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF6B00] px-4 py-2.5 text-xs font-extrabold text-black shadow-[0_0_20px_rgba(255,107,0,0.35)] transition-all hover:bg-[#FF8A1F] sm:px-5 sm:text-sm"
              >
                Dapatkan Akses
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
