"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Fade, Slide } from "react-awesome-reveal";

type SlideItem = {
  src: string;
  alt: string;
  caption: string;
};

export default function StorySection() {
  const slides: SlideItem[] = useMemo(
    () => [
      {
        src: "/images/story/1.jpeg",
        alt: "Proses tradisional kecap Miroso",
        caption: "Diracik dari resep turun-temurun khas Klaten",
      },
      {
        src: "/images/story/6.jpeg",
        alt: "Kecap Miroso untuk masakan rumahan",
        caption: "Rasa manis-gurih yang pas untuk berbagai hidangan",
      },
      {
        src: "/images/story/3.jpeg",
        alt: "Produk kecap Miroso",
        caption: "Bahan pilihan, rasa konsisten, kualitas terjaga",
      },
      {
        src: "/images/story/2.jpeg",
        alt: "Produk kecap Miroso",
        caption:
          "Diproduksi dari bahan pilihan untuk menjaga rasa dan kualitas.",
      },
      {
        src: "/images/story/4.jpeg",
        alt: "Produk kecap Miroso",
        caption:
          "Rasa manis gurih khas Klaten yang konsisten di setiap sajian.",
      },
      {
        src: "/images/story/5.jpeg",
        alt: "Produk kecap Miroso",
        caption: "Diracik dengan proses tradisional untuk cita rasa autentik.",
      },
    ],
    []
  );

  const [index, setIndex] = useState(0);

  const next = () => setIndex((p) => (p + 1) % slides.length);
  const prev = () => setIndex((p) => (p - 1 + slides.length) % slides.length);

  // Auto-slide (opsional)
  useEffect(() => {
    const t = setInterval(next, 4500);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section id="tentang" className="py-16 md:py-24">
      <div className="container mx-auto px-6">
        <div className="grid gap-10 md:grid-cols-2 items-center">
          {/* Text */}
          <div>
            <Slide direction="up" triggerOnce>
              <h2 className="text-3xl md:text-4xl font-bold">
                Tentang <span className="text-[#dda24e]">Miroso</span>
              </h2>
            </Slide>

            <Fade delay={150} triggerOnce>
              <p className="mt-5 text-base md:text-lg text-gray-600 leading-relaxed">
                Kecap Tradisional Miroso Klaten diproduksi dengan proses yang
                dijaga dari generasi ke generasi. Kami memilih bahan terbaik dan
                meraciknya dengan teliti untuk menghasilkan rasa manis-gurih
                yang khas, cocok untuk masakan rumahan hingga kebutuhan usaha.
              </p>

              <div className="mt-8 space-y-5 border-l-2 border-[#dda24e] pl-6">
                <div>
                  <p className="font-semibold text-gray-900">
                    Resep Turun-temurun
                  </p>
                  <p className="mt-1 text-sm text-gray-600">
                    Cita rasa otentik khas Klaten yang diwariskan dari generasi
                    ke generasi.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-gray-900">Bahan Pilihan</p>
                  <p className="mt-1 text-sm text-gray-600">
                    Seleksi bahan terbaik untuk menjaga kualitas dan rasa tetap
                    konsisten.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-gray-900">
                    Proses Tradisional
                  </p>
                  <p className="mt-1 text-sm text-gray-600">
                    Diolah dengan cara tradisional untuk menjaga cita rasa khas
                    yang autentik.
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-gray-900">Rasa Seimbang</p>
                  <p className="mt-1 text-sm text-gray-600">
                    Perpaduan manis dan gurih yang pas, tidak berlebihan dan
                    nyaman di lidah.
                  </p>
                </div>
              </div>
            </Fade>
          </div>

          {/* Slider */}
          <div className="relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-lg">
              <Image
                key={slides[index].src}
                src={slides[index].src}
                alt={slides[index].alt}
                fill
                priority={index === 0}
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              {/* Gradient + caption */}
              <div className="absolute inset-x-0 bottom-0 p-4 md:p-5 bg-gradient-to-t from-black/70 to-transparent">
                <p className="text-white font-semibold">
                  {slides[index].caption}
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="mt-4 flex items-center justify-between gap-4">
              <button
                onClick={prev}
                className="px-4 py-2 rounded-xl border hover:bg-gray-50 transition"
                aria-label="Sebelumnya"
              >
                ◀
              </button>

              {/* Dots */}
              <div className="flex items-center gap-2">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    className={`h-2.5 w-2.5 rounded-full transition ${
                      i === index ? "bg-[#dda24e]" : "bg-gray-300"
                    }`}
                    aria-label={`Slide ${i + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                className="px-4 py-2 rounded-xl border hover:bg-gray-50 transition"
                aria-label="Berikutnya"
              >
                ▶
              </button>
            </div>

            {/* Small note */}
            <p className="mt-3 text-sm text-gray-500">
              Geser dengan tombol atau klik titik untuk melihat foto lainnya.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
