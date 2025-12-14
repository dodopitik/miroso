"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { Fade, Slide } from "react-awesome-reveal";

type Testi = {
  quote: string;
  name: string;
  role?: string;
  img: string;
};

export default function Testimonials() {
  const items: Testi[] = useMemo(
    () => [
      {
        quote:
          "Rasanya beda, manisnya pas dan wangi. Sudah langganan bertahun-tahun.",
        name: "Pelanggan Klaten",
        role: "Rumah Tangga",
        img: "/images/testimonials/1.jpg",
      },
      {
        quote:
          "Untuk masakan warung jadi lebih mantap. Warna dan rasanya konsisten.",
        name: "Pemilik Warung",
        role: "UMKM Kuliner",
        img: "/images/testimonials/2.jpg",
      },
      {
        quote:
          "Cocok untuk berbagai menu. Kami pakai rutin karena kualitasnya terjaga.",
        name: "Dapur Usaha",
        role: "Katering / Restoran",
        img: "/images/testimonials/3.jpg",
      },
      {
        quote:
          "Diproduksi oleh UMKM lokal Klaten. Rasanya autentik dan pelayanannya cepat.",
        name: "Pelanggan Setia",
        role: "Repeat Order",
        img: "/images/testimonials/4.jpg",
      },
    ],
    []
  );

  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const next = () => setIndex((p) => (p + 1) % items.length);
  const prev = () => setIndex((p) => (p - 1 + items.length) % items.length);

  // Swipe (mobile)
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    let startX = 0;
    let deltaX = 0;

    const start = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
      deltaX = 0;
    };
    const move = (e: TouchEvent) => {
      deltaX = e.touches[0].clientX - startX;
    };
    const end = () => {
      if (Math.abs(deltaX) > 50) deltaX < 0 ? next() : prev();
    };

    el.addEventListener("touchstart", start, { passive: true });
    el.addEventListener("touchmove", move, { passive: true });
    el.addEventListener("touchend", end);

    return () => {
      el.removeEventListener("touchstart", start);
      el.removeEventListener("touchmove", move);
      el.removeEventListener("touchend", end);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section id="testimoni" className="py-16 md:py-24 bg-[#fbf8f3]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto">
          <Slide direction="up" triggerOnce>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Testimoni & <span className="text-[#dda24e]">Kepercayaan</span>
            </h2>
          </Slide>
          <Fade delay={150} triggerOnce>
            <p className="mt-4 text-gray-600">
              Pengalaman pelanggan yang mempercayai Kecap Tradisional Miroso
              Klaten.
            </p>
          </Fade>
        </div>

        {/* Slider */}
        <div className="mt-10 max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-3xl bg-white border border-black/10 shadow-sm">
            <div
              ref={trackRef}
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {items.map((t, i) => (
                <div key={i} className="w-full flex-none p-8 md:p-12">
                  <div className="mx-auto max-w-2xl text-center">
                    {/* Avatar */}
                    <div className="mx-auto h-20 w-20 rounded-full overflow-hidden border-2 border-[#dda24e]/40">
                      <Image
                        src={t.img}
                        alt={t.name}
                        width={160}
                        height={160}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <p className="mt-6 text-base md:text-xl leading-relaxed text-gray-800">
                      “{t.quote}”
                    </p>

                    <div className="mt-4">
                      <p className="font-semibold text-gray-900">{t.name}</p>
                      {t.role && (
                        <p className="text-sm text-gray-600">{t.role}</p>
                      )}
                    </div>

                    <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#dda24e]/10 px-4 py-2 text-xs md:text-sm text-gray-700">
                      ✔ UMKM Lokal Klaten
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              onClick={prev}
              className="h-11 w-11 rounded-full border bg-white hover:bg-gray-50 transition"
            >
              ←
            </button>

            <div className="flex gap-2">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-2.5 w-2.5 rounded-full ${
                    i === index ? "bg-[#dda24e]" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="h-11 w-11 rounded-full border bg-white hover:bg-gray-50 transition"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
