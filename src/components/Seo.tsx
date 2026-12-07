import { useEffect } from "react";

type SeoProps = {
  judul: string;
  deskripsi: string;
  ogGambar?: string;
};

function setMeta(selector: string, atribut: string, nilai: string) {
  let elemen = document.querySelector<HTMLMetaElement>(selector);
  if (!elemen) {
    elemen = document.createElement("meta");
    elemen.setAttribute(atribut, selector.replace(/^meta\[[^=]+="|"\]$/g, ""));
    document.head.appendChild(elemen);
  }
  elemen.setAttribute("content", nilai);
}

export default function Seo({ judul, deskripsi, ogGambar }: SeoProps) {
  useEffect(() => {
    document.title = judul;
    setMeta('meta[name="description"]', "name", deskripsi);
    setMeta('meta[property="og:title"]', "property", judul);
    setMeta('meta[property="og:description"]', "property", deskripsi);
    if (ogGambar) {
      setMeta('meta[property="og:image"]', "property", ogGambar);
    }
  }, [judul, deskripsi, ogGambar]);

  return null;
}
