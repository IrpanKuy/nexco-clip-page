import { ArrowRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="border-t border-[#1E1E24] bg-[#070709] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a href="#" className="flex items-center gap-2.5">
              <img
                src="/images/nexcoclipnobg.png"
                alt="Nexco Clip Logo"
                className="h-8 w-auto object-contain"
              />
              <span className="font-display text-xl font-extrabold tracking-tight">
                <span className="text-[#F4F4F5]">Nexco</span>{" "}
                <span className="text-[#FF6B00]">Clip</span>
              </span>
            </a>
            <p className="mt-2.5 max-w-md text-sm text-[#A1A1AA]">
              Tools AI untuk mengubah video panjang menjadi klip siap upload TikTok, Reels, &amp; Shorts. Bisa dipakai di HP dan PC dengan sekali bayar selamanya.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#1E1E24] bg-[#121216] px-4 py-2.5 text-sm font-semibold text-[#F4F4F5] transition-colors hover:border-emerald-500/40"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              Bantuan WhatsApp
            </a>
            <a
              href={siteConfig.lynkIdUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#FF6B00] px-5 py-2.5 text-sm font-extrabold text-black transition-colors hover:bg-[#FF8A1F]"
            >
              Dapatkan Akses
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#1E1E24] pt-6 text-xs text-[#A1A1AA] sm:flex-row">
          <p>© {new Date().getFullYear()} Nexco Clip. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#cara-kerja" className="hover:text-[#F4F4F5]">
              Cara Kerja
            </a>
            <a href="#fitur" className="hover:text-[#F4F4F5]">
              Keunggulan
            </a>
            <a href="#mode-json" className="hover:text-[#F4F4F5]">
              Mode JSON
            </a>
            <a href="#showcase" className="hover:text-[#F4F4F5]">
              Contoh Klip
            </a>
            <a href="#pricing" className="hover:text-[#F4F4F5]">
              Harga
            </a>
            <a href="#faq" className="hover:text-[#F4F4F5]">
              FAQ
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
