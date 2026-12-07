import { existsSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const AKAR = process.cwd();
const BERKAS_CV = "public/cv/CV-Personal-Branding.pdf";
const BATAS_TAUTAN = 5;
const BATAS_CV = 5 * 1024 * 1024;
const IKON_VALID = ["linkedin", "github", "behance", "instagram", "globe"];
const kesalahan = [];

function periksa(syarat, pesan) {
  if (!syarat) {
    kesalahan.push(pesan);
  }
}

function teksTerisi(nilai) {
  return typeof nilai === "string" && nilai.trim().length > 0;
}

async function muatData(berkas) {
  try {
    return await import(pathToFileURL(resolve(AKAR, berkas)).href);
  } catch (error) {
    kesalahan.push(`Gagal membaca ${berkas}: ${error.message}`);
    return null;
  }
}

const modulRiwayat = await muatData("src/data/riwayat.ts");
const modulProyek = await muatData("src/data/proyek.ts");
const modulKontak = await muatData("src/data/kontak.ts");

if (modulRiwayat) {
  const { pendidikan, pengalaman } = modulRiwayat;

  periksa(Array.isArray(pendidikan), "src/data/riwayat.ts: pendidikan harus berupa array.");
  if (Array.isArray(pendidikan)) {
    pendidikan.forEach((item, i) => {
      const pos = `src/data/riwayat.ts pendidikan[${i}]`;
      periksa(teksTerisi(item?.periode), `${pos}: kolom periode wajib diisi.`);
      periksa(
        Number.isInteger(item?.periodeMulai),
        `${pos}: kolom periodeMulai wajib berupa angka bulat.`,
      );
      periksa(teksTerisi(item?.institusi), `${pos}: kolom institusi wajib diisi.`);
      periksa(teksTerisi(item?.gelar), `${pos}: kolom gelar wajib diisi.`);
      periksa(
        item?.deskripsi === undefined ||
          (Array.isArray(item.deskripsi) && item.deskripsi.length <= 3),
        `${pos}: deskripsi maksimal 3 poin.`,
      );
    });
  }

  periksa(Array.isArray(pengalaman), "src/data/riwayat.ts: pengalaman harus berupa array.");
  if (Array.isArray(pengalaman)) {
    pengalaman.forEach((item, i) => {
      const pos = `src/data/riwayat.ts pengalaman[${i}]`;
      periksa(teksTerisi(item?.periode), `${pos}: kolom periode wajib diisi.`);
      periksa(
        Number.isInteger(item?.periodeMulai),
        `${pos}: kolom periodeMulai wajib berupa angka bulat.`,
      );
      periksa(teksTerisi(item?.jabatan), `${pos}: kolom jabatan wajib diisi.`);
      periksa(teksTerisi(item?.perusahaan), `${pos}: kolom perusahaan wajib diisi.`);
      periksa(
        item?.deskripsi === undefined ||
          (Array.isArray(item.deskripsi) && item.deskripsi.length <= 3),
        `${pos}: deskripsi maksimal 3 poin.`,
      );
    });
  }
}

if (modulProyek) {
  const { proyek } = modulProyek;

  periksa(Array.isArray(proyek), "src/data/proyek.ts: proyek harus berupa array.");
  if (Array.isArray(proyek)) {
    proyek.forEach((item, i) => {
      const pos = `src/data/proyek.ts proyek[${i}]`;
      periksa(teksTerisi(item?.judul), `${pos}: kolom judul wajib diisi.`);
      periksa(teksTerisi(item?.peran), `${pos}: kolom peran wajib diisi.`);
      periksa(
        Number.isInteger(item?.tahun) && item.tahun >= 1000 && item.tahun <= 9999,
        `${pos}: kolom tahun wajib berupa angka empat digit.`,
      );
      const panjangDeskripsi = typeof item?.deskripsi === "string" ? item.deskripsi.length : 0;
      periksa(
        teksTerisi(item?.deskripsi) && panjangDeskripsi <= 160,
        `${pos}: deskripsi wajib diisi dan maksimal 160 karakter (saat ini ${panjangDeskripsi} karakter).`,
      );
      periksa(
        typeof item?.tautan === "string" && item.tautan.startsWith("https://"),
        `${pos}: tautan wajib diawali https:// (saat ini "${item?.tautan ?? ""}").`,
      );
    });
  }
}

if (modulKontak) {
  const { kontak } = modulKontak;

  periksa(
    typeof kontak?.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(kontak.email),
    `src/data/kontak.ts: email wajib diisi dengan format yang valid (saat ini "${kontak?.email ?? ""}").`,
  );

  periksa(
    Array.isArray(kontak?.tautanSosial),
    "src/data/kontak.ts: tautanSosial harus berupa array.",
  );
  if (Array.isArray(kontak?.tautanSosial)) {
    periksa(
      kontak.tautanSosial.length <= BATAS_TAUTAN,
      `src/data/kontak.ts: tautanSosial berisi ${kontak.tautanSosial.length} tautan. Maksimal ${BATAS_TAUTAN} tautan.`,
    );
    kontak.tautanSosial.forEach((tautan, i) => {
      const pos = `src/data/kontak.ts tautanSosial[${i}]`;
      periksa(teksTerisi(tautan?.nama), `${pos}: kolom nama wajib diisi.`);
      periksa(
        typeof tautan?.url === "string" && tautan.url.startsWith("https://"),
        `${pos}: url wajib diawali https:// (saat ini "${tautan?.url ?? ""}").`,
      );
      periksa(
        IKON_VALID.includes(tautan?.ikon),
        `${pos}: ikon wajib salah satu dari ${IKON_VALID.join(", ")} (saat ini "${tautan?.ikon ?? ""}").`,
      );
    });
  }
}

const jalurCv = resolve(AKAR, BERKAS_CV);
if (!existsSync(jalurCv)) {
  kesalahan.push(
    `Berkas CV tidak ditemukan: ${BERKAS_CV}. Unggah berkas PDF dengan nama tersebut.`,
  );
} else {
  const ukuran = statSync(jalurCv).size;
  periksa(
    ukuran <= BATAS_CV,
    `Berkas ${BERKAS_CV} berukuran ${(ukuran / 1024 / 1024).toFixed(1)} MB, melebihi batas 5 MB.`,
  );
  const kepala = readFileSync(jalurCv).subarray(0, 5).toString("latin1");
  periksa(kepala === "%PDF-", `Berkas ${BERKAS_CV} bukan PDF yang valid.`);
}

if (kesalahan.length > 0) {
  console.error("Pemeriksaan data gagal. Perbaiki hal berikut:\n");
  kesalahan.forEach((pesan, i) => console.error(`  ${i + 1}. ${pesan}`));
  console.error("\nBuild dihentikan.");
  process.exit(1);
}

console.log("Pemeriksaan data lolos: riwayat, proyek, kontak, dan berkas CV valid.");
