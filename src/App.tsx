import { Link, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Beranda from "./pages/Beranda";
import Kontak from "./pages/Kontak";
import Proyek from "./pages/Proyek";
import Riwayat from "./pages/Riwayat";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Beranda />} />
        <Route path="/riwayat" element={<Riwayat />} />
        <Route path="/proyek" element={<Proyek />} />
        <Route path="/kontak" element={<Kontak />} />
        <Route
          path="*"
          element={
            <section className="mx-auto max-w-[1120px] px-4 py-16 md:px-6">
              <h1 className="text-[32px] font-bold text-teks md:text-[40px]">
                Halaman tidak ditemukan
              </h1>
              <p className="mt-4 text-teks-sekunder">
                Halaman yang Anda cari tidak tersedia.{" "}
                <Link to="/" className="font-semibold text-navy hover:underline">
                  Kembali ke Beranda
                </Link>
                .
              </p>
            </section>
          }
        />
      </Route>
    </Routes>
  );
}
