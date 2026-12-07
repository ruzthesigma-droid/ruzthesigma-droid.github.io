import { Mail, MapPin } from "lucide-react";
import Seo from "../components/Seo";
import TautanSosial from "../components/TautanSosial";
import { kontak } from "../data/kontak";

const DESKRIPSI = "Hubungi Rizky Pratama Wibowo lewat email atau tautan profil profesional.";

export default function Kontak() {
  return (
    <>
      <Seo judul="Kontak | Personal Branding" deskripsi={DESKRIPSI} />

      <section className="mx-auto max-w-[1120px] px-4 py-12 md:px-6 md:py-16">
        <h1 className="text-[32px] font-bold leading-tight text-teks md:text-[40px]">
          Hubungi Saya
        </h1>

        <div className="mt-8 max-w-[70ch]">
          <p className="text-sm font-semibold text-navy-500">Email</p>
          <a
            href={`mailto:${kontak.email}`}
            className="mt-1 inline-flex items-center gap-2 rounded-tombol text-navy transition-colors hover:text-navy-700 hover:underline"
          >
            <Mail className="h-5 w-5 shrink-0 text-navy" aria-hidden="true" />
            {kontak.email}
          </a>

          {kontak.lokasi && (
            <p className="mt-4 flex items-center gap-2 text-teks-sekunder">
              <MapPin className="h-5 w-5 shrink-0 text-navy" aria-hidden="true" />
              {kontak.lokasi}
            </p>
          )}
        </div>

        <h2 className="mt-12 text-[28px] font-semibold text-navy">Profil Profesional</h2>
        <ul className="mt-4 flex flex-col gap-3">
          {kontak.tautanSosial.map((tautan) => (
            <li key={tautan.nama} className="flex items-center gap-3">
              <TautanSosial tautan={tautan} tampilNama />
              <span className="text-sm text-teks-sekunder">{tautan.url}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
