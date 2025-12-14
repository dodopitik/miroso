import Image from "next/image";
import Link from "next/link";
import { Slide, Fade } from "react-awesome-reveal";

export default function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/hero1.jpeg" // ganti dengan gambar kamu
        alt="Hero Background"
        fill
        priority
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-6">
          <Slide direction="up" triggerOnce>
            <h1 className="text-4xl md:text-6xl font-bold text-white max-w-3xl leading-tight">
              Kecap Tradisonal <br />
              <span className="text-[#dda24e]">Miroso Klaten</span>
            </h1>
          </Slide>

          <Fade delay={300} triggerOnce>
            <p className="mt-6 text-lg md:text-xl text-gray-200 max-w-2xl">
              Kecap manis tradisional khas Klaten yang diracik dengan resep
              turun-temurun, menghadirkan rasa manis gurih alami untuk setiap
              hidangan keluarga.
            </p>
          </Fade>

          <Fade delay={600} triggerOnce>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="#pricing"
                className="bg-[#dda24e] hover:bg-[#c8943f] text-black font-semibold px-8 py-4 rounded-xl transition"
              >
                Mulai Sekarang
              </Link>

              <Link
                href="#demo"
                className="border border-white text-white hover:bg-white hover:text-black font-semibold px-8 py-4 rounded-xl transition"
              >
                Lihat Demo
              </Link>
            </div>
          </Fade>
        </div>
      </div>
    </section>
  );
}
