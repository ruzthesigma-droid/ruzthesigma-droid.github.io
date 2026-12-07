import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { kontak } from "../data/kontak";
import { profil } from "../data/profil";
import TautanSosial from "./TautanSosial";

const MENU = [
  { teks: "Beranda", ke: "/" },
  { teks: "Riwayat", ke: "/riwayat" },
  { teks: "Karya & Proyek", ke: "/proyek" },
  { teks: "Kontak", ke: "/kontak" },
];

const TAHUN = new Date().getFullYear();

function kelasTautan({ isActive }: { isActive: boolean }) {
  return [
    "rounded-tombol px-3 py-2 text-sm font-medium transition-colors",
    isActive
      ? "text-white underline underline-offset-4 focus-visible:outline-white"
      : "text-navy-100 hover:text-white hover:underline focus-visible:outline-white",
  ].join(" ");
}

export default function Layout() {
  const [menuTerbuka, setMenuTerbuka] = useState(false);
  const lokasi = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [lokasi.pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-tombol focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-navy"
      >
        Lewati ke konten
      </a>

      <header className="bg-navy text-white">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between px-4 py-4 md:px-6">
          <Link
            to="/"
            onClick={() => setMenuTerbuka(false)}
            className="rounded-tombol text-lg font-bold tracking-tight text-white hover:underline focus-visible:outline-white"
          >
            Personal Branding
          </Link>

          <nav aria-label="Menu utama" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {MENU.map((item) => (
                <li key={item.ke}>
                  <NavLink to={item.ke} className={kelasTautan} end={item.ke === "/"}>
                    {item.teks}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => setMenuTerbuka((buka) => !buka)}
            aria-expanded={menuTerbuka}
            aria-controls="menu-mobile"
            className="inline-flex items-center gap-2 rounded-tombol px-3 py-2 text-sm font-medium text-white hover:bg-navy-700 focus-visible:outline-white md:hidden"
          >
            {menuTerbuka ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
            {menuTerbuka ? "Tutup menu" : "Buka menu"}
          </button>
        </div>

        {menuTerbuka && (
          <nav id="menu-mobile" aria-label="Menu utama ponsel" className="border-t border-navy-700 md:hidden">
            <ul className="mx-auto flex max-w-[1120px] flex-col px-4 py-2 md:px-6">
              {MENU.map((item) => (
                <li key={item.ke}>
                  <NavLink
                    to={item.ke}
                    className={kelasTautan}
                    end={item.ke === "/"}
                    onClick={() => setMenuTerbuka(false)}
                  >
                    {item.teks}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <main id="konten-utama" className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-navy-900 text-white">
        <div className="mx-auto max-w-[1120px] px-4 py-10 md:px-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <ul className="flex flex-wrap items-center gap-5" aria-label="Media sosial">
              {kontak.tautanSosial.map((tautan) => (
                <li key={tautan.nama}>
                  <span className="[&_a]:text-navy-200 [&_a:hover]:text-white">
                    <TautanSosial tautan={tautan} tampilNama />
                  </span>
                </li>
              ))}
            </ul>
            <a
              href={`mailto:${kontak.email}`}
              className="rounded-tombol text-sm text-navy-200 transition-colors hover:text-white hover:underline focus-visible:outline-white"
            >
              {kontak.email}
            </a>
          </div>
          <p className="mt-8 border-t border-navy-700 pt-6 text-sm text-navy-200">
            Hak cipta {TAHUN} {profil.nama}. Seluruh hak dilindungi.
          </p>
        </div>
      </footer>
    </div>
  );
}
