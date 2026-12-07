import type { Pendidikan, Pengalaman } from "./types";

export const pendidikan: Pendidikan[] = [
  {
    periode: "2016 sampai 2020",
    periodeMulai: 2016,
    institusi: "Universitas Bina Nusantara Jakarta",
    gelar: "S1 Sistem Informasi",
    deskripsi: [
      "Fokus mata kuliah desain antarmuka dan pengembangan web.",
      "Anggota himpunan mahasiswa bidang media dan kreatif.",
    ],
  },
  {
    periode: "2013 sampai 2016",
    periodeMulai: 2013,
    institusi: "SMA Negeri 8 Jakarta",
    gelar: "IPA",
    deskripsi: ["Aktif dalam organisasi pecinta alam dan tim kelengkapan acara sekolah."],
  },
];

export const pengalaman: Pengalaman[] = [
  {
    periode: "2022 sampai sekarang",
    periodeMulai: 2022,
    jabatan: "Frontend Developer",
    perusahaan: "PT Nusa Digital Kreatif",
    deskripsi: [
      "Membangun antarmuka aplikasi web untuk klien ritel dan UMKM.",
      "Mengubah desain menjadi komponen React dengan Tailwind CSS.",
      "Menjaga konsistensi gaya dan aksesibilitas pada tiap layar.",
    ],
  },
  {
    periode: "2020 sampai 2022",
    periodeMulai: 2020,
    jabatan: "UI/UX Designer Junior",
    perusahaan: "CV Lentera Solusi Teknologi",
    deskripsi: [
      "Menyusun alur pengguna dan kerangka antarmuka untuk aplikasi layanan jasa.",
      "Membuat prototipe dan melakukan uji pakai dengan pengguna.",
    ],
  },
];
