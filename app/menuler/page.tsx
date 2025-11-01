"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState, useRef } from "react";

export default function Menuler() {
  const [activeCategory, setActiveCategory] = useState("all");
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -200, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };

  const menuCategories = [
    {
      id: "soguk-mezeler",
      title: "Soğuk Mezeler",
      description: "Taze malzemelerle hazırlanan özel mezelere",
      items: [
        {
          name: "Humus",
          description: "Nohut, tahin, zeytinyağı ve limon ile pürüzsüz kıvam",
          price: "85"
        },
        {
          name: "Atom",
          description: "Acılı kırmızı biber, ceviz, nar ekşisi ve baharatlar",
          price: "75"
        },
        {
          name: "Haydari",
          description: "Süzme yoğurt, taze dereotu, sarımsak",
          price: "70"
        },
        {
          name: "Şakşuka",
          description: "Közlenmiş patlıcan, biber, domates sos",
          price: "80"
        },
        {
          name: "Deniz Börülcesi",
          description: "Zeytinyağlı taze deniz börülcesi salatası",
          price: "95"
        },
        {
          name: "Levrek Marinat",
          description: "Taze levrek, limon, zeytinyağı ve otlar",
          price: "145"
        },
        {
          name: "Gavurdağı",
          description: "Ceviz, nar ekşisi, özel baharatlar",
          price: "85"
        },
        {
          name: "Cacık",
          description: "Yoğurt, salatalık, sarımsak, dereotu",
          price: "65"
        },
      ],
    },
    {
      id: "sicak-mezeler",
      title: "Sıcak Mezeler",
      description: "Sıcak servis edilen lezzetli başlangıçlar",
      items: [
        {
          name: "Sigara Böreği",
          description: "El açması yufka, beyaz peynir, maydanoz (6 adet)",
          price: "95"
        },
        {
          name: "Mantarlı Sote",
          description: "Taze mantar, tereyağı, taze kekik",
          price: "110"
        },
        {
          name: "Kiremitte Kaşarlı Mantar",
          description: "Taze mantar, kaşar peyniri, kiremitte servis",
          price: "135"
        },
        {
          name: "Kalamar Tava",
          description: "Taze kalamar halkası, özel tatar sos",
          price: "165"
        },
        {
          name: "Karides Güveç",
          description: "Jumbo karides, domates sos, kaşar peyniri",
          price: "185"
        },
        {
          name: "Fırında Peynir",
          description: "4 peynir karışımı, taze domates",
          price: "120"
        },
        {
          name: "Arnavut Ciğeri",
          description: "Dana ciğer, soğan, sumak",
          price: "145"
        },
      ],
    },
    {
      id: "salatalar",
      title: "Salatalar",
      description: "Taze ve sağlıklı salata çeşitleri",
      items: [
        {
          name: "Mevsim Salata",
          description: "Taze mevsim sebzeleri, zeytinyağlı sos",
          price: "75"
        },
        {
          name: "Çoban Salata",
          description: "Domates, salatalık, biber, soğan, nar ekşisi",
          price: "70"
        },
        {
          name: "Roka Salata",
          description: "Taze roka, çilek, keçi peyniri, ceviz, bal-hardal sos",
          price: "95"
        },
        {
          name: "Sezar Salata",
          description: "Marul, parmesan, kruton, Sezar sos, tavuk opsiyonlu",
          price: "110"
        },
        {
          name: "Akdeniz Salata",
          description: "Taze sebzeler, zeytinyağı, baget ekmek",
          price: "85"
        },
      ],
    },
    {
      id: "et-yemekleri",
      title: "Et Yemekleri",
      description: "Özenle pişirilmiş et çeşitleri",
      items: [
        {
          name: "Izgara Köfte",
          description: "Dana eti, özel baharatlar, közde pişirilmiş (6 adet)",
          price: "185"
        },
        {
          name: "Adana Kebap",
          description: "Dana kıyma, acı biber, özel baharat karışımı",
          price: "195"
        },
        {
          name: "Urfa Kebap",
          description: "Az acılı kıyma kebap, geleneksel lezzet",
          price: "195"
        },
        {
          name: "Kuzu Pirzola",
          description: "Taze kuzu pirzola, ızgara (5 adet)",
          price: "285"
        },
        {
          name: "Dana Antrikot",
          description: "200gr dana antrikot, özel marine, ızgara",
          price: "325"
        },
        {
          name: "Bonfile",
          description: "180gr dana bonfile, mantar sosu",
          price: "385"
        },
        {
          name: "Wagyu Steak",
          description: "250gr A5 Wagyu dana bonfile, truffle sos",
          price: "850"
        },
        {
          name: "Kuzu İncik",
          description: "Yavaş pişmiş kuzu incik, sebze yatağı",
          price: "295"
        },
      ],
    },
    {
      id: "tavuk-yemekleri",
      title: "Tavuk Yemekleri",
      description: "Farklı pişirme teknikleriyle tavuk lezzetleri",
      items: [
        {
          name: "Tavuk Şiş",
          description: "Marine edilmiş tavuk göğsü, ızgara",
          price: "165"
        },
        {
          name: "Tavuk Pirzola",
          description: "Özel soslu tavuk pirzola, ızgara",
          price: "175"
        },
        {
          name: "Tavuk Sote",
          description: "Tavuk göğsü, mantar, renkli biber, krema",
          price: "185"
        },
        {
          name: "Tavuk Kanat",
          description: "Baharatlı tavuk kanat, özel sos",
          price: "145"
        },
      ],
    },
    {
      id: "balik-deniz-urunleri",
      title: "Balık & Deniz Ürünleri",
      description: "Günlük taze balık ve deniz ürünleri",
      items: [
        {
          name: "Somon Izgara",
          description: "Norveç somonlu, sebze garnitür",
          price: "285"
        },
        {
          name: "Levrek Buğulama",
          description: "Taze levrek, sebze yatağı, özel sos",
          price: "295"
        },
        {
          name: "Karides Tava",
          description: "Jumbo karides, tereyağı, sarımsak",
          price: "245"
        },
        {
          name: "İstakoz",
          description: "Taze ıstakoz, kömürde pişmiş",
          price: "650"
        },
        {
          name: "Ahtapot Izgara",
          description: "Yumuşacık ahtapot, zeytinyağlı garnitür",
          price: "225"
        },
      ],
    },
    {
      id: "makarna-risotto",
      title: "Makarna & Risotto",
      description: "İtalyan mutfağından özel lezzetler",
      items: [
        {
          name: "Penne Arrabbiata",
          description: "Penne makarna, acılı domates sos, parmesan",
          price: "125"
        },
        {
          name: "Fettuccine Alfredo",
          description: "Fettuccine, krema sos, parmesan, tavuk opsiyonlu",
          price: "145"
        },
        {
          name: "Mantarlı Risotto",
          description: "Arborio pirinci, mantar, parmesan",
          price: "155"
        },
        {
          name: "Istakozlu Risotto",
          description: "Arborio pirinci, ıstakoz, frenk üzümü, parmesan",
          price: "385"
        },
        {
          name: "Deniz Mahsullü Makarna",
          description: "Linguine, karidesli, midyeli, domates sos",
          price: "195"
        },
      ],
    },
    {
      id: "garniturler",
      title: "Garnitürler",
      description: "Ana yemeğinizi tamamlayan yan ürünler",
      items: [
        {
          name: "Pirinç Pilav",
          description: "Tereyağlı pirinç pilav, nohut",
          price: "45"
        },
        {
          name: "Bulgur Pilav",
          description: "Geleneksel bulgur pilav",
          price: "40"
        },
        {
          name: "Patates Kızartması",
          description: "Taze patates, ince dilim",
          price: "55"
        },
        {
          name: "Közlenmiş Sebze",
          description: "Mevsim sebzeleri, ızgara",
          price: "65"
        },
        {
          name: "Patates Püresi",
          description: "Tereyağlı, kremsi patates püresi",
          price: "60"
        },
      ],
    },
    {
      id: "tatlilar",
      title: "Tatlılar",
      description: "Özel sunumlarda lezzetli tatli seçenekleri",
      items: [
        {
          name: "Künefe",
          description: "Tel kadayıf, peynir, fıstık, şerbet",
          price: "95"
        },
        {
          name: "Fıstıklı Baklava",
          description: "El açması yufka, Antep fıstığı (4 adet)",
          price: "85"
        },
        {
          name: "Fırın Sütlaç",
          description: "Karamelize sütlaç, vanilya, tarçın",
          price: "75"
        },
        {
          name: "San Sebastian",
          description: "Fırında pişmiş cheesecake, meyveli sos",
          price: "110"
        },
        {
          name: "Tiramisu",
          description: "Klasik İtalyan tiramisu, mascarpone",
          price: "105"
        },
        {
          name: "Magnolia",
          description: "Muhallebi, frambuaz sos, fındık",
          price: "95"
        },
        {
          name: "Triliçe",
          description: "Üç sütlü kek, karamel sos",
          price: "90"
        },
        {
          name: "Soufflé",
          description: "Sıcak çikolata soufflé, vanilyalı dondurma",
          price: "125"
        },
        {
          name: "İrmik Helvası",
          description: "Fındıklı irmik helvası, dondurma",
          price: "80"
        },
      ],
    },
    {
      id: "icecekler",
      title: "İçecekler",
      description: "Serinletici ve sıcak içecek seçenekleri",
      items: [
        {
          name: "Kola / Fanta / Sprite",
          description: "250ml kutu",
          price: "35"
        },
        {
          name: "Maden Suyu",
          description: "500ml şişe su",
          price: "20"
        },
        {
          name: "Ayran",
          description: "Taze günlük ayran",
          price: "30"
        },
        {
          name: "Şalgam",
          description: "Acılı veya acısız",
          price: "35"
        },
        {
          name: "Taze Sıkılmış Portakal Suyu",
          description: "250ml",
          price: "65"
        },
        {
          name: "Limonata",
          description: "Ev yapımı limonata, nane",
          price: "55"
        },
        {
          name: "Türk Kahvesi",
          description: "Geleneksel Türk kahvesi",
          price: "45"
        },
        {
          name: "Espresso",
          description: "Çift shot espresso",
          price: "50"
        },
        {
          name: "Cappuccino",
          description: "Espresso, süt köpüğü",
          price: "60"
        },
        {
          name: "Latte",
          description: "Espresso, bol sütlü",
          price: "60"
        },
        {
          name: "Çay",
          description: "Geleneksel demlik çayı",
          price: "25"
        },
      ],
    },
  ];

  const filteredCategories = activeCategory === "all"
    ? menuCategories
    : menuCategories.filter(cat => cat.id === activeCategory);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Smooth Slider */}
      <section className="relative h-[50vh] md:h-[55vh] overflow-hidden bg-[#1a1a1a]">
        {/* Background Slider */}
        <div className="absolute inset-0">
          <div className="relative w-full h-full">
            {[
              "/foto_galeri/3074327624.jpg",
              "/foto_galeri/2385527482.jpg",
              "/foto_galeri/2888925896.jpg",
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
                  alt={`Menü Hero ${index + 1}`}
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
                <span className="text-xs md:text-sm text-gray-200 font-medium tracking-wide">Restaurant Menümüz</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight px-2">
                <span className="text-[#EBD391]">Lezzet Dünyamız</span>
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-gray-200 font-medium max-w-2xl mx-auto px-2">
                <span className="text-[#EBD391] font-semibold">Deneyimli şeflerimiz</span> tarafından özenle hazırlanan, <span className="text-[#EBD391] font-semibold">taze ve kaliteli malzemelerle</span> sunulan benzersiz lezzetler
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

      {/* Kategori Navigasyon */}
      <section id="menu-section" className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-6">
          <div className="relative flex items-center">
            {/* Sol Ok */}
            <button
              onClick={scrollLeft}
              className="absolute left-0 z-10 w-10 h-10 bg-[#C82F2F] hover:bg-[#a02525] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
              aria-label="Sola kaydır"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Kategori Listesi */}
            <div
              ref={scrollContainerRef}
              className="flex items-center gap-4 overflow-x-auto py-6 scrollbar-hide scroll-smooth px-12"
            >
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-6 py-3 rounded-full font-semibold text-sm whitespace-nowrap transition-all duration-300 ${
                activeCategory === "all"
                  ? "bg-[#3D4A66] text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Tüm Menü
            </button>
            {menuCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full font-semibold text-sm whitespace-nowrap transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-[#3D4A66] text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category.title}
              </button>
            ))}
            </div>

            {/* Sağ Ok */}
            <button
              onClick={scrollRight}
              className="absolute right-0 z-10 w-10 h-10 bg-[#C82F2F] hover:bg-[#a02525] rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
              aria-label="Sağa kaydır"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Menü İçeriği */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto space-y-24">
            {filteredCategories.map((category, index) => (
              <div key={category.id} className="scroll-mt-32">
                {/* Kategori Başlığı */}
                <div className="mb-12">
                  <div className="flex items-center gap-6 mb-4">
                    <div className="flex-grow h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
                    <h2 className="text-4xl md:text-5xl font-bold text-[#3D4A66] tracking-tight">
                      {category.title}
                    </h2>
                    <div className="flex-grow h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
                  </div>
                  <p className="text-center text-gray-600 text-lg">
                    {category.description}
                  </p>
                </div>

                {/* Yemekler Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {category.items.map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#C82F2F]/20"
                    >
                      <div className="flex justify-between items-start gap-4 mb-3">
                        <h3 className="text-xl font-bold text-[#3D4A66] group-hover:text-[#C82F2F] transition-colors">
                          {item.name}
                        </h3>
                        <div className="flex items-baseline gap-1 flex-shrink-0">
                          <span className="text-2xl font-bold text-[#C82F2F]">{item.price}</span>
                          <span className="text-sm text-gray-500">₺</span>
                        </div>
                      </div>

                      <p className="text-gray-600 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Hover Effect Line */}
                      <div className="absolute bottom-0 left-8 right-8 h-1 bg-gradient-to-r from-[#C82F2F] to-[#EBD391] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Özel Notlar */}
      <section className="py-24 bg-gradient-to-br from-[#3D4A66] to-[#2a3346] text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Menümüz Hakkında
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Bilmeniz gereken önemli detaylar
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all">
                <div className="w-12 h-12 bg-gradient-to-br from-[#C82F2F] to-[#a02525] rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">Taze Malzeme</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Tüm yemeklerimizde günlük taze ve organik malzemeler kullanılmaktadır
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all">
                <div className="w-12 h-12 bg-gradient-to-br from-[#EBD391] to-[#d4b866] rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">Profesyonel Ekip</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Deneyimli şeflerimiz ve mutfak ekibimiz sizin için çalışıyor
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all">
                <div className="w-12 h-12 bg-gradient-to-br from-[#3D4A66] to-[#2a3346] rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">Özel İstekler</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Menülerimiz tamamen özelleştirilebilir ve esnek yapıdadır
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all">
                <div className="w-12 h-12 bg-gradient-to-br from-[#C82F2F] to-[#a02525] rounded-xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">Özel Diyet</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Vejetaryen, vegan, glutensiz alternatif menülerimiz mevcuttur
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white" />
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
          <div className="absolute top-20 right-20 w-64 h-64 bg-[#C82F2F] rounded-full filter blur-3xl" />
          <div className="absolute bottom-20 right-40 w-96 h-96 bg-[#3D4A66] rounded-full filter blur-3xl" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl md:text-6xl font-bold mb-8 text-[#3D4A66] leading-tight">
              Lezzetli Bir Deneyim<br />
              Sizi Bekliyor
            </h2>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed">
              Detaylı menü bilgisi ve rezervasyon için bizimle iletişime geçin
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                href="/rezervasyon"
                className="group relative inline-block bg-[#C82F2F] text-white px-12 py-6 rounded-full overflow-hidden font-bold text-lg shadow-xl"
              >
                <span className="relative z-10 transition-colors duration-500 group-hover:text-white">
                  Rezervasyon Yap
                </span>
                <div className="absolute bottom-0 left-0 w-full h-0 bg-black transition-all duration-500 ease-out group-hover:h-full" />
              </Link>

              <Link
                href="/iletisim"
                className="group relative inline-block bg-[#3D4A66] text-white px-12 py-6 rounded-full overflow-hidden font-bold text-lg shadow-xl"
              >
                <span className="relative z-10 transition-colors duration-500 group-hover:text-white">
                  İletişime Geç
                </span>
                <div className="absolute bottom-0 left-0 w-full h-0 bg-black transition-all duration-500 ease-out group-hover:h-full" />
              </Link>
            </div>

            <div className="mt-12 pt-12 border-t border-gray-200">
              <p className="text-gray-500 text-sm mb-4">Bize Ulaşın</p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center text-sm text-gray-600">
                <a href="tel:02223243333" className="hover:text-[#C82F2F] transition-colors">
                  <span className="font-semibold">Telefon:</span> 0 222 324 33 33
                </a>
                <a href="mailto:info@esbahce.com" className="hover:text-[#C82F2F] transition-colors">
                  <span className="font-semibold">Email:</span> info@esbahce.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
