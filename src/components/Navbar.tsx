"use client";

import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

const NAV_LINKS = [
  { label: "Cara Kerja", href: "#cara-kerja" },
  { label: "Keunggulan", href: "#fitur" },
  { label: "Mode JSON", href: "#mode-json" },
  { label: "Contoh Klip", href: "#showcase" },
  { label: "Harga", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#1E1E24]/80 bg-[#09090B]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Left: Logo + Wordmark */}
        <a href="#" className="flex items-center gap-2.5 group">
          <img
            src="/images/nexcoclipnobg.png"
            alt="Nexco Clip Logo"
            className="h-8 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-display text-xl font-extrabold tracking-tight">
            <span className="text-[#F4F4F5]">Nexco</span>{" "}
            <span className="text-[#FF6B00]">Clip</span>
          </span>
        </a>

        {/* Center: Anchor Links */}
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#A1A1AA] transition-colors hover:text-[#F4F4F5]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Compact Orange CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#pricing"
            className="hidden items-center gap-1.5 rounded-xl bg-[#FF6B00] px-4 py-2 text-sm font-bold text-black shadow-[0_0_24px_rgba(255,107,0,0.3)] transition-all hover:bg-[#FF8A1F] hover:shadow-[0_0_28px_rgba(255,138,31,0.45)] sm:inline-flex"
          >
            Dapatkan Akses
            <ArrowRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="inline-flex items-center justify-center rounded-lg border border-[#1E1E24] bg-[#121216] p-2 text-[#F4F4F5] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#1E1E24] bg-[#09090B] px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#A1A1AA] transition-colors hover:bg-[#121216] hover:text-[#F4F4F5]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#pricing"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF6B00] px-4 py-2.5 text-sm font-bold text-black"
            >
              Dapatkan Akses →
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
