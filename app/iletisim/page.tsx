"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Iletisim() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    console.log("Form data:", formData);
    alert("Mesajınız alındı! En kısa sürede size dönüş yapacağız.");

    setIsSubmitting(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Modern Slider */}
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
                  alt={`İletişim Hero ${index + 1}`}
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
                <span className="text-xs md:text-sm text-gray-200 font-medium tracking-wide">Bize Ulaşın</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight px-2">
                <span className="text-[#EBD391]">İletişim</span>
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-gray-200 font-medium max-w-xl mx-auto px-2">
                Sorularınız ve <span className="text-[#EBD391] font-semibold">rezervasyon talepleriniz</span> için bizimle iletişime geçin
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

      {/* Contact Info Cards - Modern */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 text-[#3D4A66] tracking-tight">
              <span className="text-[#C82F2F]">İletişim</span> Bilgileri
            </h2>
            <div className="w-20 h-1 bg-[#EBD391] mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Adres */}
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-[#C82F2F] to-[#a02525] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-[#3D4A66]">Adres</h3>
              <p className="text-gray-600 leading-relaxed">
                Orhangazi, Karabayır Bağları 11. Durak<br />
                Ziraat Cd. No:191, 26160<br />
                Eskişehir / Odunpazarı
              </p>
            </div>

            {/* Telefon */}
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-[#C82F2F] to-[#a02525] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-[#3D4A66]">Telefon</h3>
              <a href="tel:02223243333" className="text-gray-600 hover:text-[#C82F2F] transition-colors block font-medium text-lg">
                0 222 324 33 33
              </a>
            </div>

            {/* Email & Web */}
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-[#C82F2F] to-[#a02525] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3 text-[#3D4A66]">E-posta & Web</h3>
              <a href="mailto:info@esbahce.com" className="text-gray-600 hover:text-[#C82F2F] transition-colors block mb-2 font-medium">
                info@esbahce.com
              </a>
              <a href="https://www.esbahce.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-[#C82F2F] transition-colors block font-medium">
                www.esbahce.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Form ve Bilgiler */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {/* İletişim Formu */}
            <div className="lg:col-span-2">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-[#3D4A66] mb-3">
                  Mesaj Gönderin
                </h2>
                <p className="text-gray-600">
                  Formu doldurarak bizimle iletişime geçebilirsiniz. En kısa sürede size dönüş yapacağız.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                      Ad Soyad *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3D4A66] focus:border-transparent transition-all outline-none"
                      placeholder="Adınız ve soyadınız"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Telefon *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3D4A66] focus:border-transparent transition-all outline-none"
                      placeholder="0 (XXX) XXX XX XX"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    E-posta *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3D4A66] focus:border-transparent transition-all outline-none"
                    placeholder="ornek@email.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                    Konu *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3D4A66] focus:border-transparent transition-all outline-none cursor-pointer"
                  >
                    <option value="">Konu seçiniz</option>
                    <option value="rezervasyon">Rezervasyon Talebi</option>
                    <option value="dugun">Düğün Organizasyonu</option>
                    <option value="etkinlik">Özel Etkinlik</option>
                    <option value="bilgi">Genel Bilgi</option>
                    <option value="oneri">Öneri ve Şikayet</option>
                    <option value="diger">Diğer</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Mesajınız *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3D4A66] focus:border-transparent transition-all resize-none outline-none"
                    placeholder="Mesajınızı buraya yazın..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative w-full bg-[#C82F2F] text-white px-8 py-4 rounded-xl font-bold text-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                  <span className="relative z-10">{isSubmitting ? "Gönderiliyor..." : "Mesajı Gönder"}</span>
                  <div className="absolute bottom-0 left-0 w-full h-0 bg-black transition-all duration-500 ease-out group-hover:h-full" />
                  <span className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 font-bold">
                    {isSubmitting ? "Gönderiliyor..." : "Mesajı Gönder"}
                  </span>
                </button>

                <p className="text-sm text-gray-500">
                  * İşaretli alanların doldurulması zorunludur
                </p>
              </form>
            </div>

            {/* Sidebar Bilgiler */}
            <div className="space-y-8">
              {/* Çalışma Saatleri */}
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <h3 className="text-xl font-bold text-[#3D4A66] mb-4 flex items-center gap-2">
                  <svg className="w-6 h-6 text-[#C82F2F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Çalışma Saatleri
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="font-semibold text-gray-700">Pazartesi - Cuma</span>
                    <span className="text-gray-600">09:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-200">
                    <span className="font-semibold text-gray-700">Cumartesi - Pazar</span>
                    <span className="text-gray-600">10:00 - 16:00</span>
                  </div>
                  <div className="pt-2">
                    <p className="text-xs text-gray-500">Resmi tatillerde kapalıyız</p>
                  </div>
                </div>
              </div>

              {/* Hızlı İletişim */}
              <div className="bg-[#3D4A66] rounded-lg p-6 text-white">
                <h3 className="text-xl font-bold mb-4">Hızlı İletişim</h3>
                <div className="space-y-4">
                  <a href="tel:02223243333" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs opacity-75">Telefon</div>
                      <div className="font-semibold">0 222 324 33 33</div>
                    </div>
                  </a>

                  <a href="mailto:info@esbahce.com" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs opacity-75">E-posta</div>
                      <div className="font-semibold">info@esbahce.com</div>
                    </div>
                  </a>

                  <a href="https://www.esbahce.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs opacity-75">Web</div>
                      <div className="font-semibold">www.esbahce.com</div>
                    </div>
                  </a>
                </div>
              </div>

              {/* Sosyal Medya */}
              <div>
                <h3 className="text-lg font-bold text-[#3D4A66] mb-4">Sosyal Medya</h3>
                <div className="flex gap-3">
                  <a href="#" className="w-11 h-11 bg-gray-100 hover:bg-[#1877F2] rounded-lg flex items-center justify-center transition-all group" aria-label="Facebook">
                    <svg className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
                    </svg>
                  </a>
                  <a href="#" className="w-11 h-11 bg-gray-100 hover:bg-gradient-to-br hover:from-[#F58529] hover:to-[#DD2A7B] rounded-lg flex items-center justify-center transition-all group" aria-label="Instagram">
                    <svg className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772 4.915 4.915 0 0 1-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 0 1-1.772-1.153 4.904 4.904 0 0 1-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.897 4.897 0 0 1 5.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.25a1.25 1.25 0 0 0-2.5 0 1.25 1.25 0 0 0 2.5 0zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />
                    </svg>
                  </a>
                  <a href="#" className="w-11 h-11 bg-gray-100 hover:bg-[#1DA1F2] rounded-lg flex items-center justify-center transition-all group" aria-label="Twitter">
                    <svg className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                  <a href="#" className="w-11 h-11 bg-gray-100 hover:bg-[#25D366] rounded-lg flex items-center justify-center transition-all group" aria-label="WhatsApp">
                    <svg className="w-5 h-5 text-gray-600 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Harita */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#3D4A66] mb-3">
              Konumumuz
            </h2>
            <p className="text-gray-600">
              Mekanımızı görmek ve detaylı bilgi almak için adresimizi ziyaret edebilirsiniz
            </p>
          </div>

          <div className="max-w-5xl mx-auto rounded-lg overflow-hidden shadow-lg h-[450px] bg-gray-200">
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#3D4A66] rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <p className="text-gray-600 font-semibold">Harita Entegrasyonu</p>
                <p className="text-gray-500 text-sm mt-2">Google Maps buraya eklenecektir</p>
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
            <span className="text-sm text-gray-200 font-medium tracking-wide">Rezervasyon</span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight leading-tight text-white">
            <span className="text-[#EBD391]">Özel Gününüz</span> İçin<br className="hidden md:block" /> Rezervasyon Yapın
          </h2>

          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-gray-200 font-light leading-relaxed">
            Hayalinizdeki <span className="text-[#EBD391] font-semibold">düğün ve etkinlikler</span> için hemen bizimle iletişime geçin
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/rezervasyon"
              className="group relative inline-block bg-[#C82F2F] text-white px-10 py-4 rounded-xl font-bold text-lg shadow-2xl overflow-hidden transition-all duration-300 hover:shadow-[#C82F2F]/50 hover:-translate-y-1"
            >
              <span className="relative z-10">Rezervasyon Yap</span>
              <div className="absolute bottom-0 left-0 w-full h-0 bg-black transition-all duration-500 ease-out group-hover:h-full" />
              <span className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 font-bold">
                Rezervasyon Yap
              </span>
            </Link>

            <a
              href="tel:02223243333"
              className="group relative inline-block bg-transparent text-white px-10 py-4 rounded-xl font-bold text-lg border-2 border-white/40 overflow-hidden transition-all duration-300 hover:border-white hover:-translate-y-1 hover:shadow-xl"
            >
              <span className="relative z-10">Hemen Ara</span>
              <div className="absolute top-0 left-0 w-full h-0 bg-[#C82F2F] transition-all duration-500 ease-out group-hover:h-full" />
              <span className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 font-bold">
                Hemen Ara
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
