"use client";

import Image from "next/image";
import Link from "next/link";

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "Düğün Organizasyonunda Dikkat Edilmesi Gerekenler",
      excerpt: "Hayalinizdeki düğünü gerçeğe dönüştürmek için bilmeniz gereken önemli detaylar ve ipuçları.",
      image: "/blog/indir.jpg",
      date: "15 Ocak 2025",
      category: "Düğün",
    },
    {
      id: 2,
      title: "Düğün Menüsü Nasıl Seçilmeli?",
      excerpt: "Misafirlerinizi memnun edecek düğün menüsü seçiminde dikkat etmeniz gereken noktalar.",
      image: "/blog/indir (1).jpg",
      date: "10 Ocak 2025",
      category: "Menü",
    },
    {
      id: 3,
      title: "Düğün Sezonu ve Rezervasyon Zamanlaması",
      excerpt: "Düğün sezonunda en uygun tarihi seçmek ve rezervasyon yapmak için önerilerimiz.",
      image: "/blog/indir (2).jpg",
      date: "5 Ocak 2025",
      category: "Planlama",
    },
    {
      id: 4,
      title: "Mekan Dekorasyonu Trendleri 2025",
      excerpt: "Bu yılın en popüler düğün dekorasyon trendleri ve stil önerileri.",
      image: "/blog/indir (3).jpg",
      date: "1 Ocak 2025",
      category: "Dekorasyon",
    },
    {
      id: 5,
      title: "Nişan Organizasyonu Rehberi",
      excerpt: "Unutulmaz bir nişan töreni için planlama ve organizasyon ipuçları.",
      image: "/blog/indir.jpg",
      date: "28 Aralık 2024",
      category: "Etkinlik",
    },
    {
      id: 6,
      title: "Düğün Bütçesi Nasıl Planlanır?",
      excerpt: "Düğün bütçenizi doğru planlamak ve gereksiz harcamalardan kaçınmak için öneriler.",
      image: "/blog/indir (1).jpg",
      date: "20 Aralık 2024",
      category: "Planlama",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Smooth Slider - Compact */}
      <section className="relative h-[50vh] md:h-[55vh] overflow-hidden bg-[#1a1a1a]">
        {/* Background Slider with Smooth Transitions */}
        <div className="absolute inset-0">
          <div className="relative w-full h-full">
            {[
              "/blog/indir.jpg",
              "/blog/indir (1).jpg",
              "/blog/indir (2).jpg",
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
                  alt={`Blog Hero ${index + 1}`}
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
                <span className="text-xs md:text-sm text-gray-200 font-medium tracking-wide">İlham & Bilgi</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight px-2">
                <span className="text-[#EBD391]">Blog</span>
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-gray-200 font-medium max-w-xl mx-auto px-2">
                Düğün ve etkinlik planlaması için <span className="text-[#EBD391] font-semibold">ipuçları</span>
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

      {/* Blog Yazıları */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 text-[#3D4A66] tracking-tight">
              En Son <span className="text-[#C82F2F]">Yazılarımız</span>
            </h2>
            <div className="w-20 h-1 bg-[#EBD391] mx-auto mb-6" />
            <p className="text-base md:text-lg text-gray-700 max-w-2xl mx-auto font-medium">
              Düğün ve etkinlik planlaması hakkında <span className="text-[#C82F2F] font-semibold">profesyonel ipuçları</span> ve <span className="text-[#C82F2F] font-semibold">ilham veren fikirler</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.id}`}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer block hover:-translate-y-2"
              >
                <article>
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-[#C82F2F] text-white px-4 py-2 rounded-full text-xs font-bold uppercase">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span>{post.date}</span>
                    </div>

                    <h3 className="text-xl font-bold mb-3 text-[#3D4A66] group-hover:text-[#C82F2F] transition-colors">
                      {post.title}
                    </h3>

                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {post.excerpt}
                    </p>

                    <div className="inline-flex items-center gap-2 text-[#C82F2F] font-bold group-hover:gap-4 transition-all">
                      <span>Devamını Oku</span>
                      <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center gap-2 mt-16">
            <button className="w-10 h-10 rounded-full bg-[#C82F2F] text-white font-bold hover:bg-[#a02525] transition-colors">
              1
            </button>
            <button className="w-10 h-10 rounded-full bg-gray-100 text-gray-700 font-bold hover:bg-gray-200 transition-colors">
              2
            </button>
            <button className="w-10 h-10 rounded-full bg-gray-100 text-gray-700 font-bold hover:bg-gray-200 transition-colors">
              3
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 bg-[#C82F2F]/10 px-4 py-2 rounded-full mb-6">
                  <span className="w-2 h-2 bg-[#C82F2F] rounded-full animate-pulse" />
                  <span className="text-sm text-[#C82F2F] font-semibold tracking-wide">Bildirimlerden Haberdar Olun</span>
                </div>

                <h3 className="text-3xl md:text-4xl font-bold mb-4 text-[#3D4A66]">
                  <span className="text-[#C82F2F]">Bültenimize</span> Abone Olun
                </h3>
                <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                  Yeni blog yazılarımız, <span className="text-[#C82F2F] font-semibold">özel fırsatlar</span> ve etkinliklerimizden haberdar olun
                </p>
              </div>

              <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
                <input
                  type="email"
                  placeholder="E-posta adresiniz"
                  className="flex-1 px-6 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#C82F2F] focus:border-[#C82F2F] transition-all outline-none"
                />
                <button
                  type="submit"
                  className="group relative bg-[#C82F2F] text-white px-8 py-4 rounded-xl font-bold overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                >
                  <span className="relative z-10">Abone Ol</span>
                  <div className="absolute bottom-0 left-0 w-full h-0 bg-black transition-all duration-500 ease-out group-hover:h-full" />
                  <span className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 font-bold">
                    Abone Ol
                  </span>
                </button>
              </form>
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
            <span className="text-sm text-gray-200 font-medium tracking-wide">Sorularınız mı Var?</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight leading-tight text-white">
            <span className="text-[#EBD391]">Daha Fazla Bilgi</span> İçin<br className="hidden md:block" /> Bize Ulaşın
          </h2>

          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-gray-200 font-light leading-relaxed">
            Organizasyonunuz hakkında <span className="text-[#EBD391] font-semibold">detaylı bilgi almak</span> için bizimle iletişime geçin
          </p>

          <Link
            href="/iletisim"
            className="group relative inline-block bg-[#C82F2F] text-white px-10 py-4 rounded-xl font-bold text-lg shadow-2xl overflow-hidden transition-all duration-300 hover:shadow-[#C82F2F]/50 hover:-translate-y-1"
          >
            <span className="relative z-10">İletişime Geç</span>
            <div className="absolute bottom-0 left-0 w-full h-0 bg-black transition-all duration-500 ease-out group-hover:h-full" />
            <span className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 font-bold">
              İletişime Geç
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
