"use client";

import { Fade, Slide } from "react-awesome-reveal";

const features = [
  {
    icon: "🌾",
    title: "Bahan Pilihan",
    desc: "Seleksi bahan terbaik untuk menjaga kualitas, aroma, dan rasa tetap konsisten.",
  },
  {
    icon: "🍶",
    title: "Resep Turun-temurun",
    desc: "Diracik dari resep tradisional khas Klaten yang dijaga dari generasi ke generasi.",
  },
  {
    icon: "🔥",
    title: "Proses Tradisional",
    desc: "Diolah dengan proses yang teliti untuk menghasilkan kecap manis gurih yang autentik.",
  },
  {
    icon: "🍽️",
    title: "Cocok untuk Berbagai Masakan",
    desc: "Pas untuk masakan rumahan, UMKM, hingga kebutuhan dapur profesional.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="keunggulan" className="py-16 md:py-24 bg-[#fbf8f3]">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl">
          <Slide direction="up" triggerOnce>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Kenapa pilih <span className="text-[#dda24e]">Miroso</span>?
            </h2>
          </Slide>
          <Fade delay={150} triggerOnce>
            <p className="mt-4 text-gray-600">
              Keunggulan yang membuat Kecap Tradisional Miroso Klaten jadi
              pilihan untuk rasa yang lebih “nendang” di setiap masakan.
            </p>
          </Fade>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <Fade key={f.title} delay={150 + i * 80} triggerOnce>
              <div className="group rounded-2xl bg-white p-6 shadow-sm border border-black/5 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#dda24e]/20 text-[#dda24e] text-xl">
                  {f.icon}
                </div>
                <h3 className="mt-4 font-semibold text-gray-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {f.desc}
                </p>
              </div>
            </Fade>
          ))}
        </div>

        <Fade delay={500} triggerOnce>
          <div className="mt-10 rounded-2xl bg-white border border-black/5 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-gray-900">
                Siap bikin masakan makin mantap?
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Pesan Kecap Miroso sekarang, bisa untuk rumah tangga maupun
                usaha.
              </p>
            </div>
            <a
              href="https://api.whatsapp.com/send/?phone=62895363076706&text=Halo%2C+saya+mau+pesan+Kecap+Miroso+Klaten"
              className="inline-flex items-center justify-center rounded-xl bg-[#dda24e] px-6 py-3 font-semibold text-black hover:opacity-90 transition"
            >
              Pesan via WhatsApp
            </a>
          </div>
        </Fade>
      </div>
    </section>
  );
}
