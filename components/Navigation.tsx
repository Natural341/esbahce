"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname?.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-lg">
      <div className="container mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-4 hover:scale-105 transition-transform duration-300 group">
            <div className="relative">
              <Image
                src="/logo.png"
                alt="Esbahçe Logo"
                width={150}
                height={150}
                className="object-contain drop-shadow-lg"
              />
              <div className="absolute inset-0 bg-[#C82F2F]/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="block text-4xl md:text-5xl font-extrabold text-[#C82F2F] tracking-tight leading-none mb-1 uppercase">
                ESBAHÇE
              </span>
              <span className="block text-xs md:text-sm text-gray-600 font-medium tracking-wider uppercase">
                DÜĞÜN & RESTORAN
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex gap-8 items-center">
            <Link
              href="/kurumsal"
              className={`font-semibold transition-all duration-200 ease-out uppercase text-sm relative ${
                isActive("/kurumsal")
                  ? "text-[#C82F2F] after:absolute after:bottom-[-8px] after:left-0 after:right-0 after:h-0.5 after:bg-[#C82F2F] after:transition-all after:duration-200"
                  : "text-gray-700 hover:text-[#C82F2F]"
              }`}
            >
              Kurumsal
            </Link>
            <Link
              href="/hizmetlerimiz"
              className={`font-semibold transition-all duration-200 ease-out uppercase text-sm relative ${
                isActive("/hizmetlerimiz")
                  ? "text-[#C82F2F] after:absolute after:bottom-[-8px] after:left-0 after:right-0 after:h-0.5 after:bg-[#C82F2F] after:transition-all after:duration-200"
                  : "text-gray-700 hover:text-[#C82F2F]"
              }`}
            >
              Hizmetlerimiz
            </Link>
            <Link
              href="/menuler"
              className={`font-semibold transition-all duration-200 ease-out uppercase text-sm relative ${
                isActive("/menuler")
                  ? "text-[#C82F2F] after:absolute after:bottom-[-8px] after:left-0 after:right-0 after:h-0.5 after:bg-[#C82F2F] after:transition-all after:duration-200"
                  : "text-gray-700 hover:text-[#C82F2F]"
              }`}
            >
              Menüler
            </Link>
            <Link
              href="/rezervasyon"
              className={`font-semibold transition-all duration-200 ease-out uppercase text-sm relative ${
                isActive("/rezervasyon")
                  ? "text-[#C82F2F] after:absolute after:bottom-[-8px] after:left-0 after:right-0 after:h-0.5 after:bg-[#C82F2F] after:transition-all after:duration-200"
                  : "text-gray-700 hover:text-[#C82F2F]"
              }`}
            >
              Rezervasyon
            </Link>
            <Link
              href="/medya"
              className={`font-semibold transition-all duration-200 ease-out uppercase text-sm relative ${
                isActive("/medya")
                  ? "text-[#C82F2F] after:absolute after:bottom-[-8px] after:left-0 after:right-0 after:h-0.5 after:bg-[#C82F2F] after:transition-all after:duration-200"
                  : "text-gray-700 hover:text-[#C82F2F]"
              }`}
            >
              Medya
            </Link>
            <Link
              href="/blog"
              className={`font-semibold transition-all duration-200 ease-out uppercase text-sm relative ${
                isActive("/blog")
                  ? "text-[#C82F2F] after:absolute after:bottom-[-8px] after:left-0 after:right-0 after:h-0.5 after:bg-[#C82F2F] after:transition-all after:duration-200"
                  : "text-gray-700 hover:text-[#C82F2F]"
              }`}
            >
              Blog
            </Link>
            <Link href="/iletisim" className="bg-[#C82F2F] text-white px-6 py-3 rounded-full hover:bg-[#a02525] transition-all duration-200 ease-out font-semibold uppercase text-sm hover:shadow-lg">
              İletişim
            </Link>
          </div>

          <button
            className="lg:hidden text-gray-700 hover:text-[#C82F2F] transition-all duration-200 ease-out p-2 hover:bg-gray-50 rounded-lg"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menüyü aç"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t">
          <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
            <Link
              href="/kurumsal"
              className={`font-semibold uppercase text-sm transition-all duration-200 ease-out ${
                isActive("/kurumsal") ? "text-[#C82F2F] font-bold" : "text-gray-700 hover:text-[#C82F2F]"
              }`}
            >
              Kurumsal
            </Link>
            <Link
              href="/hizmetlerimiz"
              className={`font-semibold uppercase text-sm transition-all duration-200 ease-out ${
                isActive("/hizmetlerimiz") ? "text-[#C82F2F] font-bold" : "text-gray-700 hover:text-[#C82F2F]"
              }`}
            >
              Hizmetlerimiz
            </Link>
            <Link
              href="/menuler"
              className={`font-semibold uppercase text-sm transition-all duration-200 ease-out ${
                isActive("/menuler") ? "text-[#C82F2F] font-bold" : "text-gray-700 hover:text-[#C82F2F]"
              }`}
            >
              Menüler
            </Link>
            <Link
              href="/rezervasyon"
              className={`font-semibold uppercase text-sm transition-all duration-200 ease-out ${
                isActive("/rezervasyon") ? "text-[#C82F2F] font-bold" : "text-gray-700 hover:text-[#C82F2F]"
              }`}
            >
              Rezervasyon
            </Link>
            <Link
              href="/medya"
              className={`font-semibold uppercase text-sm transition-all duration-200 ease-out ${
                isActive("/medya") ? "text-[#C82F2F] font-bold" : "text-gray-700 hover:text-[#C82F2F]"
              }`}
            >
              Medya
            </Link>
            <Link
              href="/blog"
              className={`font-semibold uppercase text-sm transition-all duration-200 ease-out ${
                isActive("/blog") ? "text-[#C82F2F] font-bold" : "text-gray-700 hover:text-[#C82F2F]"
              }`}
            >
              Blog
            </Link>
            <Link
              href="/iletisim"
              className={`font-semibold uppercase text-sm transition-all duration-200 ease-out ${
                isActive("/iletisim") ? "text-[#C82F2F] font-bold" : "text-gray-700 hover:text-[#C82F2F]"
              }`}
            >
              İletişim
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
