# Personal Branding

Website profil profesional statis berisi riwayat pendidikan, pengalaman kerja, karya, kontak, dan CV yang dapat diunduh.

## Menjalankan di komputer lokal

1. Pasang dependensi:

   ```
   npm install
   ```

2. Jalankan server pengembangan:

   ```
   npm run dev
   ```

3. Buka alamat lokal yang muncul di terminal, biasanya `http://localhost:5173`.

4. Buat build produksi, lalu pratinjau hasilnya:

   ```
   npm run build
   npm run preview
   ```

Proyek membutuhkan Node.js versi 20.19 atau lebih baru.

## Mengganti isi profil

Semua isi website diubah lewat berkas di dalam proyek, tanpa halaman admin dan tanpa database.

- `src/data/profil.ts`: nama, peran, dan ringkasan singkat.
- `src/data/riwayat.ts`: array `pendidikan` dan `pengalaman`. Isi `periode`, `periodeMulai` (angka tahun untuk urutan), `institusi` atau `jabatan`, `gelar` atau `perusahaan`, dan `deskripsi` opsional maksimal 3 poin.
- `src/data/proyek.ts`: `judul`, `peran`, `tahun` empat digit, `deskripsi` maksimal 160 karakter, `tautan` yang diawali `https://`, dan `gambar` opsional. Proyek diurutkan otomatis dari tahun terbaru. Beranda hanya menampilkan 3 proyek teratas.
- `src/data/kontak.ts`: `email`, `lokasi` opsional, dan `tautanSosial` maksimal 5 entri dengan `url` yang diawali `https://`.

Mengganti gambar dan CV:

- Foto profil: simpan berkas JPG dengan nama `foto-profil.jpg` di folder `public/img/`. Selama berkas belum ada, halaman menampilkan placeholder lingkaran "Foto Profil".
- Tangkapan layar proyek: simpan di `public/img/proyek/`, lalu isi kolom `gambar` pada `src/data/proyek.ts`, misalnya `/img/proyek/kopi-lokal.jpg`. Selama berkas belum ada, kartu memakai placeholder "Tangkapan layar proyek".
- CV: timpa berkas `public/cv/CV-Personal-Branding.pdf` dengan CV asli berformat PDF, maksimal 5 MB. Berkas contoh bawaan proyek ini hanya penanda dan wajib diganti sebelum situs dibagikan.

## Pemeriksaan data saat build

Perintah `npm run build` menjalankan pemeriksaan data lebih dulu. Build berhenti dengan pesan yang jelas bila menemukan:

- tautan sosial atau tautan proyek yang tidak diawali `https://`,
- tautan sosial lebih dari 5,
- deskripsi proyek lebih dari 160 karakter,
- deskripsi riwayat lebih dari 3 poin,
- kolom wajib yang kosong atau `tahun` yang bukan empat digit,
- email yang tidak valid,
- berkas CV yang hilang, lebih dari 5 MB, atau bukan PDF.

Untuk memeriksa data tanpa membuat build, jalankan `npm run cek:data`.

## Deploy ke hosting statis

### Netlify

1. Jalankan `npm run build`.
2. Buka `https://app.netlify.com/drop`.
3. Seret folder `dist` ke halaman tersebut.
4. Situs langsung online. Buat akun gratis bila ingin menyimpan situs dan memakai nama domain sendiri.

Berkas `public/_redirects` sudah disiapkan agar alamat seperti `/riwayat` tetap terbuka saat dimuat langsung.

### Vercel

1. Impor folder proyek ini di `https://vercel.com`.
2. Pilih framework Vite, perintah build `npm run build`, dan folder keluaran `dist`.
3. Berkas `vercel.json` sudah menyiapkan pengalihan rute aplikasi.

### GitHub Pages (dipakai untuk situs ini)

Situs ini sudah disiapkan untuk GitHub Pages lewat GitHub Actions dan online di `https://ruzthesigma-droid.github.io`.

- Setiap push ke cabang `main` menjalankan build dan deploy otomatis lewat `.github/workflows/deploy.yml`.
- Berkas `404.html` dibuat otomatis saat build agar alamat seperti `/riwayat` tetap terbuka saat dimuat langsung.
- Untuk memperbarui isi: ubah berkas data, lalu commit dan push ke `main`. Situs ikut diperbarui beberapa menit kemudian.

Setelah situs online, ganti alamat contoh `https://personal-branding.example` pada `public/sitemap.xml` dan `public/robots.txt` dengan alamat asli, lalu jalankan `npm run build` dan unggah ulang.

## Perintah yang tersedia

- `npm run dev`: menjalankan server pengembangan.
- `npm run build`: memeriksa data, memeriksa tipe, lalu membuat build produksi di folder `dist`.
- `npm run preview`: pratinjau build produksi.
- `npm run lint`: menjalankan pemeriksaan kode.
- `npm run cek:data`: memeriksa data profil tanpa membuat build.

## Catatan privasi

Seluruh isi website bersifat publik. Jangan mencantumkan nomor identitas, nomor rekening, alamat rumah, atau data keuangan di berkas data maupun di CV. Periksa kembali CV sebelum mengunggahnya.

Foto profil dan tangkapan layar sebaiknya dikompres dan memakai format JPG atau WebP agar halaman tetap cepat dimuat.
