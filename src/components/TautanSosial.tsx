import type { TautanSosial as TautanSosialTipe } from "../data/types";
import IkonSosial from "./IkonSosial";

type TautanSosialProps = {
  tautan: TautanSosialTipe;
  tampilNama?: boolean;
};

export default function TautanSosial({ tautan, tampilNama = false }: TautanSosialProps) {
  return (
    <a
      href={tautan.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Buka ${tautan.nama} di tab baru`}
      className="inline-flex items-center gap-2 rounded-tombol text-sm font-medium text-navy transition-colors hover:text-navy-700 hover:underline focus-visible:outline-white"
    >
      <IkonSosial nama={tautan.ikon} className="h-5 w-5 shrink-0" />
      {tampilNama && <span>{tautan.nama}</span>}
    </a>
  );
}
