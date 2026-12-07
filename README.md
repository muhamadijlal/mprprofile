# PT Mitra Pratama Engineering — Company Profile

Company profile bertema blueprint untuk PT Mitra Pratama Engineering (HVAC, tata udara, elektrikal).

**Stack:** React 19 · Tailwind CSS 4 · three.js · Vite 8

## Menjalankan

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # hasil di dist/
npm run preview   # uji hasil build
```

## Deploy (Vercel)

Vercel mendeteksi Vite otomatis (lihat `vercel.json`):

1. Import repo ini di Vercel (Add New → Project).
2. Framework Preset: **Vite**, Build Command: `npm run build`, Output: `dist`.
3. Deploy.

## Aset gambar

Gambar dimuat dari situs sumber `https://mpehvac.com/` lewat helper `asset()` di `src/data/assets.js`.
Bila situs sumber tidak bisa dijangkau, gambar otomatis memakai salinan lokal di `public/img/`
(lihat handler `error` di `src/main.jsx`).
