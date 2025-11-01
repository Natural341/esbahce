"use client";

import Image from "next/image";
import { useState } from "react";

export default function Rezervasyon() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "",
    eventType: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form gönderme işlemi burada yapılacak
    console.log("Form data:", formData);
    alert("Rezervasyon talebiniz alındı! En kısa sürede size dönüş yapacağız.");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[75vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1519167758481-83f29da8a43f?q=80&w=2400"
          alt="Rezervasyon"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#3D4A66]/95 via-[#3D4A66]/80 to-transparent" />
        <div className="relative h-full flex items-center justify-center text-center px-6">
          <div className="max-w-5xl mx-auto">
            <div className="inline-block bg-white/5 backdrop-blur-sm border border-white/10 px-6 py-2 rounded-full mb-8">
              <span className="text-[#EBD391] font-semibold uppercase tracking-[0.3em] text-xs">Rezervasyon</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 leading-tight">
              Özel Gününüz İçin
              <br />
              <span className="gradient-text">Yerinizi Ayırtın</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
              Unutulmaz anlarınız için mekanımızı şimdi rezerve edin. Hızlı ve kolay rezervasyon için formu doldurun.
            </p>
            <a
              href="#form"
              className="inline-block bg-[#C82F2F] text-white px-10 py-5 rounded-full hover:bg-[#a02525] transition-all font-bold uppercase text-sm shadow-2xl hover:scale-105"
            >
              Rezervasyon Formu
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Rezervasyon Formu */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <div>
              <h2 className="text-4xl font-bold mb-6 text-[#3D4A66]">
                Rezervasyon Formu
              </h2>
              <p className="text-gray-600 mb-8">
                Lütfen aşağıdaki formu eksiksiz doldurun. En kısa sürede size dönüş yapacağız.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">
                    Ad Soyad *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C82F2F] focus:border-transparent transition-all"
                    placeholder="Adınızı ve soyadınızı girin"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">
                      E-posta *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C82F2F] focus:border-transparent transition-all"
                      placeholder="ornek@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-2">
                      Telefon *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C82F2F] focus:border-transparent transition-all"
                      placeholder="0 (XXX) XXX XX XX"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="date" className="block text-sm font-bold text-gray-700 mb-2">
                      Etkinlik Tarihi *
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C82F2F] focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="time" className="block text-sm font-bold text-gray-700 mb-2">
                      Saat
                    </label>
                    <input
                      type="time"
                      id="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C82F2F] focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="guests" className="block text-sm font-bold text-gray-700 mb-2">
                      Kişi Sayısı *
                    </label>
                    <input
                      type="number"
                      id="guests"
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      required
                      min="1"
                      max="500"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C82F2F] focus:border-transparent transition-all"
                      placeholder="Misafir sayısı"
                    />
                  </div>

                  <div>
                    <label htmlFor="eventType" className="block text-sm font-bold text-gray-700 mb-2">
                      Etkinlik Türü *
                    </label>
                    <select
                      id="eventType"
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C82F2F] focus:border-transparent transition-all"
                    >
                      <option value="">Seçiniz</option>
                      <option value="dugun">Düğün</option>
                      <option value="nisan">Nişan</option>
                      <option value="dogum-gunu">Doğum Günü</option>
                      <option value="sunnet">Sünnet</option>
                      <option value="kina">Kına Gecesi</option>
                      <option value="kurumsal">Kurumsal Etkinlik</option>
                      <option value="diger">Diğer</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">
                    Mesajınız
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C82F2F] focus:border-transparent transition-all resize-none"
                    placeholder="Özel istekleriniz veya notlarınız..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#C82F2F] text-white px-8 py-4 rounded-full hover:bg-[#a02525] transition-all font-bold uppercase shadow-lg hover:scale-105"
                >
                  Rezervasyon Yap
                </button>

                <p className="text-sm text-gray-500 text-center">
                  * İşaretli alanlar zorunludur
                </p>
              </form>
            </div>

            {/* Bilgi Kartları */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-xl p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-[#C82F2F] to-[#a02525] rounded-full flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-[#3D4A66]">Hızlı Rezervasyon</h3>
                <p className="text-gray-700 mb-4">
                  Formu doldurduktan sonra en geç 24 saat içinde size dönüş yapıyoruz.
                </p>
                <p className="text-gray-700">
                  Acil durumlar için doğrudan telefon ile iletişime geçebilirsiniz.
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-xl p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-[#EBD391] to-[#d4b866] rounded-full flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-[#3D4A66]">Ön Görüşme</h3>
                <p className="text-gray-700 mb-4">
                  Rezervasyonunuzdan önce mekanımızı gezebilir, menülerimizi tadabilirsiniz.
                </p>
                <p className="text-gray-700">
                  Detaylı bilgi almak için randevu oluşturabilirsiniz.
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-xl p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-[#3D4A66] to-[#2a3346] rounded-full flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-[#3D4A66]">Doğrudan İletişim</h3>
                <p className="text-gray-700 mb-4">
                  <strong>Telefon:</strong><br />
                  +90 XXX XXX XX XX
                </p>
                <p className="text-gray-700">
                  <strong>E-posta:</strong><br />
                  info@esbahce.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SSS */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center text-[#3D4A66]">
              Sıkça Sorulan Sorular
            </h2>

            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-3 text-[#3D4A66]">
                  Rezervasyon ne kadar önceden yapılmalı?
                </h3>
                <p className="text-gray-700">
                  Düğün organizasyonları için en az 3-6 ay önceden rezervasyon yapmanızı öneriyoruz.
                  Diğer etkinlikler için 1-2 ay yeterli olabilir.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-3 text-[#3D4A66]">
                  Kapora ücreti var mı?
                </h3>
                <p className="text-gray-700">
                  Evet, rezervasyonunuzu garantiye almak için kapora ödemesi gerekmektedir.
                  Detaylı bilgi için bizimle iletişime geçin.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-3 text-[#3D4A66]">
                  İptal ve değişiklik koşulları nelerdir?
                </h3>
                <p className="text-gray-700">
                  İptal ve değişiklik koşulları rezervasyon sözleşmesinde detaylı olarak belirtilmektedir.
                  Genel olarak, etkinlik tarihinden 30 gün öncesine kadar değişiklik yapılabilir.
                </p>
              </div>

              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-3 text-[#3D4A66]">
                  Mekanı önceden görebilir miyim?
                </h3>
                <p className="text-gray-700">
                  Elbette! Randevu alarak mekanımızı gezebilir, şeflerimizle tanışabilir ve
                  menü tadımı yapabilirsiniz.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
