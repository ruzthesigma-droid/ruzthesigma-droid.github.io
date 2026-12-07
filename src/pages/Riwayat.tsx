import ItemRiwayat from "../components/ItemRiwayat";
import Seo from "../components/Seo";
import { pengalaman, pendidikan } from "../data/riwayat";
import { urutkanPengalaman, urutkanPendidikan } from "../data/urutan";

const DESKRIPSI =
  "Riwayat pendidikan dan pengalaman kerja Rizky Pratama Wibowo dari tahun ke tahun.";

export default function Riwayat() {
  const daftarPendidikan = urutkanPendidikan(pendidikan);
  const daftarPengalaman = urutkanPengalaman(pengalaman);

  return (
    <>
      <Seo
        judul="Riwayat Pendidikan dan Pengalaman Kerja | Personal Branding"
        deskripsi={DESKRIPSI}
      />

      <section className="mx-auto max-w-[1120px] px-4 py-12 md:px-6 md:py-16">
        <h1 className="text-[32px] font-bold leading-tight text-teks md:text-[40px]">Riwayat</h1>

        <h2 className="mt-10 text-[28px] font-semibold text-navy">Riwayat Pendidikan</h2>
        {daftarPendidikan.length === 0 ? (
          <p className="mt-4 text-teks-sekunder">Belum ada riwayat pendidikan yang ditampilkan.</p>
        ) : (
          <ul className="mt-4">
            {daftarPendidikan.map((item) => (
              <ItemRiwayat
                key={`${item.institusi}-${item.periodeMulai}`}
                periode={item.periode}
                judul={item.institusi}
                subjudul={item.gelar}
                deskripsi={item.deskripsi}
              />
            ))}
          </ul>
        )}
      </section>

      <section className="bg-latar-seling">
        <div className="mx-auto max-w-[1120px] px-4 py-12 md:px-6 md:py-16">
          <h2 className="text-[28px] font-semibold text-navy">Pengalaman Kerja</h2>
          {daftarPengalaman.length === 0 ? (
            <p className="mt-4 text-teks-sekunder">Belum ada pengalaman kerja yang ditampilkan.</p>
          ) : (
            <ul className="mt-4">
              {daftarPengalaman.map((item) => (
                <ItemRiwayat
                  key={`${item.perusahaan}-${item.periodeMulai}`}
                  periode={item.periode}
                  judul={item.jabatan}
                  subjudul={item.perusahaan}
                  deskripsi={item.deskripsi}
                />
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
