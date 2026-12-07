type ItemRiwayatProps = {
  periode: string;
  judul: string;
  subjudul: string;
  deskripsi?: string[];
};

export default function ItemRiwayat({ periode, judul, subjudul, deskripsi }: ItemRiwayatProps) {
  return (
    <li className="grid gap-1 border-b border-garis py-6 last:border-b-0 md:grid-cols-[160px_1fr] md:gap-8">
      <p className="text-sm font-semibold text-navy-500">{periode}</p>
      <div>
        <h3 className="text-[20px] font-semibold leading-snug text-teks">{judul}</h3>
        <p className="text-teks-sekunder">{subjudul}</p>
        {deskripsi && deskripsi.length > 0 && (
          <ul className="mt-3 list-disc space-y-1 pl-5 text-teks-sekunder">
            {deskripsi.map((poin) => (
              <li key={poin}>{poin}</li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}
