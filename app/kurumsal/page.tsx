"use client";

import Image from "next/image";
import Link from "next/link";

export default function Kurumsal() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Smooth Slider */}
      <section className="relative h-[50vh] md:h-[55vh] overflow-hidden bg-[#1a1a1a]">
        {/* Background Slider */}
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
                  alt={`Kurumsal Hero ${index + 1}`}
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
                <span className="text-xs md:text-sm text-gray-200 font-medium tracking-wide">Biz Kimiz</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight px-2">
                <span className="text-[#EBD391]">Kurumsal</span>
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-gray-200 font-medium max-w-xl mx-auto px-2">
                Esbahçe ailesini tanıyın, <span className="text-[#EBD391] font-semibold">misyonumuzu</span> ve <span className="text-[#EBD391] font-semibold">değerlerimizi</span> keşfedin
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

      {/* Hakkımızda */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 text-[#3D4A66] tracking-tight">
              <span className="text-[#C82F2F]">Hakkımızda</span>
            </h2>
            <div className="w-20 h-1 bg-[#EBD391] mx-auto" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center max-w-7xl mx-auto">
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                <span className="text-[#C82F2F] font-semibold">Esbahçe</span>, yılların deneyimi ve modern anlayışı bir araya getirerek,
                özel günlerinizi <span className="text-[#C82F2F] font-semibold">unutulmaz</span> kılmak için kurulmuş bir düğün ve restoran işletmesidir.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Misafirlerimize <span className="text-[#C82F2F] font-semibold">en iyi hizmeti</span> sunmak, her detayda mükemmelliği yakalamak
                ve özel anlarınıza değer katmak bizim için öncelikli hedeflerdir.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Geniş ve modern mekanımız, <span className="text-[#C82F2F] font-semibold">profesyonel ekibimiz</span> ve lezzetli menü
                seçeneklerimizle düğünlerinizi ve özel etkinliklerinizi size özel
                kılıyoruz.
              </p>
            </div>
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl group">
              <Image
                src="/foto_galeri/3074327624.jpg"
                alt="Esbahçe İç Mekan"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                quality={85}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Misyon & Vizyon */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Misyon */}
            <div className="bg-white rounded-2xl shadow-xl p-10">
              <div className="w-16 h-16 bg-gradient-to-br from-[#C82F2F] to-[#a02525] rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-3xl font-bold mb-4 text-[#3D4A66]">Misyonumuz</h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                Müşterilerimizin en özel günlerini unutulmaz kılmak, kaliteli
                hizmet anlayışı ve modern yaklaşımımızla sektörde öncü olmak.
                Her etkinlikte mükemmelliği hedefleyerek, misafirlerimize
                en iyi deneyimi sunmak.
              </p>
            </div>

            {/* Vizyon */}
            <div className="bg-white rounded-2xl shadow-xl p-10">
              <div className="w-16 h-16 bg-gradient-to-br from-[#EBD391] to-[#d4b866] rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-3xl font-bold mb-4 text-[#3D4A66]">Vizyonumuz</h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                Türkiye'nin en tercih edilen düğün ve etkinlik mekanlarından
                biri olmak. Sürekli gelişen hizmet kalitemiz ve yenilikçi
                yaklaşımımızla, sektörde örnek gösterilen bir marka olmak.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Değerlerimiz */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#3D4A66]">
              Değerlerimiz
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Bizi biz yapan değerler
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl">
              <div className="w-20 h-20 bg-gradient-to-br from-[#C82F2F] to-[#a02525] rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[#3D4A66]">Güven</h3>
              <p className="text-gray-600 leading-relaxed">
                Müşterilerimizle kurduğumuz güven ilişkisi her şeyin temelidir
              </p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl">
              <div className="w-20 h-20 bg-gradient-to-br from-[#EBD391] to-[#d4b866] rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[#3D4A66]">Kalite</h3>
              <p className="text-gray-600 leading-relaxed">
                Her detayda kaliteyi ön planda tutarak hizmet veriyoruz
              </p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl">
              <div className="w-20 h-20 bg-gradient-to-br from-[#3D4A66] to-[#2a3346] rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[#3D4A66]">Profesyonellik</h3>
              <p className="text-gray-600 leading-relaxed">
                Deneyimli ekibimiz ve profesyonel yaklaşımımız
              </p>
            </div>

            <div className="text-center p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl">
              <div className="w-20 h-20 bg-gradient-to-br from-[#C82F2F] to-[#a02525] rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[#3D4A66]">Memnuniyet</h3>
              <p className="text-gray-600 leading-relaxed">
                Müşteri memnuniyeti bizim en büyük başarımızdır
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Kalite Politikamız */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#3D4A66]">
                Kalite Politikamız
              </h2>
              <p className="text-xl text-gray-600">
                Sürekli gelişim ve mükemmellik anlayışımız
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-2xl p-10 lg:p-12">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#C82F2F]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-[#C82F2F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-[#3D4A66]">Müşteri Odaklılık</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Müşterilerimizin ihtiyaç ve beklentilerini anlamak, onlara en iyi hizmeti sunmak için sürekli çalışırız.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#C82F2F]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-[#C82F2F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-[#3D4A66]">Hijyen ve Güvenlik</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Gıda güvenliği ve hijyen standartlarına tam uyum göstererek, misafirlerimize güvenli bir ortam sağlarız.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#C82F2F]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-[#C82F2F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-[#3D4A66]">Sürekli Gelişim</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Ekibimizi sürekli eğiterek, teknolojik yenilikleri takip ederek ve sektördeki en iyi uygulamaları benimseyerek gelişiriz.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#C82F2F]/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-[#C82F2F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-[#3D4A66]">Kalite Standartları</h3>
                    <p className="text-gray-700 leading-relaxed">
                      Tüm süreçlerimizde yüksek kalite standartlarını koruyarak, her zaman en iyi ürün ve hizmeti sunmayı taahhüt ederiz.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ekibimiz */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#3D4A66]">
              Ekibimiz
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Profesyonel ve deneyimli ekibimizle hizmetinizdeyiz
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Genel Müdür */}
            <div className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 text-center">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#3D4A66] to-[#2a3346] flex items-center justify-center overflow-hidden">
                <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-[#3D4A66]">Ahmet Yılmaz</h3>
              <p className="text-[#C82F2F] font-semibold mb-3">Genel Müdür</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                20 yıllık sektör deneyimi
              </p>
            </div>

            {/* Baş Şef */}
            <div className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 text-center">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#C82F2F] to-[#a02525] flex items-center justify-center overflow-hidden">
                <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-[#3D4A66]">Mehmet Kaya</h3>
              <p className="text-[#C82F2F] font-semibold mb-3">Baş Şef</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Mutfak sanatında 15 yıllık tecrübe
              </p>
            </div>

            {/* Etkinlik Koordinatörü */}
            <div className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 text-center">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#EBD391] to-[#d4b866] flex items-center justify-center overflow-hidden">
                <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-[#3D4A66]">Ayşe Demir</h3>
              <p className="text-[#C82F2F] font-semibold mb-3">Etkinlik Koordinatörü</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Organizasyon uzmanı, 10 yıl deneyim
              </p>
            </div>

            {/* Servis Müdürü */}
            <div className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 text-center">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#3D4A66] to-[#2a3346] flex items-center justify-center overflow-hidden">
                <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-[#3D4A66]">Fatma Öz</h3>
              <p className="text-[#C82F2F] font-semibold mb-3">Servis Müdürü</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Misafir memnuniyeti uzmanı
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-[#3D4A66] to-[#2a3346] text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Bizi Daha Yakından Tanıyın
          </h2>
          <p className="text-xl mb-12 max-w-2xl mx-auto text-gray-300">
            Mekanımızı gezmek ve detaylı bilgi almak için iletişime geçin
          </p>
          <Link
            href="/iletisim"
            className="group relative inline-block bg-[#C82F2F] text-white px-12 py-5 rounded-full overflow-hidden font-bold text-lg uppercase shadow-2xl"
          >
            <span className="relative z-10 transition-colors duration-500 group-hover:text-white">
              İletişime Geç
            </span>
            <div className="absolute bottom-0 left-0 w-full h-0 bg-black transition-all duration-500 ease-out group-hover:h-full" />
          </Link>
        </div>
      </section>
    </div>
  );
}
