# Portfolio · Afratsin Wiradhiyaa Asaari

Website portofolio pribadi, dibangun dengan **React 19 + Vite**.

## Menjalankan

```bash
npm install      # sekali saja
npm run dev      # server pengembangan di http://localhost:5173
npm run build    # build produksi ke folder dist/
npm run preview  # lihat hasil build
```

## Mengubah konten

Semua teks, skill, proyek, dan kontak ada di **`src/data/profile.js`**. Untuk menambah proyek:

1. Simpan screenshot (sebaiknya `.webp`, lebar sekitar 1600px) di `src/assets/projects/`.
2. Import gambarnya di bagian atas `profile.js`, lalu tambahkan objek baru ke array `projects`.
3. Isi `tags` (misalnya `['React', 'Node.js']`) jika ingin menampilkan label teknologi.

## Struktur

```
src/
  components/   Satu file per section (Navbar, Hero, About, Skills, Projects, Contact, Footer)
  hooks/        useTheme (mode gelap/terang), useActiveSection (menu aktif saat scroll)
  data/         profile.js: semua konten
  styles/       global.css: design token (warna, radius, shadow) dan styling
  assets/       Gambar proyek
```

## Deploy

Push ke branch `main` akan otomatis build dan deploy ke GitHub Pages lewat `.github/workflows/deploy.yml`.
Pastikan di **Settings → Pages → Source** repo ini dipilih **GitHub Actions**.
