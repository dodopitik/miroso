"use client";

import Image from "next/image";
import { Fade, Slide } from "react-awesome-reveal";

type Variant = {
  name: string;
  size: string;
  for: string[];
  desc: string;
  price?: string;
  img: string;
};

const variants: Variant[] = [
  {
    name: "Botol Sedang",
    size: "± 620 ml",
    for: ["Rumah Tangga", "UMKM"],
    desc: "Ukuran favorit untuk pemakaian rutin dan usaha kecil seperti warung makan.",
    price: "Rp 28.000",
    img: "/images/variant/5.png",
  },
  {
    name: "Jerigen 5L",
    size: "± 5.000 ml",
    for: ["UMKM", "Restoran"],
    desc: "Solusi hemat untuk kebutuhan dapur skala besar dan usaha kuliner.",
    price: "Rp 40.000",
    img: "/images/variant/2.png",
  },
  {
    name: "Jerigen 5L",
    size: "± 5.000 ml",
    for: ["UMKM", "Restoran"],
    desc: "Solusi hemat untuk kebutuhan dapur skala besar dan usaha kuliner.",
    price: "Rp 40.000",
    img: "/images/variant/3.png",
  },
];

export default function ProductVariants() {
  const wa = (variantName: string) =>
    `https://api.whatsapp.com/send/?phone=62895363076706&text=${encodeURIComponent(
      `Halo, saya mau pesan Kecap Miroso Klaten - ${variantName}. Bisa info stok dan ongkir?`
    )}`;

  return (
    <section id="produk" className="py-16 md:py-24 bg-[#fbf8f3]">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl">
          <Slide direction="up" triggerOnce>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Varian Produk & <span className="text-[#dda24e]">Ukuran</span>
            </h2>
          </Slide>
          <Fade delay={150} triggerOnce>
            <p className="mt-4 text-gray-600">
              Pilih ukuran yang sesuai untuk rumah tangga, UMKM, atau dapur
              restoran.
            </p>
          </Fade>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {variants.map((v, i) => (
            <Fade key={v.name} delay={150 + i * 100} triggerOnce>
              <div className="group overflow-hidden rounded-2xl bg-white border border-black/10 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                {/* IMAGE */}
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={v.img}
                    alt={v.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-6">
                  <p className="text-sm text-gray-500">{v.size}</p>
                  <h3 className="mt-1 text-xl font-bold text-gray-900">
                    {v.name}
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {v.for.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs rounded-full bg-[#dda24e]/15 px-3 py-1 font-medium text-[#9a6f22]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-gray-600">
                    {v.desc}
                  </p>

                  <div className="mt-5 flex items-center justify-between">
                    <p className="text-lg font-bold text-gray-900">
                      {v.price ?? "Tanya harga"}
                    </p>
                    <a
                      href={wa(v.name)}
                      className="rounded-xl bg-[#dda24e] px-4 py-2 text-sm font-semibold text-black hover:opacity-90 transition"
                    >
                      Pesan
                    </a>
                  </div>
                </div>
              </div>
            </Fade>
          ))}
        </div>
      </div>
    </section>
  );
}
