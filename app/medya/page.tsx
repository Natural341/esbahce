"use client";

import Image from "next/image";
import PhotoGallery from "@/components/PhotoGallery";

export default function Medya() {
  // Foto galeri klasöründeki fotoğraflar
  const photos = [
    { id: "1", url: "/foto_galeri/2356621683.jpg", alt: "Esbahçe - Mekan Görüntüsü" },
    { id: "2", url: "/foto_galeri/2373125390.jpg", alt: "Esbahçe - Restoran" },
    { id: "3", url: "/foto_galeri/2385527482.jpg", alt: "Esbahçe - Düğün Salonu" },
    { id: "4", url: "/foto_galeri/2443722904.jpg", alt: "Esbahçe - Organizasyon" },
    { id: "5", url: "/foto_galeri/2462628417.jpg", alt: "Esbahçe - Mekan Detayı" },
    { id: "6", url: "/foto_galeri/2493024166.jpg", alt: "Esbahçe - Düğün" },
    { id: "7", url: "/foto_galeri/2517628500.jpg", alt: "Esbahçe - Masa Düzeni" },
    { id: "8", url: "/foto_galeri/2580226731.jpg", alt: "Esbahçe - Restoran Alanı" },
    { id: "9", url: "/foto_galeri/2640423910.jpg", alt: "Esbahçe - Organizasyon Detayı" },
    { id: "10", url: "/foto_galeri/2888925896.jpg", alt: "Esbahçe - Mekan" },
    { id: "11", url: "/foto_galeri/3074327624.jpg", alt: "Esbahçe - Düğün Organizasyonu" },
    { id: "12", url: "/foto_galeri/3125323464.jpg", alt: "Esbahçe - Salon Görünümü" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Smooth Slider */}
      <section className="relative h-[75vh] overflow-hidden bg-[#1a1a1a]">
        {/* Background Slider with Smooth Transitions */}
        <div className="absolute inset-0">
          <div className="relative w-full h-full">
            {[
              "/foto_galeri/2888925896.jpg",
              "/foto_galeri/3125323464.jpg",
              "/foto_galeri/2385527482.jpg",
            ].map((img, index) => (
              <div
                key={index}
                className="absolute inset-0"
                style={{
                  opacity: 0,
                  animation: `smoothSlide 18s ease-in-out infinite`,
                  animationDelay: `${index * 6}s`
                }}
              >
                <Image
                  src={img}
                  alt={`Esbahçe ${index + 1}`}
                  fill
                  className="object-cover"
                  style={{
                    transform: 'scale(1.05)',
                    animation: `zoomEffect 18s ease-in-out infinite`,
                    animationDelay: `${index * 6}s`
                  }}
                  priority={index === 0}
                  quality={95}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

        <div className="relative h-full flex items-center justify-center text-center px-6">
          <div className="max-w-5xl mx-auto">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight">
                Medya Galerisi
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 font-medium max-w-2xl mx-auto">
                Esbahçe'den <span className="text-[#EBD391] font-semibold">özel anlar</span> ve unutulmaz kareler
              </p>

              {/* Stats - Modern Minimal */}
              <div className="flex flex-wrap justify-center gap-12 mt-16 pt-8 border-t border-white/20">
                <div className="text-center">
                  <div className="text-5xl font-bold text-[#EBD391] mb-2">{photos.length}</div>
                  <div className="text-sm text-gray-300 uppercase tracking-widest font-semibold">Fotoğraf</div>
                </div>
                <div className="w-px bg-white/20" />
                <div className="text-center">
                  <div className="text-5xl font-bold text-[#EBD391] mb-2">500+</div>
                  <div className="text-sm text-gray-300 uppercase tracking-widest font-semibold">Mutlu Çift</div>
                </div>
                <div className="w-px bg-white/20" />
                <div className="text-center">
                  <div className="text-5xl font-bold text-[#EBD391] mb-2">15+</div>
                  <div className="text-sm text-gray-300 uppercase tracking-widest font-semibold">Yıl Deneyim</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-60">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>

        <style jsx>{`
          @keyframes smoothSlide {
            0% { opacity: 0; }
            5% { opacity: 1; }
            28% { opacity: 1; }
            33% { opacity: 0; }
            100% { opacity: 0; }
          }
          @keyframes zoomEffect {
            0% { transform: scale(1.05); }
            33% { transform: scale(1.15); }
            100% { transform: scale(1.05); }
          }
        `}</style>
      </section>

      {/* Galeri */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 text-[#3D4A66] tracking-tight">
              Foto Galeri
            </h2>
            <div className="w-20 h-1 bg-[#EBD391] mx-auto" />
          </div>

          <PhotoGallery photos={photos} />
        </div>
      </section>

      {/* Video Bölümü */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-[#3D4A66] tracking-tight">
              Tanıtım Videosu
            </h2>
            <div className="w-20 h-1 bg-[#EBD391] mx-auto mb-6" />
            <p className="text-base md:text-lg text-gray-700 max-w-2xl mx-auto font-medium">
              Esbahçe'yi videomuzda <span className="text-[#C82F2F] font-semibold">daha yakından tanıyın</span>
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative aspect-video rounded-xl overflow-hidden shadow-xl bg-gradient-to-br from-gray-100 to-gray-200">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#C82F2F] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <svg className="w-8 h-8 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                  <p className="text-gray-700 font-semibold">Video yakında eklenecek</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA - Modern Design */}
      <section className="relative py-16 md:py-20 overflow-hidden bg-gradient-to-br from-[#3D4A66] via-[#4a5a7a] to-[#2a3346]">
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#EBD391]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#C82F2F]/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-6 text-center relative z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/20">
            <span className="w-2 h-2 bg-[#EBD391] rounded-full animate-pulse" />
            <span className="text-sm text-gray-200 font-medium tracking-wide">Özel Günleriniz İçin</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight leading-tight">
            Sizin de <span className="text-[#EBD391] relative">
              Özel Gününüz
              <svg className="absolute -bottom-2 left-0 w-full h-3" viewBox="0 0 200 12" preserveAspectRatio="none">
                <path d="M0,7 Q50,0 100,7 T200,7" fill="none" stroke="#EBD391" strokeWidth="3" opacity="0.3" />
              </svg>
            </span> Burada Olsun
          </h2>

          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-gray-200 font-light leading-relaxed">
            Hayalinizdeki düğün için <span className="text-[#EBD391] font-semibold">hemen rezervasyon yapın</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
            <a
              href="/rezervasyon"
              className="group relative inline-block bg-[#C82F2F] text-white px-10 py-4 rounded-xl font-bold text-lg shadow-2xl overflow-hidden transition-all duration-300 hover:shadow-[#C82F2F]/50 hover:-translate-y-1"
            >
              <span className="relative z-10">Rezervasyon Yap</span>
              <div className="absolute bottom-0 left-0 w-full h-0 bg-black transition-all duration-500 ease-out group-hover:h-full" />
              <span className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 font-bold">
                Rezervasyon Yap
              </span>
            </a>

            <a
              href="/iletisim"
              className="group relative inline-block bg-transparent text-white px-10 py-4 rounded-xl font-bold text-lg border-2 border-white/40 overflow-hidden transition-all duration-300 hover:border-[#C82F2F] hover:-translate-y-1 hover:shadow-xl"
            >
              <span className="relative z-10">İletişime Geç</span>
              <div className="absolute top-0 left-0 w-full h-0 bg-[#C82F2F] transition-all duration-500 ease-out group-hover:h-full" />
              <span className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 font-bold">
                İletişime Geç
              </span>
            </a>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 md:gap-12 pt-8 border-t border-white/10">
            <div className="text-center group cursor-default">
              <div className="text-3xl md:text-4xl font-bold text-[#EBD391] mb-1 transition-transform group-hover:scale-110">500+</div>
              <div className="text-xs text-gray-300 uppercase tracking-wider">Mutlu Çift</div>
            </div>
            <div className="text-center group cursor-default">
              <div className="text-3xl md:text-4xl font-bold text-[#EBD391] mb-1 transition-transform group-hover:scale-110">15+</div>
              <div className="text-xs text-gray-300 uppercase tracking-wider">Yıl Deneyim</div>
            </div>
            <div className="text-center group cursor-default">
              <div className="text-3xl md:text-4xl font-bold text-[#EBD391] mb-1 transition-transform group-hover:scale-110">5000+</div>
              <div className="text-xs text-gray-300 uppercase tracking-wider">Mutlu Konuk</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
