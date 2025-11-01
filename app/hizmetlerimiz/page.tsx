"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hizmetlerimiz() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Smooth Slider */}
      <section className="relative h-[50vh] md:h-[55vh] overflow-hidden bg-[#1a1a1a]">
        {/* Background Slider */}
        <div className="absolute inset-0">
          <div className="relative w-full h-full">
            {[
              "/foto_galeri/3074327624.jpg",
              "/foto_galeri/2888925896.jpg",
              "/foto_galeri/3125323464.jpg",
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
                  alt={`Hizmetlerimiz Hero ${index + 1}`}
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

        <div className="relative h-full flex items-center justify-center text-center px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-3 md:space-y-4">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/20">
                <span className="w-2 h-2 bg-[#EBD391] rounded-full animate-pulse" />
                <span className="text-xs md:text-sm text-gray-200 font-medium tracking-wide">Neler Sunuyoruz</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight px-2">
                <span className="text-[#EBD391]">Hizmetlerimiz</span>
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-gray-200 font-medium max-w-xl mx-auto px-2">
                <span className="text-[#EBD391] font-semibold">Düğün</span>, nişan, kurumsal davet ve daha fazlası için <span className="text-[#EBD391] font-semibold">profesyonel hizmetlerimiz</span>
              </p>
            </div>
          </div>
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

      {/* Ana Hizmetler */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          {/* Düğün Organizasyonu */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center mb-24 md:mb-28">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C82F2F] to-[#a02525] text-white px-4 py-2 rounded-full text-xs md:text-sm font-bold mb-4 uppercase">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span>Öne Çıkan Hizmet</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-6 text-[#3D4A66] tracking-tight">
                Düğün <span className="text-[#C82F2F]">Organizasyonu</span>
              </h2>
              <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-6">
                <span className="text-[#C82F2F] font-semibold">Hayalinizdeki düğünü</span> gerçeğe dönüştürmek için profesyonel ekibimiz
                her detayı özenle planlıyor. Modern ve şık mekanımızda, <span className="text-[#C82F2F] font-semibold">500 kişiye</span>
                kadar konuk ağırlayabiliyoruz.
              </p>
              <ul className="space-y-3 md:space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#C82F2F] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-700">Profesyonel düğün planlaması ve koordinasyonu</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#C82F2F] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-700">Özel menü hazırlama ve sunum hizmeti</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#C82F2F] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-700">Ses ve ışık sistemleri</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#C82F2F] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-700">Dekorasyon ve çiçek düzenleme</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#C82F2F] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-700">Fotoğraf ve video çekimi desteği</span>
                </li>
              </ul>
              <Link
                href="/rezervasyon"
                className="group relative inline-block bg-[#C82F2F] text-white px-8 py-4 rounded-full overflow-hidden font-bold uppercase shadow-lg"
              >
                <span className="relative z-10 transition-colors duration-500 group-hover:text-white">
                  Rezervasyon Yap
                </span>
                <div className="absolute bottom-0 left-0 w-full h-0 bg-black transition-all duration-500 ease-out group-hover:h-full" />
              </Link>
            </div>
            <div className="order-1 lg:order-2 relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl group">
              <Image
                src="/foto_galeri/2385527482.jpg"
                alt="Düğün Organizasyonu"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                quality={85}
              />
            </div>
          </div>

          {/* Restoran Hizmeti */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center mb-24 md:mb-28">
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl group">
              <Image
                src="/foto_galeri/3074327624.jpg"
                alt="Restoran Hizmeti"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                quality={85}
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#EBD391] to-[#d4b866] text-white px-4 py-2 rounded-full text-xs md:text-sm font-bold mb-4 uppercase">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V8z" clipRule="evenodd" />
                </svg>
                <span>Lezzetli Menüler</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-6 text-[#3D4A66] tracking-tight">
                Restoran <span className="text-[#EBD391]">Hizmeti</span>
              </h2>
              <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-6">
                <span className="text-[#EBD391] font-semibold">Deneyimli şeflerimiz</span> ve kaliteli malzemelerimizle, damak tadınıza
                hitap eden lezzetli yemekler sunuyoruz. Özel günleriniz için
                <span className="text-[#EBD391] font-semibold"> özel menüler</span> hazırlıyoruz.
              </p>
              <ul className="space-y-3 md:space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#EBD391] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-700">Türk mutfağı ve dünya mutfağından seçenekler</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#EBD391] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-700">Özel diyet ve alerjiye uygun menüler</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#EBD391] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-700">Taze ve kaliteli malzemeler</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#EBD391] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-700">Profesyonel servis ekibi</span>
                </li>
              </ul>
              <Link
                href="/menuler"
                className="group relative inline-block bg-[#EBD391] text-white px-8 py-4 rounded-full overflow-hidden font-bold uppercase shadow-lg"
              >
                <span className="relative z-10 transition-colors duration-500 group-hover:text-white">
                  Menüleri İncele
                </span>
                <div className="absolute bottom-0 left-0 w-full h-0 bg-black transition-all duration-500 ease-out group-hover:h-full" />
              </Link>
            </div>
          </div>

          {/* Diğer Etkinlikler */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#3D4A66] to-[#2a3346] text-white px-4 py-2 rounded-full text-xs md:text-sm font-bold mb-4 uppercase">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
                <span>Özel Etkinlikler</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-6 text-[#3D4A66] tracking-tight">
                Kurumsal ve <span className="text-[#3D4A66]">Özel Etkinlikler</span>
              </h2>
              <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-6">
                Düğünlerin yanı sıra, <span className="text-[#3D4A66] font-semibold">nişan, sünnet, doğum günü</span> gibi özel
                günleriniz ve <span className="text-[#3D4A66] font-semibold">kurumsal etkinlikleriniz</span> için de hizmet veriyoruz.
              </p>
              <ul className="space-y-3 md:space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#3D4A66] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-700">Nişan ve söz törenleri</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#3D4A66] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-700">Doğum günü ve özel kutlamalar</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#3D4A66] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-700">Sünnet ve kına geceleri</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-[#3D4A66] flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-700">Kurumsal toplantı ve seminerler</span>
                </li>
              </ul>
              <Link
                href="/iletisim"
                className="group relative inline-block bg-[#3D4A66] text-white px-8 py-4 rounded-full overflow-hidden font-bold uppercase shadow-lg"
              >
                <span className="relative z-10 transition-colors duration-500 group-hover:text-white">
                  Bilgi Al
                </span>
                <div className="absolute bottom-0 left-0 w-full h-0 bg-black transition-all duration-500 ease-out group-hover:h-full" />
              </Link>
            </div>
            <div className="order-1 lg:order-2 relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl group">
              <Image
                src="/foto_galeri/2888925896.jpg"
                alt="Özel Etkinlikler"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                quality={85}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Neden Bizi Seçmelisiniz? */}
      <section className="py-20 md:py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 text-[#3D4A66] tracking-tight">
              Neden Bizi <span className="text-[#C82F2F]">Seçmelisiniz?</span>
            </h2>
            <div className="w-20 h-1 bg-[#EBD391] mx-auto mb-4" />
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Fark yaratan hizmet anlayışımız
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 hover:shadow-2xl transition-shadow duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-br from-[#C82F2F] to-[#a02525] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3 text-[#3D4A66]">Yılların Deneyimi</h3>
              <p className="text-gray-600 leading-relaxed">
                Sektördeki uzun yıllara dayanan deneyimimizle, her detayı bilen profesyonel bir ekip
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 hover:shadow-2xl transition-shadow duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-br from-[#EBD391] to-[#d4b866] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3 text-[#3D4A66]">Modern Mekan</h3>
              <p className="text-gray-600 leading-relaxed">
                Son teknoloji donanım ve şık tasarımıyla hayallerinizi gerçeğe dönüştüren mekan
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 hover:shadow-2xl transition-shadow duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-br from-[#3D4A66] to-[#2a3346] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3 text-[#3D4A66]">Güvenilir Hizmet</h3>
              <p className="text-gray-600 leading-relaxed">
                Müşteri memnuniyetini her zaman ön planda tutan güvenilir hizmet anlayışı
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24 bg-gradient-to-br from-[#3D4A66] to-[#2a3346] text-white relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-[#C82F2F]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-[#EBD391]/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 md:mb-6 tracking-tight">
            Hizmetlerimiz Hakkında <span className="text-[#EBD391]">Daha Fazla Bilgi</span>
          </h2>
          <p className="text-base md:text-xl mb-10 md:mb-12 max-w-2xl mx-auto text-gray-300">
            Detaylı bilgi almak ve mekanımızı gezmek için hemen iletişime geçin
          </p>
          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center">
            <Link
              href="/rezervasyon"
              className="group relative inline-block bg-[#C82F2F] text-white px-10 md:px-12 py-4 md:py-5 rounded-full overflow-hidden font-bold text-base md:text-lg uppercase shadow-2xl"
            >
              <span className="relative z-10 transition-colors duration-500 group-hover:text-white">
                Rezervasyon Yap
              </span>
              <div className="absolute bottom-0 left-0 w-full h-0 bg-black transition-all duration-500 ease-out group-hover:h-full" />
            </Link>
            <Link
              href="/iletisim"
              className="group relative inline-block bg-white/10 backdrop-blur-md text-white px-10 md:px-12 py-4 md:py-5 rounded-full overflow-hidden font-bold text-base md:text-lg uppercase border-2 border-white/30"
            >
              <span className="relative z-10 transition-colors duration-500 group-hover:text-white">
                İletişime Geç
              </span>
              <div className="absolute top-0 left-0 w-full h-0 bg-[#C82F2F] transition-all duration-500 ease-out group-hover:h-full" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
