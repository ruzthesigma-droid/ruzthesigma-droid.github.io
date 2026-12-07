import KartuProyek from "../components/KartuProyek";
import Seo from "../components/Seo";
import { proyek } from "../data/proyek";
import { urutkanProyek } from "../data/urutan";

const DESKRIPSI =
  "Kumpulan proyek UI/UX dan frontend terbaru Rizky Pratama Wibowo beserta tautan ke setiap proyek.";

export default function Proyek() {
  const daftarProyek = urutkanProyek(proyek);

  return (
    <>
      <Seo judul="Karya dan Proyek Terbaru | Personal Branding" deskripsi={DESKRIPSI} />

      <section className="mx-auto max-w-[1120px] px-4 py-12 md:px-6 md:py-16">
        <h1 className="text-[32px] font-bold leading-tight text-teks md:text-[40px]">
          Karya dan Proyek
        </h1>

        {daftarProyek.length === 0 ? (
          <p className="mt-6 text-teks-sekunder">Belum ada proyek yang ditampilkan.</p>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {daftarProyek.map((item) => (
              <KartuProyek key={item.judul} proyek={item} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
