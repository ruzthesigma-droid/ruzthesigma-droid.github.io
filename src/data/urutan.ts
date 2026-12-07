import type { Pendidikan, Pengalaman, Proyek } from "./types";

export function urutkanPendidikan(data: Pendidikan[]): Pendidikan[] {
  return [...data].sort((a, b) => b.periodeMulai - a.periodeMulai);
}

export function urutkanPengalaman(data: Pengalaman[]): Pengalaman[] {
  return [...data].sort((a, b) => b.periodeMulai - a.periodeMulai);
}

export function urutkanProyek(data: Proyek[]): Proyek[] {
  return [...data].sort((a, b) => b.tahun - a.tahun);
}