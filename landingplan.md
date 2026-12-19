# Rencana Landing Page — Nexco Clip

> **Ringkasan Eksekutif:** Landing page konversi tinggi untuk **Nexco Clip** (AI Video Clipper Desktop Windows & Android Mobile), terinspirasi dari struktur persuasif **KlipDong.id**, dibalut identitas visual **Hitam & Oranye**, dilengkapi **elemen motion graphic interaktif cara kerja** (termasuk **Motion Graphic khusus Mode JSON 100% Gratis**), layout **Streamer Split 33/67**, showcase hasil klip nyata **Before/After**, serta model penawaran **1 Paket Lifetime All-in-One (Windows + Android APK)** menuju checkout **Lynk.id**.

---

## 1. Spesifikasi Teknis & Desain

| Aspek                  | Keputusan Desain                                                                                                                                                                                                                                                                |
| :--------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Tech Stack**         | **Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion** (folder terpisah `landing-page/`)                                                                                                                                                                          |
| **Target Deploy**      | Vercel / Cloudflare Pages / Netlify                                                                                                                                                                                                                                             |
| **Tema Warna Utama**   | Hitam Obsidian + Oranye Enerjik (`#09090B` Background, `#121216` Card Surface, `#1E1E24` Border, `#FF6B00` Primary Orange, `#FF8A1F` Hover/Highlight, `#F4F4F5` Text Primary, `#A1A1AA` Text Muted)                                                                             |
| **Tipografi**          | _Display/Heading:_ **Plus Jakarta Sans** / **Space Grotesk** (tegas, modern), _Body:_ **Inter**, _Code JSON/Badge/Shortcut:_ **JetBrains Mono**                                                                                                                                 |
| **Model Penawaran**    | **1 Paket Tunggal Lifetime All-in-One** — Sekali bayar, dapat **Windows Installer (`.exe`) + Android App (`.apk`)**, bebas biaya langganan bulanan. Mendukung **2 Metode Fleksibel:** Auto-Clip API (BYOK Gemini/Claude/Groq) & **Mode JSON 100% Gratis (Rp 0 tanpa API Key)**. |
| **Checkout & Bantuan** | Checkout utama → **Lynk.id** (`[LINK_LYNK_ID]`) • Bantuan/Garansi → **WhatsApp** (`[LINK_WHATSAPP]`)                                                                                                                                                                            |
| **Social Proof**       | **Tanpa testimoni palsu** — Fokus pada **Showcase Hasil Klip Nyata (Before 16:9 → After 9:16 Podcast & Streamer 33/67)** + dukungan CS WhatsApp                                                                                                                                 |

---

## 2. Struktur Lengkap Tiap Section & Rekomendasi Isi

### Section 1: Sticky Navbar

- **Kiri:** Logo `nexcoclipnobg.png` + wordmark **Nexco Clip** (`Nexco` putih, `Clip` oranye `#FF6B00`).
- **Tengah (Anchor Menu):** `Cara Kerja` • `Mode JSON Gratis` • `Fitur Unggulan` • `Showcase Hasil` • `Harga` • `FAQ`.
- **Kanan:** Tombol CTA kompak oranye `"Dapatkan Akses →"` (scroll ke `#pricing` atau langsung ke Link Lynk.id).

---

### Section 2: Hero Section (_Above the Fold_)

- **Latar Belakang:** Hitam pekat `#09090B` dengan glow radial oranye halus di belakang mockup.
- **Badge Promo Atas:** `🔥 Clipper Lokal Windows + Android APK • Bisa Mode JSON 100% Gratis`
- **Headline (H1):**
  > **Ubah 1 Video Panjang Jadi Puluhan Klip Viral 9:16 dalam Hitungan Menit — Tanpa Langganan Bulanan.**
- **Subheadline:**
  > Potong otomatis video YouTube atau rekaman lokal menjadi konten siap upload **TikTok, Reels, & Shorts**. Pilih **Auto-Clip AI (API Key)** atau gunakan **Mode JSON Sepenuhnya Gratis** tanpa limit kuota API. Lengkap dengan Auto-Subtitle, Face Tracker Podcast, Streamer Split **33/67**, dan Editor Multi-Track di **Windows & Android**.
- **CTA Utama:**
  - Primary (Oranye Solid + Glow): **`Beli Sekali, Pakai Selamanya →`** (ke kartu `#pricing` / Lynk.id)
  - Secondary (Outline Abu/Oranye): **`Lihat Demo & Mode JSON ▶`** (smooth scroll ke `#cara-kerja`)
