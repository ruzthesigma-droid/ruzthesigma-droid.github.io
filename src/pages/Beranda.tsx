import { Download } from "lucide-react";
import KartuProyek from "../components/KartuProyek";
import Seo from "../components/Seo";
import TautanSosial from "../components/TautanSosial";
import { kontak } from "../data/kontak";
import { profil } from "../data/profil";
import { proyek } from "../data/proyek";
import { urutkanProyek } from "../data/urutan";

const DESKRIPSI =
  "Profil, riwayat pendidikan, pengalaman kerja, dan karya terbaru Rizky Pratama Wibowo, UI/UX Designer dan Frontend Developer di Jakarta.";

export default function Beranda() {
  const tigaTerbaru = urutkanProyek(proyek).slice(0, 3);

  return (
    <>
      <Seo
        judul="Personal Branding | Profil Profesional Rizky Pratama Wibowo"
        deskripsi={DESKRIPSI}
        ogGambar="/img/foto-profil.jpg"
      />

      <section className="mx-auto max-w-[1120px] px-4 py-12 md:px-6 md:py-20">
        <div className="flex flex-col items-start gap-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-[70ch]">
            <p className="text-sm font-semibold uppercase tracking-wider text-navy-500">{profil.peran}</p>
            <h1 className="mt-2 text-[32px] font-bold leading-tight text-teks md:text-[40px]">
              {profil.nama}
            </h1>
            <p className="mt-4 text-teks-sekunder">{profil.ringkasan}</p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="/cv/CV-Personal-Branding.pdf"
                download
                className="inline-flex items-center gap-2 rounded-tombol bg-navy px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-700 focus-visible:outline-white"
              >
                <Download className="h-5 w-5" aria-hidden="true" />
                Unduh CV (PDF)
              </a>
              <ul className="flex flex-wrap items-center gap-5" aria-label="Profil profesional">
                {kontak.tautanSosial.map((tautan) => (
                  <li key={tautan.nama}>
                    <TautanSosial tautan={tautan} tampilNama />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            role="img"
            aria-label="Foto profil pemilik"
            className="flex h-40 w-40 shrink-0 items-center justify-center rounded-full border border-garis bg-latar-seling text-sm text-teks-sekunder md:h-48 md:w-48"
          >
            Foto Profil
          </div>
        </div>
      </section>

      <section className="bg-latar-seling">
        <div className="mx-auto max-w-[1120px] px-4 py-12 md:px-6 md:py-16">
          <h2 className="text-[28px] font-semibold text-navy">Karya Terbaru</h2>

          {tigaTerbaru.length === 0 ? (
            <p className="mt-6 text-teks-sekunder">Belum ada proyek yang ditampilkan.</p>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {tigaTerbaru.map((item) => (
                <KartuProyek key={item.judul} proyek={item} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
