"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const router = useRouter();

  const handleSearch = () => {
    if (!search.trim()) return;
    router.push(`/feature?search=${encodeURIComponent(search)}`);
    setSearch("");
    setOpen(false);
  };

  return (
    <div className="w-full bg-[#F6E4CB] shadow-xl top-0 z-50 ">
      <div className="mx-auto max-w-7xl px-2 py-2 sm:px-4 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Image
              src="/images/TIKET.png"
              alt="Miroso Logo"
              width={150}
              height={150}
              priority
            />
            <h1 className="font-semibold hidden md:block text-[#dda24e]">
              Kecap Miroso Klaten
            </h1>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/">Home</Link>
            <Link href="/#about">About</Link>
            <Link href="/feature">Varian</Link>
            <Link href="/#testimoni">Testimoni</Link>
            <Link href="/#contact">Contact</Link>
          </nav>

          {/* Search Desktop */}
          <div className="hidden md:block">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Cari produk…"
              className="rounded-md px-3 py-1.5 outline-none border focus:ring-2 focus:ring-[#dda24e]"
            />
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <div className="space-y-1">
              <span className="block h-0.5 w-6 bg-black" />
              <span className="block h-0.5 w-6 bg-black" />
              <span className="block h-0.5 w-6 bg-black" />
            </div>
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden mt-4 space-y-3">
            <Link href="/" onClick={() => setOpen(false)}>
              Home
            </Link>
            <Link href="/#about" onClick={() => setOpen(false)}>
              About
            </Link>
            <Link href="/feature" onClick={() => setOpen(false)}>
              Varian
            </Link>
            <Link href="/#testimoni" onClick={() => setOpen(false)}>
              Testimoni
            </Link>
            <Link href="/#contact" onClick={() => setOpen(false)}>
              Contact
            </Link>

            {/* Search Mobile */}
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Cari produk…"
              className="w-full rounded-md px-3 py-2 outline-none border focus:ring-2 focus:ring-[#dda24e]"
            />
          </div>
        )}
      </div>
    </div>
  );
}
