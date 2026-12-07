<div align="center">

![Company profile HVAC bertema blueprint](docs/cover.png)

# PT Mitra Pratama Engineering — Company Profile

**Company profile HVAC yang dirancang seperti gambar teknik.**
Situs satu halaman bertema *blueprint* dengan model 3D unit HVAC yang bisa dibongkar saat halaman digulir.

![Versi](https://img.shields.io/badge/versi-1.0.0-ffd23f?style=for-the-badge&labelColor=0a2f5c)
![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react&logoColor=white&labelColor=0a2f5c)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white&labelColor=0a2f5c)
![three.js](https://img.shields.io/badge/three.js-WebGL-ffffff?style=for-the-badge&logo=threedotjs&logoColor=white&labelColor=0a2f5c)
![Vite](https://img.shields.io/badge/Vite-8-a78bfa?style=for-the-badge&logo=vite&logoColor=white&labelColor=0a2f5c)
![Bahasa](https://img.shields.io/badge/bahasa-Indonesia-e11d48?style=for-the-badge&labelColor=0a2f5c)

[![Deploy dengan Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fmuhamadijlal%2Fmprprofile)

</div>

---

## Sorotan

| | Fitur | Keterangan |
|---|---|---|
| 🧊 | **Model 3D interaktif** | Unit outdoor HVAC prosedural (three.js). Bisa digerakkan dengan kursor, dibongkar dan dirakit kembali mengikuti scroll. |
| 📌 | **Pinned scroll** | Seksi layanan dan alur kerja tertahan di layar sementara isinya bergerak (model 3D membongkar, kartu langkah bergeser horizontal). |
| 🌗 | **Seksi putih dan biru bergantian** | Dua nada warna (kertas dan blueprint) dengan latar kisi gambar teknik. |
| ✏️ | **Animasi gambar teknik** | Bingkai yang "tergambar" saat halaman dibuka, judul naik per baris, angka seksi terisi saat digulir. |
| 📐 | **Garis ukur 3D** | Lebar, tinggi, kedalaman, dan diameter kipas lengkap dengan label ukuran. |
| 🎯 | **Crosshair koordinat** | Garis silang dan koordinat mengikuti kursor di atas model dan foto (hanya perangkat dengan mouse). |
| 🌬️ | **Aliran udara** | Partikel halus naik dari kipas di bagian hero. |
| 📱 | **Responsif** | Desktop memakai pinned scroll. Mobile memakai susunan vertikal dan model 3D berputar sendiri. |
| ♿ | **Aksesibel** | Mendukung `prefers-reduced-motion`, fokus keyboard terlihat, dan teks alternatif pada gambar. |
| 🇮🇩 | **Bahasa Indonesia baku** | Seluruh teks antarmuka berbahasa Indonesia. |

## Tampilan

| Hero | Tampak urai (exploded view) |
|---|---|
| ![Hero](docs/hero.png) | ![Layanan 3D](docs/layanan-3d.png) |

## Isi halaman

| No | Seksi | Isi |
|---|---|---|
| 01 | **Beranda** | Judul besar, ajakan konsultasi via WhatsApp, model 3D unit outdoor |
| 02 | **Tentang** | Visi, misi, data legalitas, klasifikasi usaha (KBLI), dan lencana |
| 03 | **Layanan** | Perbaikan, perawatan, penggantian, dan konsultasi, dengan model 3D tampak urai |
| 04 | **Alur kerja** | Empat langkah dari survei lokasi sampai serah terima |
| 05 | **Proyek dan klien** | Tabel proyek, testimoni, dan daftar klien |
| 06 | **Tim, sertifikat, FAQ** | Sertifikat dengan lightbox, direktur, dan pertanyaan umum |
| — | **Kontak** | Ajakan bertindak dan footer |

## Teknologi

| Lapisan | Pilihan |
|---|---|
| UI | React 19 |
| Gaya | Tailwind CSS 4 (token tema lewat `@theme`) |
| 3D | three.js (geometri prosedural, tanpa file model) |
| Build | Vite 8 |
| Font | Barlow, Barlow Condensed, IBM Plex Mono (`@fontsource`) |
| Hosting | Vercel |

## Memulai

Prasyarat: **Node.js 20.19 atau lebih baru**.

```bash
git clone https://github.com/muhamadijlal/mprprofile.git
cd mprprofile
npm install
npm run dev       # http://localhost:5173
```

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Server pengembangan dengan hot reload |
| `npm run build` | Build produksi ke folder `dist/` |
| `npm run preview` | Menjalankan hasil build secara lokal |

## Deploy ke Vercel

Konfigurasi sudah tersedia di `vercel.json` (framework Vite, output `dist`).

**Lewat dashboard**

1. Buka [vercel.com/new](https://vercel.com/new) dan impor repo ini.
2. Biarkan pengaturan bawaan: Framework **Vite**, Build `npm run build`, Output `dist`.
3. Klik **Deploy**. Setiap push ke `main` akan men-deploy ulang secara otomatis.

**Lewat CLI**

```bash
npm i -g vercel
vercel --prod
```

## Struktur proyek

```text
src/
├─ components/
│  ├─ Hero.jsx          # beranda, judul per baris, model 3D
│  ├─ HvacScene.jsx     # unit HVAC three.js, garis ukur, aliran udara
│  ├─ Services.jsx      # seksi pinned dengan model tampak urai
│  ├─ Process.jsx       # alur kerja, scroll horizontal
│  ├─ About.jsx  Projects.jsx  TeamFaq.jsx  Why.jsx  Contact.jsx
│  ├─ Nav.jsx           # header tetap dan progres scroll
│  └─ ui.jsx            # Section, SecHead, SecNo, Draw, Crosshair, Frame, Btn
├─ hooks/scroll.jsx     # usePinned, Parallax, Reveal, CountUp, useMedia
├─ data/
│  ├─ content.js        # seluruh teks dan data situs
│  └─ assets.js         # base URL aset
├─ index.css            # token tema, tone seksi, animasi
└─ main.jsx
public/img/             # salinan lokal aset (cadangan)
docs/                   # tangkapan layar untuk README
```

## Cara kerja singkat

- **Scroll tanpa render ulang.** Progres pinned scroll ditulis ke `stateRef` yang dibaca three.js di tiap frame, sehingga scroll tidak memicu render ulang React.
- **Tone seksi.** Kelas `.tone-dark` dan `.tone-light` mengatur variabel CSS (`--fg`, `--ln`, `--accent`, dan lainnya) yang dipakai komponen lewat utilitas Tailwind seperti `text-fg` dan `border-ln`.
- **Hemat tenaga.** Render 3D berhenti saat di luar layar, dan semua animasi dimatikan untuk pengguna yang memilih mengurangi gerakan.

## Mengubah konten

Seluruh teks (layanan, langkah, proyek, klien, FAQ, kontak) ada di `src/data/content.js`. Mengubahnya tidak memerlukan perubahan komponen.

## Aset gambar

Gambar dimuat dari `https://mpehvac.com/` lewat helper `asset()` di `src/data/assets.js`. Jika situs sumber tidak bisa dijangkau, gambar otomatis memakai salinan lokal di `public/img/` (handler `error` di `src/main.jsx`).

## Catatan hak cipta

Nama, logo, foto, sertifikat, dan teks perusahaan adalah milik PT Mitra Pratama Engineering. Repositori ini belum memiliki lisensi sumber terbuka, sehingga semua hak dicadangkan sampai pemilik repositori menentukan lain.

## Riwayat rilis

### v1.0.0
- Rilis pertama: seluruh seksi, model 3D, pinned scroll, dan tata letak responsif.
- Animasi gambar teknik, garis ukur 3D, aliran udara, dan crosshair koordinat.
- FAQ akordeon yang hanya membuka satu pertanyaan pada satu waktu.
- Siap deploy ke Vercel.