- **Trust Micro-Badges (3 poin sejajar):**
  - ✓ **Sekali Bayar (Lifetime)** — Tanpa iuran bulanan atau kredit hangus
  - ✓ **Mode JSON 100% Gratis** — Potong klip tanpa wajib API Key berbayar
  - ✓ **Dapat Windows + Android APK** — Edit & render lokal di PC maupun HP
- **Visual Hero Kanan / Bawah:** Mockup komposit **Laptop Windows (Mode Editor Nexco Clip)** berdampingan dengan **HP Android (Mode Preview Reels Nexco Clip)** _(memakai aset #1 & #2 dari Anda)_.

---

### Section 3: Problem vs Solusi (_Pain-Point Agitation_, Terinspirasi KlipDong)

- **Kartu Kiri — Cara Lama / SaaS Langganan (Merah redup / Abu gelap):**
  - ❌ Bayar langganan Rp300rb–Rp800rb tiap bulan meski jarang ngedit.
  - ❌ Kuota kredit/menit cepat habis saat memproses podcast atau live 2–3 jam.
  - ❌ Wajib bayar token AI tambahan; jika kuota habis, aplikasi tidak bisa dipakai.
  - ❌ Layout kaku — facecam streamer terpotong atau tidak proporsional untuk HP.
- **Kartu Kanan — Cara Nexco Clip (Border Oranye `#FF6B00` menyala):**
  - ✅ **Bayar 1x Seumur Hidup (Windows + Android):** Tidak ada tagihan bulanan selamanya.
  - ✅ **Ada Mode JSON 100% Gratis:** Tempel output JSON dari Gemini Web/ChatGPT/**Gemini Keahlian** gratis tanpa keluar biaya token API sepeser pun!
  - ✅ **Atau Pakai Mode API Sendiri (BYOK):** Untuk otomatisasi penuh sekali klik pakai Gemini/Claude + transkrip Groq Whisper.
  - ✅ **Layout Siap FYP (Podcast & Streamer 33/67):** Facecam `33%` jelas di atas/bawah dan gameplay `67%` lebar (termasuk opsi _Blurry 16:10_ bebas facecam).

---

### Section 4: Motion Graphic Preview "Cara Kerja" (`#cara-kerja`)

_Bagian utama dengan **elemen motion graphic interaktif berbasis Framer Motion** yang memperagakan alur kerja asli Nexco Clip:_

- **Tata Letak:** 2 kolom di desktop (Kiri: 4 Step interaktif yang bisa diklik atau berjalan auto-play bergantian tiap 4.5 detik; Kanan: **Stage Kanvas Motion Graphic 16:9 / 9:16 berbingkai hitam-oranye**).

- **4 Adegan Motion Graphic (`WorkflowMotionStage.tsx`):**
  1. **Step 01 — Input Link YouTube atau Video Lokal:**
     - _Animasi:_ Input bar muncul mengetik link YouTube → thumbnail & metadata muncul → bar gelombang audio (_waveform_) menyala oranye.
     - _Copy:_ _"Tempel link YouTube atau pilih file MP4/MKV dari komputer maupun HP. AI atau Mode JSON siap langsung memproses video Anda."_
  2. **Step 02 — Analisis AI Otomatis ATAU Tempel JSON Gratis:**
     - _Animasi:_ Toggle visual cepat antara **Auto-Clip Scanner (Skor Viral 94/89/85)** dan **Paste JSON (✓ 5 klip valid terdeteksi + caption)**, diikuti kata-kata subtitle muncul per kata.
     - _Copy:_ _"Pilih jalur otomatis via API Key (Gemini/Claude + Groq Whisper) atau jalur hemat Rp 0 dengan Mode JSON."_
  3. **Step 03 — Preview 2D Instan & Editor (`Podcast` & `Streamer Split 33/67`):**
     - _Animasi:_ Panggung preview berubah dari 16:9 ke bingkai vertikal 9:16 → membelah layar secara presisi menjadi **33% kotak Facecam di atas** (highlight border oranye `33%`) dan **67% Gameplay jernih di bawah** (`67%`) → kotak **Title Hook** turun dari atas → animasi cursor menekan `Ctrl+Z` untuk mengembalikan editan 1 langkah!
     - _Copy:_ _"Pilih Podcast Auto Face Tracker atau Streamer Split 33/67 (Atas/Bawah, Normal atau Blurry 16:10). Koreksi durasi, posisi wajah, teks, dan hook di Mode Editor lengkap dengan shortcut `Ctrl+Z`."_
  4. **Step 04 — Render MP4 & Salin AI Caption Sekali Klik:**
     - _Animasi:_ Progress bar mengisi 0% → 100% oranye → berubah menjadi **Feed Vertikal ala Reels/TikTok** + popup _"Caption & Hashtag Disalin ke Clipboard"_ dan notif _"Tersimpan otomatis ke Galeri `Movies/NexcoClip`"_.
     - _Copy:_ _"Render selektif hanya klip terbaik. Hasilnya langsung tersimpan rapi ke Galeri HP atau folder PC lengkap dengan caption siap tempel."_

---

### Section 5: Spotlight Khusus & Motion Graphic — "Mode JSON: Sepenuhnya Gratis Rp 0!" (`#mode-json`)

_Section khusus yang menjelaskan keunggulan **Mode JSON** lengkap dengan **Preview Motion Graphic Interaktif terpisah (`JsonModeMotionStage.tsx`)**:_

- **Headline Section:**
  > **Takut Biaya API Membengkak? Pakai Mode JSON — Sepenuhnya Gratis Selamanya (Rp 0 Token AI).**
- **Subheadline:**

  > Anda tidak wajib membeli API berbayar. Manfaatkan **Mode JSON bawaan Nexco Clip** bersama **7 Preset Gemini Keahlian siap pakai**, ChatGPT gratis, atau AI web favorit Anda untuk menghasilkan puluhan klip viral tanpa batas!

- **Motion Graphic Preview Mode JSON (`JsonModeMotionStage.tsx`) — 3 Fase Animasi Halus:**
  - **Fase 1 — Klik "Salin Template JSON" / Buka Gemini Keahlian Bawaan:**
    - _Animasi:_ Tombol oranye `📋 Salin Template JSON` berkedip → kartu JSON snippet menyalin format resmi `title`, `startTime`, `endTime`, `caption`, `hashtags` ke clipboard, disertai badge **Gemini Keahlian Bawaan (Podcast, Gaming, Edukasi, Motivasi, dll.)**.
  - **Fase 2 — Paste ke AI Web Gratis (Gemini / ChatGPT):**
    - _Animasi:_ Jendela chat AI bergaya gelap mengetik respons JSON terstruktur secara real-time dengan syntax highlight warna oranye-hijau (`00:00:05.000 → 00:00:42.000`, caption + `#fyp #viral`).
  - **Fase 3 — Klik "Tempel JSON" di Nexco Clip → Siap Render Seketika:**
    - _Animasi:_ Blok JSON terbang masuk ke kotak `buat_klip_json_input` → indikator berubah **Hijau (`✓ 5 klip valid • 5 punya caption & hashtag`)** → tombol **`Generate Klip`** menyala oranye → langsung masuk **Live Preview** tanpa memotong kuota API apa pun!

- **4 Keunggulan Utama Mode JSON (Kartu Poin di Samping Motion Graphic):**
  1. 💸 **100% Gratis Rp 0:** Tidak butuh kartu kredit, tidak perlu bayar token per menit video.
  2. 🎯 **Bebas Limit & Fleksibel:** Bisa pakai Gemini Web gratis, ChatGPT, Claude, atau tulis/edit timestamp JSON sendiri sesuka hati.
  3. 📦 **Satu Paket dengan Caption & Hashtag:** Sekali paste JSON, judul klip, waktu mulai-akhir, caption TikTok/Reels, dan hashtag otomatis terisi rapi.
  4. 🧠 **Sudah Dibekali 7 Gemini Keahlian Siap Pakai:** Tinggal klik buka link **Gemini Keahlian** dari dalam aplikasi untuk riset momen Podcast, Streamer Game, Kajian, hingga Edukasi.

---

### Section 6: Bento Grid — Fitur Unggulan Nexco Clip (`#fitur`)

_Grid bento 6 kartu menampilkan kemampuan nyata aplikasi:_

1. **Streamer Mode Split 33/67 Presisi:** Bagi layar otomatis **33% Facecam (Atas/Bawah)** dan **67% Gameplay** — mendukung mode **Normal Split** maupun **Blurry 16:10** agar area permainan bebas tertutup webcam.
2. **Podcast Auto Face Tracker (YuNet AI Bawaan):** Kamera otomatis mengikuti pembicara kiri/kanan pada rasio `9:16` plus opsi `1:1` dan `16:9` berbingkai blur.
3. **2 Pilihan Metode (Mode JSON Gratis & Auto-Clip AI):** Mau cepat pakai API Key (Gemini/Claude + Groq) atau Rp 0 pakai Mode JSON + **Gemini Keahlian** — keduanya tersedia penuh.
4. **Live Preview 2D + Mode Preview Reels/Grid:** Cek komposisi `33/67`, Title Hook, Logo, dan Subtitle langsung sebelum render. Tonton hasil dalam tampilan **Feed Vertikal** atau **Grid** di Windows & Android.
5. **Editor Multi-Track Presisi + Shortcut `Ctrl+Z`:** Geser & potong klip, tambah overlay teks/gambar/logo, atur zoom/pan Facecam & Gameplay, lengkap dengan `Ctrl+Z` (Undo 1 langkah), `Ctrl+Y` (Redo), `Space` (Play/Pause), & `Delete`.
6. **Hardware Acceleration PC & FFmpegKit Android:** Render cepat di Windows (`NVENC`/x264) maupun langsung di HP Android tanpa masalah izin, otomatis masuk ke Galeri (`Movies/NexcoClip`).

---

### Section 7: Showcase Hasil Klip Nyata — Before & After (`#showcase`)

_Pengganti testimoni palsu — membuktikan hasil asli aplikasi dengan perbandingan side-by-side:_

- **Sub-headline:** _"Lihat bagaimana video sumber 16:9 diubah Nexco Clip menjadi klip vertikal 9:16 siap upload."_
- **Interactive Toggle / Tab Perbandingan (2 Studi Kasus Nyata + 1 Preset):**
  - **Tab 1: Video Podcast / Talkshow** — Kiri: video horizontal asli (`16:9`) → Kanan: hasil `9:16` Face Tracker aktif + Title Hook + Subtitle dinamis _(memakai aset Video MP4 #6 & #7 dari Anda)_.
  - **Tab 2: Live Streaming Gaming (`Split 33/67`)** — Kiri: rekaman gameplay horizontal (`16:9`) → Kanan: hasil `9:16` **Streamer Split 33/67** (33% Facecam tajam di atas + 67% Gameplay lebar bebas facecam di bawah + subtitle) _(memakai aset Video MP4 #8 & #9 dari Anda)_.

---

### Section 8: Transparansi Mode Kerja (_Auto API vs Mode JSON Gratis_)

_Perbandingan singkat 2 opsi kerja di dalam aplikasi agar calon pembeli yakin tidak ada biaya tersembunyi:_

- **Opsi A — Mode JSON (Sepenuhnya Gratis Rp 0):** Pakai 7 **Gemini Keahlian** bawaan / ChatGPT gratis → Copy JSON → Paste ke Nexco Clip → Render sepuasnya tanpa biaya API.
- **Opsi B — Mode Auto-Clip API (BYOK):** Pakai API Key pribadi (Gemini / Groq Whisper juga menyediakan kuota gratis harian yang sangat lega) → 1 klik semua otomatis dari transkripsi hingga skor viralitas.
- **Kesimpulan:** Kedua mode sudah **termasuk gratis fitur penuhnya** dalam 1 lisensi aplikasi tanpa markup kredit dari developer!

---

### Section 9: Pricing — 1 Paket Tunggal Lifetime All-in-One (`#pricing`)

_Kartu tunggal terpusat di tengah dengan bingkai glowing oranye `#FF6B00`:_

- **Nama Paket:** **Nexco Clip — Lifetime All-in-One Bundle**
- **Harga Promo:** `Rp [HARGA_PROMO]` _(Sekali bayar — tanpa biaya langganan bulanan)_
- **Yang Anda Dapatkan:**
  - ✅ **Installer Windows Desktop** (`NexcoClip-Setup.exe` — full fitur, GPU render, shortcut `Ctrl+Z`)
  - ✅ **Aplikasi Android Mobile** (`NexcoClip.apk` — buat klip, edit & render FFmpeg langsung di HP)
  - ✅ **Mode JSON Gratis + 7 Preset Gemini Keahlian Bawaan** _(bebas kuota tanpa wajib API berbayar)_
  - ✅ **Mode Auto-Clip AI + Groq Whisper Subtitle + AI Caption** _(BYOK bebas batas)_
  - ✅ **Layout Podcast Face Tracker & Streamer Split 33/67** _(Normal & Blurry 16:10)_
  - ✅ **Free Update & Bantuan Instalasi via WhatsApp**
- **CTA Checkout:**
  - Tombol Besar Oranye: **`Beli Sekarang via Lynk.id →`** (`href="[LINK_LYNK_ID]"`)
  - Link Sekunder di bawah tombol: **`Ada pertanyaan sebelum beli? Tanya via WhatsApp`** (`href="[LINK_WHATSAPP]"`)

---

### Section 10: FAQ (_Pertanyaan yang Sering Diajukan_)

1. **Apakah benar bisa dipakai 100% gratis tanpa bayar API lagi?**
   **Ya!** Lewat **Mode JSON**, Anda bisa memakai Gemini Web gratis atau ChatGPT gratis (sudah tersedia 7 link **Gemini Keahlian siap pakai** + template JSON di dalam aplikasi), lalu tempel hasilnya ke Nexco Clip dan render sepuasnya Rp 0 biaya token.
2. **Apakah benar cukup bayar sekali untuk aplikasinya?**
   Ya, lisensi **Nexco Clip Lifetime All-in-One** berlaku selamanya untuk **Windows Desktop dan Android APK** tanpa tagihan bulanan atau kuota kredit menit.
3. **Bagaimana hasil untuk konten Streamer Game?**
   Mode Streamer mendeteksi area facecam otomatis dan membagi frame menjadi layout vertikal **`33/67` (33% Wajah di Atas/Bawah : 67% Gameplay)**, lengkap dengan pilihan **Normal** dan **Blurry 16:10** agar layar game bersih tanpa tertutup webcam.
4. **Apakah mendukung Bahasa Indonesia?**
   Ya, baik Mode JSON maupun transkripsi Groq Whisper mendukung penuh Bahasa Indonesia, plus subtitle bisa disunting baris demi baris di editor.
5. **Apa saja shortcut & fitur kontrol di Mode Editor Desktop?**
   Anda bisa memotong durasi, mengatur hook/subtitle/logo, menggeser area facecam & gameplay, serta memakai shortcut keyboard **`Ctrl+Z`** (Undo 1 langkah), **`Ctrl+Y`**, **`Space`** (Play/Pause), dan **`Delete`**.
6. **Bagaimana cara pembayaran dan download setelah beli?**
   Klik **Beli Sekarang via Lynk.id** (mendukung QRIS, e-wallet, dan transfer bank). File Windows `.exe` dan Android `.apk` langsung bisa diunduh setelah pembayaran terverifikasi, plus dukungan bantuan lewat WhatsApp jika butuh panduan.

---

## 3. Daftar Aset yang Saya Minta dari Anda (Asset Request Checklist)

Agar landing page terlihat nyata dan terbukti bekerja sesuai fitur di aplikasi Anda, **tolong siapkan aset berikut dari aplikasi Nexco Clip asli Anda**:

### A. Aset yang Sudah Ada di Repo _(Tidak perlu dibuat ulang)_

- `assets/images/nexcoclipnobg.png` — Logo Nexco Clip transparan (Navbar, Footer, Favicon).
- `assets/images/nexco_clip_white.png` — Logo variasi putih untuk latar gelap.

### B. Aset Gambar (_Screenshot Asli Aplikasi_) yang Saya Minta dari Anda

| No    | Nama File Disarankan             | Apa yang Perlu Di-Screenshot                                                                                                                                                        | Ukuran / Rasio Ideal            | Dipakai di Section                                         |
| :---- | :------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------ | :--------------------------------------------------------- |
| **1** | `hero-desktop-editor.png`        | Screenshot layar penuh **Mode Editor Desktop Windows** (tampak video gameplay/podcast + timeline multi-track + inspector kanan)                                                     | `1920x1080` (PNG)               | Hero Section (Mockup Laptop utama)                         |
| **2** | `hero-mobile-reels.png`          | Screenshot layar **Android HP** pada **Mode Preview Reels** (video `9:16` + tombol kanan ala Reels)                                                                                 | `1080x1920` atau rasio HP (PNG) | Hero Section (Mockup HP di samping Laptop)                 |
| **3** | `buat-klip-2d-streamer-3367.png` | Screenshot halaman **Buat Klip** Desktop saat **Streamer Layout -> 33 / 67** aktif (tampak Live Preview 2D wajah 33% di atas & gameplay 67% di bawah)                               | `1600x900` / `1920x1080` (PNG)  | Bento Fitur (Streamer Split 33/67 & Live Preview 2D)       |
| **4** | `buat-klip-mode-json.png`        | Screenshot halaman **Buat Klip** saat **Mode JSON** dipilih dan kotak JSON terisi valid (`"X klip valid siap diproses"` warna hijau + tombol **Tempel JSON / Salin Template JSON**) | `1600x900` / `1920x1080` (PNG)  | Section Khusus Mode JSON Gratis (pelengkap animasi motion) |
| **5** | `preview-grid-desktop.png`       | Screenshot **Mode Preview Grid Desktop** yang menampilkan beberapa card video `9:16` berjejer rapi                                                                                  | `1920x1080` (PNG)               | Bento Fitur (Mode Preview Reels & Grid)                    |

### C. Aset Video Pendek (_Before & After Showcase_) yang Saya Minta dari Anda

_(Durasi cukup **8–15 detik** per video, format `.mp4` H.264 / `.webm` di bawah ~5–10 MB per klip)_:

| No     | Nama File Disarankan                                                   | Isi Rekaman / Klip                                                                                              | Rasio                             | Dipakai di Section                                   |
| :----- | :--------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------- | :-------------------------------- | :--------------------------------------------------- |
| **6**  | `showcase-podcast-before.mp4`                                          | Potongan video sumber asli **Podcast / Talkshow** (horizontal, sebelum diproses)                                | `16:9` (720p)                     | Section Showcase Hasil (Tab Podcast - Before)        |
| **7**  | `showcase-podcast-after.mp4`                                           | Hasil render **Nexco Clip** dari klip podcast yang sama (tampak Face Tracker, Title Hook, & Subtitle dinamis)   | `9:16` (`720x1280` / `1080x1920`) | Section Showcase Hasil (Tab Podcast - After)         |
| **8**  | `showcase-streamer-before.mp4`                                         | Potongan video sumber asli **Streamer Game** (horizontal, ada gameplay + webcam pojok)                          | `16:9` (720p)                     | Section Showcase Hasil (Tab Streamer 33/67 - Before) |
| **9**  | `showcase-streamer-after.mp4`                                          | Hasil render **Nexco Clip Streamer Split 33/67** (33% Facecam di atas/bawah + 67% Gameplay di bawah + subtitle) | `9:16` (`720x1280` / `1080x1920`) | Section Showcase Hasil (Tab Streamer 33/67 - After)  |
| **10** | `demo-workflow-short.mp4` _(pakai video url youtube apapun sementara)_ | Screen recording singkat (±12–15 detik) alur cepat: paste JSON / link YouTube → preview 2D → hasil klip         | `16:9` (720p/1080p)               | Modal Video Demo di Hero                             |

---

## 4. Data yang Perlu Anda Lengkapi Sebelum Build

- **Link Pembayaran Lynk.id:** `https://lynk.id/nexcoclip`
- **Harga Promo Lifetime All-in-One:** `[Contoh: Rp 149.000 / Rp 199.000]`
- **Nomor WhatsApp CS / Support:** `[Contoh: https://wa.me/6289683889798`]`

---

## 5. Rencana Implementasi Kode (`landing-page/`)

1. Inisialisasi proyek **Next.js + Tailwind CSS + Framer Motion** di folder terpisah `landing-page/`.
2. Bangun komponen **Design System Hitam-Oranye** (_Plus Jakarta Sans_, _Inter_, _JetBrains Mono_).
3. Implementasikan komponen **Motion Graphic Cara Kerja (`WorkflowMotionStage.tsx`)** menampilkan alur `YouTube/Upload -> AI/JSON -> Streamer 33/67 Split & Ctrl+Z -> Export 9:16 Reels`.
4. Implementasikan komponen **Motion Graphic Mode JSON Gratis (`JsonModeMotionStage.tsx`)** menampilkan alur `Salin Template JSON / Gemini Keahlian -> Generate di AI Web Gratis (Rp 0) -> Tempel JSON Valid Hijau -> Langsung Preview & Render`.
5. Implementasikan seluruh section konversi (**Hero**, **Problem vs Solution**, **Bento Grid**, **Showcase Before/After**, **Transparansi Mode Kerja**, **Pricing Lynk.id**, **FAQ Accordion**, dan **Footer + WhatsApp**).
6. Pasang seluruh aset gambar & video MP4 dari Anda + optimasi performa & responsivitas Desktop/Mobile.
