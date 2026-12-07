export type Pendidikan = {
  periode: string;
  periodeMulai: number;
  institusi: string;
  gelar: string;
  deskripsi?: string[];
};

export type Pengalaman = {
  periode: string;
  periodeMulai: number;
  jabatan: string;
  perusahaan: string;
  deskripsi?: string[];
};

export type Proyek = {
  judul: string;
  peran: string;
  tahun: number;
  deskripsi: string;
  tautan: string;
  gambar?: string;
};

export type NamaIkon = "linkedin" | "github" | "behance" | "instagram" | "globe";

export type TautanSosial = {
  nama: string;
  url: string;
  ikon: NamaIkon;
};

export type Kontak = {
  email: string;
  lokasi?: string;
  tautanSosial: TautanSosial[];
};