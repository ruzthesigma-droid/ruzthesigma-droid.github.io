import { useState } from "react";
import { ExternalLink } from "lucide-react";
import type { Proyek as ProyekTipe } from "../data/types";

type KartuProyekProps = {
  proyek: ProyekTipe;
};

function GambarProyek({ src, alt }: { src?: string; alt: string }) {
  const [gagal, setGagal] = useState(false);
  const tampilGambar = Boolean(src) && !gagal;

  return (
    <div className="relative aspect-[16/10] overflow-hidden border-b border-garis bg-latar-seling">
      <div
        aria-hidden={tampilGambar || undefined}
        className="absolute inset-0 flex items-center justify-center"
      >
        <span className="text-sm text-teks-sekunder">Tangkapan layar proyek</span>
      </div>
      {tampilGambar && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setGagal(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}

export default function KartuProyek({ proyek }: KartuProyekProps) {
  return (
    <a
      href={proyek.tautan}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col overflow-hidden rounded-kartu border border-garis bg-white shadow-kartu transition-colors hover:border-navy-300 focus-visible:outline-white"
    >
      <GambarProyek src={proyek.gambar} alt={`Tangkapan layar ${proyek.judul}`} />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-sm font-semibold text-navy-500">
          {proyek.peran} · {proyek.tahun}
        </p>
        <h3 className="text-[20px] font-semibold leading-snug text-teks group-hover:underline">
          {proyek.judul}
        </h3>
        <p className="text-sm text-teks-sekunder">{proyek.deskripsi}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-navy">
          Lihat proyek
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </a>
  );
}
