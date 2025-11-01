"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const images = [
    "/foto_galeri/2888925896.jpg",
    "/foto_galeri/3074327624.jpg",
    "/foto_galeri/2385527482.jpg",
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Smooth Slider */}
      <section className="relative h-screen overflow-hidden bg-[#1a1a1a]">
        {/* Background Slider */}
        <div className="absolute inset-0">
          <div className="relative w-full h-full">
            {images.map((img, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  index === currentSlide ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={img}
                  alt={`Hero ${index + 1}`}
                  fill
                  className="object-cover scale-105"
                  priority={index === 0}
                  quality={95}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-16 md:h-16 bg-[#C82F2F] hover:bg-[#a02525] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-xl"
          aria-label="Önceki slayt"
        >
          <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-16 md:h-16 bg-[#C82F2F] hover:bg-[#a02525] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-xl"
          aria-label="Sonraki slayt"
        >
          <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "bg-[#C82F2F] w-12"
                  : "bg-white/50 hover:bg-white/75 w-3"
              }`}
              aria-label={`Slayt ${index + 1}'e git`}
            />
          ))}
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

        {/* Hero Content */}
        <div className="relative h-full flex items-center justify-center text-center px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold text-white mb-6 leading-tight tracking-tight">
              Unutulmaz Anlar İçin
              <span className="block text-[#C82F2F] mt-4">Mükemmel Mekan</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
              <span className="text-[#EBD391] font-semibold">Düğünleriniz</span> ve özel günleriniz için <span className="text-[#EBD391] font-semibold">modern ve şık</span> bir ortam
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                href="/rezervasyon"
                className="group relative inline-block bg-[#C82F2F] text-white px-10 py-4 rounded-full overflow-hidden font-bold text-lg uppercase shadow-2xl"
              >
                <span className="relative z-10 transition-colors duration-500 group-hover:text-white">
                  Rezervasyon Yap
                </span>
                <div className="absolute bottom-0 left-0 w-full h-0 bg-black transition-all duration-500 ease-out group-hover:h-full" />
              </Link>
              <Link
                href="/menuler"
                className="group relative inline-block bg-white/10 backdrop-blur-md text-white px-10 py-4 rounded-full overflow-hidden font-bold text-lg uppercase border-2 border-white/30"
              >
                <span className="relative z-10 transition-colors duration-500 group-hover:text-white">
                  Menüleri İncele
                </span>
                <div className="absolute top-0 left-0 w-full h-0 bg-[#C82F2F] transition-all duration-500 ease-out group-hover:h-full" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Hızlı Bilgi Kartları */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 text-[#3D4A66] tracking-tight">
              <span className="text-[#C82F2F]">ESBAHÇE</span> ile Tanışın
            </h2>
            <div className="w-20 h-1 bg-[#EBD391] mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Düğün */}
            <Link href="/hizmetlerimiz" className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 text-center hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-[#C82F2F] to-[#a02525] rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[#3D4A66]">Düğün Organizasyonu</h3>
              <p className="text-gray-600 leading-relaxed">Hayalinizdeki düğün için profesyonel organizasyon hizmeti</p>
            </Link>

            {/* Restoran */}
            <Link href="/menuler" className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 text-center hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-[#EBD391] to-[#d4b866] rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[#3D4A66]">Restoran</h3>
              <p className="text-gray-600 leading-relaxed">Özel günleriniz için lezzetli menü seçenekleri</p>
            </Link>

            {/* Mekan */}
            <Link href="/kurumsal" className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 text-center hover:-translate-y-2">
              <div className="w-20 h-20 bg-gradient-to-br from-[#3D4A66] to-[#2a3346] rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[#3D4A66]">Modern Mekan</h3>
              <p className="text-gray-600 leading-relaxed">Şık ve konforlu ortamda unutulmaz anılar</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Neden Esbahçe? */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 text-[#3D4A66] tracking-tight">
              Neden <span className="text-[#C82F2F]">ESBAHÇE?</span>
            </h2>
            <div className="w-20 h-1 bg-[#EBD391] mx-auto mb-4" />
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Özel günlerinizi unutulmaz kılmak için her detayı düşündük
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 group hover:bg-gray-50 rounded-2xl transition-colors duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-[#C82F2F] to-[#a02525] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-[#3D4A66]">Profesyonel Ekip</h3>
              <p className="text-gray-600">Deneyimli ve güler yüzlü personel</p>
            </div>

            <div className="text-center p-6 group hover:bg-gray-50 rounded-2xl transition-colors duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-[#EBD391] to-[#d4b866] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-[#3D4A66]">7/24 Hizmet</h3>
              <p className="text-gray-600">Her zaman yanınızdayız</p>
            </div>

            <div className="text-center p-6 group hover:bg-gray-50 rounded-2xl transition-colors duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-[#3D4A66] to-[#2a3346] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-[#3D4A66]">Lezzetli Menüler</h3>
              <p className="text-gray-600">Damak tadınıza uygun çeşitler</p>
            </div>

            <div className="text-center p-6 group hover:bg-gray-50 rounded-2xl transition-colors duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-[#C82F2F] to-[#a02525] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-[#3D4A66]">Geniş Kapasite</h3>
              <p className="text-gray-600">500 kişiye kadar misafir ağırlama</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-[#3D4A66] to-[#2a3346] text-white relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-[#C82F2F]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-[#EBD391]/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-6 tracking-tight">
            Hayalinizdeki <span className="text-[#C82F2F]">Düğün</span> İçin
          </h2>
          <p className="text-xl mb-12 max-w-2xl mx-auto text-gray-300">
            Detaylı bilgi almak ve mekanımızı gezmek için hemen iletişime geçin
          </p>
          <Link
            href="/iletisim"
            className="group relative inline-block bg-[#C82F2F] text-white px-12 py-5 rounded-full overflow-hidden font-bold text-lg uppercase shadow-2xl"
          >
            <span className="relative z-10 transition-colors duration-500 group-hover:text-white">
              Hemen İletişime Geç
            </span>
            <div className="absolute bottom-0 left-0 w-full h-0 bg-black transition-all duration-500 ease-out group-hover:h-full" />
          </Link>
        </div>
      </section>
    </div>
  );
}
