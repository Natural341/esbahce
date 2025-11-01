"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";

// Blog içerikleri
const blogContents: Record<string, {
  title: string;
  content: string;
  image: string;
  date: string;
  category: string;
}> = {
  "1": {
    title: "Esbahçede Kapalı Salonunda Kış Sezonunda Unutulmaz Bir Düğün",
    image: "/blog/indir.jpg",
    date: "15 Ocak 2025",
    category: "Düğün",
    content: `Kış ayları, sıcak atmosferi, zarif dekorasyonları ve romantik havasıyla düğünler için ideal bir dönem olabilir. Eğer kış mevsiminde, sevdiklerinizle birlikte, sıcak ve zarif bir ortamda düğün yapmak istiyorsanız, Esbahçe Restaurant'ın kapalı salonu tam size göre. Doğanın içinde yer alan, şıklığı ve konforu ile öne çıkan kapalı salon, kış sezonunda unutulmaz bir düğün deneyimi sunuyor. Bu yazımızda, Esbahçe'de kış düğünü yapmanın avantajlarını ve salonun sunduğu olanakları keşfedeceksiniz.

## Kapalı Salon: Sıcak ve Romantik Bir Atmosfer

Esbahçe'nin kapalı salonu, kışın soğuk günlerinde bile sıcacık bir ortam sunar. Geniş pencereleri sayesinde doğal ışık alır, ancak dışarıdaki kış manzarası da düğününüze eşlik eder. Salonun iç dekorasyonu, modern çizgilerle geleneksel dokunuşları birleştirir, misafirlerinizi sıcak bir ortamda ağırlamanıza olanak tanır. Yüksek tavanlar, zarif şamdanlar, özel aydınlatmalar ve şık mobilyalar, kış düğününüzü hayalinizdeki gibi romantik ve etkileyici kılar.

## Kış Düğünü İçin Mükemmel Menü Seçenekleri

Kış mevsiminde, misafirlerinize sıcak ve lezzetli yemekler sunmak önemli bir detaydır. Esbahçe Restaurant, menüsünde kış sezonuna özel tatlar da sunar. Etli yemeklerden zeytinyağlı mezeler, sıcak çorbalar ve tatlılara kadar geniş bir seçenek bulunur. Ayrıca, sıcak içecek servisleri ile davetlilerinizin soğuk havada içini ısıtacak alternatifler de sunulmaktadır. Restoranın uzman şefleri, kış sezonuna uygun menüler hazırlayarak, misafirlerinize mükemmel bir gastronomik deneyim yaşatır.

## Konforlu ve Şık Bir Mekan

Esbahçe Restaurant'ın kapalı salonu, konforlu ve şık tasarımıyla davetlilerinizin rahatça eğlenebileceği bir alan sunar. Salon, geniş ve ferah olup, her türlü düğün organizasyonuna uygun olarak şekillendirilir. Misafirlerinizi en iyi şekilde ağırlamak için gereken her şey düşünülmüş; şık masa düzenlemeleri, özel ışıklandırma ve son derece dikkatli bir şekilde yapılan dekorasyon, düğün gününüzü benzersiz kılar. Kapalı salon, kış aylarının serin havasından uzak, sıcacık ve konforlu bir atmosferde düğününüzü yapmanızı sağlar.

## Kış Düğününde Profesyonel Hizmet

Esbahçe Restaurant, kış sezonundaki düğünler için profesyonel hizmetler sunar. Deneyimli organizatörler, düğününüzün her aşamasını özenle planlar, salonun dekorasyonundan menüye kadar her şey sizin isteklerinize göre şekillendirilir. Düğün günü boyunca, misafirlerinizin ihtiyaçlarıyla ilgilenen bir ekip, her detayı kusursuz bir şekilde yönetir. Sizin için sadece anın tadını çıkarmak kalır.

## Sonuç: Kışın Doğal Güzelliğiyle Düğün

Esbahçe Restaurant'ın kapalı salonunda, kış sezonunun romantik havası ve doğanın sunduğu zarafeti bir araya getirebilirsiniz. Kış düğünü, sıcacık bir ortamda, şık bir atmosferde, özenle hazırlanmış bir menüyle hayalinizdeki gibi gerçekleşir. Eğer unutulmaz bir kış düğünü yapmak istiyorsanız, Esbahçe'deki kapalı salon, size mükemmel bir seçenek sunuyor. Bu eşsiz atmosferde, hayallerinizdeki düğünü gerçekleştirebilir, sevdiklerinizle birlikte unutulmaz anılar biriktirebilirsiniz.`
  },
  "2": {
    title: "Hayallerinizi Doğayla Bütünleştirin: Esbahçede Unutulmaz Bir Düğün",
    image: "/blog/indir (1).jpg",
    date: "10 Ocak 2025",
    category: "Menü",
    content: `Hayatınızın en özel günlerinden biri olan düğün, her detayının özenle planlanması gereken bir anıdır. Düğün mekanının, atmosferinin ve sunduğu deneyimin, bu özel günü daha da anlamlı hale getirdiği kesin. Eğer siz de doğanın içinde, huzur veren bir ortamda unutulmaz bir düğün yapmak istiyorsanız, Esbahçe Restaurant tam aradığınız yer olabilir. Doğayla iç içe, zarif bir atmosferde gerçekleşen bir düğün, hayallerinizi gerçeğe dönüştürmek için Esbahçe, size mükemmel bir ortam sunuyor.

## Doğayla Bütünleşen Büyülü Bir Atmosfer

Esbahçe Restaurant, doğanın sunduğu tüm güzellikleri en zarif şekilde kucaklıyor. Açık hava alanları, yemyeşil bahçeler, şırıl şırıl akan bir dere ve çevredeki doğal manzaralar, düğün gününüzü özel kılacak tüm atmosferi sağlıyor. Doğanın kalbinde yer alan bu mekan, şehir hayatının gürültüsünden uzak, sakin ve huzurlu bir ortamda düğün yapma imkanı sunuyor.

Esbahçe'nin büyüleyici peyzajı, her adımda görsel bir şölen sunuyor. Düğün töreninizin başlamasıyla birlikte, etrafınızdaki doğanın huzur veren sesleri ve güzellikleriyle büyülenirsiniz. Her köşe, bir tablo gibi sizi sarar, davetlileriniz ise bu eşsiz manzarada sizin mutluluğunuzu paylaşıyor.

## Şıklık ve Zarafetin Buluştuğu Mekan

Esbahçe Restaurant, her tür düğün organizasyonuna uygun alanlar sunuyor. İster açık havada bir tören yapmak isterseniz, ister şık bir kapalı alanda; mekanın her iki seçeneği de zarif ve şık bir şekilde tasarlanmıştır. Geniş ve ferah bir alanda yapılan düğünler, davetlilerin rahatça hareket edebilmesini sağlar. Düğün masalarından yerleştirilmiş zarif çiçekler, şamdanlar ve dekoratif unsurlar, mekanın zarif atmosferini tamamlar.

## Düğün Menüsü: Lezzetli Bir Başlangıç

Düğününüzün sadece görsel değil, aynı zamanda lezzet açısından da unutulmaz olmasını isterseniz, Esbahçe Restaurant'taki menü tam size göre. Geleneksel Türk mutfağının en özel tatlarından, modern dokunuşlarla hazırlanan gurme yemeklere kadar geniş bir seçenek sunuluyor. Meze çeşitlerinden ana yemeklere, tatlılardan içeceklere kadar her şey, özenle hazırlanır. Düğün menüsünü hazırlarken, misafirlerinizin damak zevkine hitap eden çeşitler ve sunumlarla yemek deneyimini zirveye taşıyabilirsiniz.

## Unutulmaz Anlar İçin Profesyonel Hizmet

Esbahçe Restaurant, düğün organizasyonunuzu kusursuz bir şekilde gerçekleştirebilmek için profesyonel bir ekip ile hizmet verir. Deneyimli organizatörler, düğün gününüzün her anını planlar ve en ince detayları düşünür. Dekorasyon, müzik, ışıklandırma, fotoğraf ve video çekimi gibi tüm ayrıntılar, sizin istekleriniz doğrultusunda şekillenir. Düğün gününüzde hiçbir aksaklık olmadan, sadece anın tadını çıkarabilirsiniz.

## Doğanın İçinde Bir Balayı Başlangıcı

Düğün gününüzden sonra, düğün sonrası balayı için Esbahçe'nin doğal atmosferinde geçireceğiniz huzurlu bir gün hayal edin. Doğayla iç içe bir ortamda, sessizliği dinleyerek geçireceğiniz birkaç gün, stresinizi atmanıza ve huzur bulmanıza yardımcı olabilir. Esbahçe, doğanın kalbinde sunduğu bu atmosferle, bir balayının en keyifli başlangıcını yapmanıza olanak tanır.

## Sonuç

Esbahçe Restaurant, hayallerinizi doğayla birleştirerek, unutulmaz bir düğün deneyimi sunuyor. Doğal güzellikleri, şıklığı ve zarafetiyle, hem sizin hem de davetlilerinizin unutamayacağı bir gün yaşamanızı sağlıyor. Düğün mekânınızın, sadece bir yer olmasından çok, bir deneyim haline gelmesini istiyorsanız, Esbahçe'deki bu özel atmosferde siz de hayalinizdeki düğünü gerçekleştirebilirsiniz. Unutulmaz bir düğün için doğru adres, Esbahçe!`
  },
  "3": {
    title: "Esbahçe Restaurant'ta Soğuk Mezelerin Hikayesi ve Tadı",
    image: "/blog/indir (2).jpg",
    date: "5 Ocak 2025",
    category: "Planlama",
    content: `Türk mutfağı, zengin yemek çeşitliliği ve derin tarihsel kökleriyle bilinir. Her bir bölgesi, kendine özgü tatları, sunumları ve tarifleriyle benzersizdir. Esbahçe Restaurant, bu geleneksel mutfağın modern yorumlarını sunarken, misafirlerine lezzet dolu bir yolculuk vaat ediyor. Özellikle soğuk mezeler, restoranın menüsünde dikkat çeken ve birçok kişinin tercih ettiği lezzetler arasında yer alıyor. Peki, Esbahçe Restaurant'taki soğuk mezelerin hikâyesi nedir ve bu mezeler nasıl bir tat deneyimi sunar? Gelin, bu sorulara birlikte cevap arayalım.

## Soğuk Mezelerin Tarihi

Türk mutfağının olmazsa olmazlarından biri olan soğuk mezeler, aslında Osmanlı İmparatorluğu dönemine dayanır. Osmanlı saraylarında sunulan mezeler, misafirlere hem lezzet hem de görsellik açısından zarif bir deneyim sunmak amacıyla hazırlanırdı. Özellikle zeytinyağlı yemekler, yoğurtlu mezeler ve sebzeler bu dönemin önemli yemeklerindendi. Sarayın ihtişamını yansıtan bu mezeler, zamanla halk arasında da yaygınlaşmış ve sofraların vazgeçilmezi haline gelmiştir.

Günümüzde ise soğuk mezeler, daha hafif ve lezzetli bir başlangıç olarak kabul edilir. Mangal veya ızgara yemeklerinin öncesinde sunulurlar ve sofranın keyfini çıkaranların damaklarında bir tat bırakır.

## Esbahçe Restaurant'taki Soğuk Meze Seçenekleri

Esbahçe Restaurant, geleneksel soğuk mezeleri modern bir dokunuşla sunarak eşsiz bir deneyim yaratıyor. Menüsünde yer alan bazı soğuk mezeler, hem geleneksel tariflere sadık kalınarak hem de özgün yorumlarla hazırlanıyor. İşte bunlardan bazıları:

**Zeytinyağlı Enginar:** Türk mutfağının klasiklerinden biri olan enginar, zeytinyağı ile pişirilip soğutulmuş ve limonla harmanlanarak sunuluyor. Esbahçe Restaurant'ta bu meze, enginarın taze ve hafif tadı ile zeytinyağının zarif aroması mükemmel bir uyum yakalıyor.

**Cacık:** Yoğurt ve salatalık karışımından oluşan cacık, hem serinletici hem de lezzetli bir mezedir. Esbahçe Restaurant'taki cacık, taze nane ile zenginleştirilip, üzerine zeytinyağı eklenerek sunuluyor.

**Fava:** Sarı mercimek ve zeytinyağının ana malzemeleri olduğu bu meze, Türk mutfağının en sevilen mezelerinden biridir. Esbahçe Restaurant'taki fava, püre haline getirilmiş mercimeklerin üzerini saran nar ekşisi ve zeytinyağının birleşimiyle damağınızda unutulmaz bir tat bırakır.

**Muhammara:** Ceviz ve biberle yapılan bu soğuk meze, hem tatlı hem baharatlı bir lezzet sunar. Esbahçe Restaurant'taki muhammara, taze kırmızı biberin ve zeytinyağının zengin aromasıyla harmanlanmış bir lezzet bombasıdır.

## Soğuk Mezelerin Tadı: Damağınızda Efsane Bir Deneyim

Esbahçe Restaurant'taki soğuk mezeler, sadece lezzet açısından değil, aynı zamanda görsel olarak da dikkat çekici bir deneyim sunar. Sofranıza sunulan mezeler, taze malzemelerle hazırlanır ve her birinin üzerinde özgün bir sunum vardır.

Bu mezeler, hafif olmalarıyla birlikte damakta kalıcı bir tat bırakır. Zeytinyağının zarifliği, yoğurdun ferahlığı ve baharatların derinliği bir araya gelerek hem mideyi hem de ruhu şenlendirir. Her bir meze, geleneksel tariflerin yanı sıra taze ve mevsimsel malzemelerle hazırlandığı için her lokmada doğallığı hissedebilirsiniz.

## Sonuç

Esbahçe Restaurant'taki soğuk mezeler, tarihsel köklerine sadık kalınarak, modern bir yorumla sunuluyor. Yemeklerin başında tüketilen bu mezeler, sofranızı renklendirir, lezzetini katlar ve her bir yemeği beklerken damakta harika bir iz bırakır. Geleneksel Türk mutfağının vazgeçilmez öğelerinden biri olan soğuk mezeler, Esbahçe Restaurant'ta en taze haliyle karşınıza çıkar. Eğer bu eşsiz lezzetleri tatmak istiyorsanız, Esbahçe Restaurant sizi bekliyor!`
  },
  "4": {
    title: "Doğanın Kucağında Bir Lezzet Kaşifi: Esbahçe Restoran",
    image: "/blog/indir (3).jpg",
    date: "1 Ocak 2025",
    category: "Dekorasyon",
    content: `Şehrin gürültüsünden kaçıp doğayla iç içe, lezzet dolu bir yolculuğa çıkmak isteyenler için Esbahçe Restoran, unutulmaz bir deneyim sunuyor. Şehir hayatının temposuna küçük bir mola vermek, sakin ve huzurlu bir atmosferde yemek yemenin keyfini çıkarmak isteyenlerin buluşma noktası olan Esbahçe, misafirlerine "Şehre yakın, şehrin gürültüsünden uzak" sloganıyla kapılarını açıyor. Burada sadece yemek yemek değil, aynı zamanda yenilenmek ve huzur bulmak da mümkün.

## Doğanın Tadında Menüler ve Özgün Lezzetler

Esbahçe'nin menüsü, doğadan ilham alarak hazırlanan özgün tatlarla dolu. Kırmızı et ağırlıklı seçenekleriyle damaklarda iz bırakan bir lezzet yelpazesi sunuyor. Etlerin en kaliteli ve özenle seçilmiş hali, ustalıkla pişirilerek sofralarınıza geliyor. Esbahçe'de yemek yediğinizde sadece karnınızı doyurmakla kalmaz, aynı zamanda doğanın sunduğu en doğal lezzetleri tadarsınız.

## Her Mevsim Keyifle Yaşanacak Bir Mekan

Esbahçe, dört mevsim boyunca doğanın değişen güzelliklerini misafirlerine sunar. İlkbaharda açan çiçekler, yazın yemyeşil manzarası, sonbaharın büyüleyici renkleri ve kışın bembeyaz huzuru... Her mevsimde farklı bir atmosfer sunan Esbahçe'de yemek yemek, doğayla bir bağ kurmak anlamına gelir. Özellikle hafta sonları ailelerle, dostlarla veya sevdiklerinizle gelerek burada sakin ve dingin anlar yaşayabilirsiniz.

## Sevdiklerinizle Unutulmaz Anlara İmza Atın

Esbahçe, sadece lezzetli bir yemek değil, aynı zamanda özel anlar için mükemmel bir ortam sunar. Sevdiklerinizle baş başa vakit geçirip, keyifli sohbetler eşliğinde unutulmaz bir gün geçirebilirsiniz. Geniş alanı sayesinde çocuklu aileler için de ideal olan Esbahçe'de, küçük misafirlerin de keyif alabileceği aktiviteler ve alanlar bulunur.

## Esbahçe'de Maç Keyfi

Eğer sporsever bir misafirseniz, Esbahçe'de maç yayını keyfi de sizi bekliyor. Sevdiğiniz takımı, doğanın içinde desteklemenin ayrıcalığını yaşarken, kaliteli yemeklerin tadını çıkarabilirsiniz.

## Sonuç

Esbahçe, doğanın huzur veren atmosferinde lezzetle buluşmak isteyenler için eşsiz bir deneyim sunuyor. Şehirden uzaklaşmadan, doğayla kucaklaşmanın tadını çıkarmak isteyen herkes, Esbahçe'de kendini özel hissediyor. Bu hafta sonu kendinize bir iyilik yapın ve Esbahçe'de doğanın tadını çıkarın.`
  },
  "5": {
    title: "Nişan Organizasyonu Rehberi",
    image: "/blog/indir.jpg",
    date: "28 Aralık 2024",
    category: "Etkinlik",
    content: `Nişan töreni, hayatınızın en önemli adımlarından biri olan evlilik yolculuğunun ilk durağıdır. Bu özel günü unutulmaz kılmak için dikkat edilmesi gereken pek çok detay vardır. Esbahçe Restaurant olarak, nişan organizasyonunuzda size yol göstermek ve mükemmel bir tören hazırlamanıza yardımcı olmak için bu rehberi hazırladık.

## Nişan Tarihi ve Davetiye Seçimi

Nişan organizasyonunun ilk adımı, tarihi belirlemek ve davetiye hazırlıklarına başlamaktır. Tarihinizi belirlerken, hem sizin hem de yakınlarınızın müsait olduğu bir dönem seçmeye özen gösterin. Davetiyelerin en az 3-4 hafta öncesinden gönderilmesi, misafirlerinizin programlarını ayarlamaları için yeterli süre tanır.

## Mekan Seçimi: Esbahçe'nin Avantajları

Nişan organizasyonunuz için doğru mekan seçimi, başarının anahtarıdır. Esbahçe Restaurant, hem kapalı hem de açık alan seçenekleriyle her mevsime uygun nişan organizasyonları için ideal bir mekandır. Doğal güzellikleri, zarif dekorasyonu ve profesyonel hizmet anlayışıyla, nişanınızı unutulmaz kılmak için gereken her şeyi sunar.

## Menü Planlaması

Nişan yemeği, töreninizin en önemli unsurlarından biridir. Esbahçe Restaurant'ın uzman şefleri, damak tadınıza ve bütçenize uygun menüler hazırlar. Geleneksel mezelerden modern tatlar, ana yemeklerden özel tatlılara kadar geniş bir seçenek yelpazesi sunulmaktadır.

## Dekorasyon ve Atmosfer

Nişan töreninizin atmosferini belirleyen en önemli unsurlardan biri dekorasyondur. Çiçek düzenlemeleri, ışıklandırma, masa süslemeleri ve genel mekan düzenlemesi, töreninizin tarzını yansıtmalıdır. Esbahçe'nin deneyimli dekorasyon ekibi, istekleriniz doğrultusunda özgün ve şık bir atmosfer yaratır.

## Sonuç

Unutulmaz bir nişan töreni için doğru planlama ve profesyonel destek şarttır. Esbahçe Restaurant olarak, nişan organizasyonunuzun her aşamasında yanınızdayız. Bu özel gününüzü, hayalinizdeki gibi gerçekleştirmek için bizimle iletişime geçin.`
  },
  "6": {
    title: "Düğün Bütçesi Nasıl Planlanır?",
    image: "/blog/indir (1).jpg",
    date: "20 Aralık 2024",
    category: "Planlama",
    content: `Düğün organizasyonu, hayatınızın en önemli günlerinden birini planlamak anlamına gelir. Ancak bu süreç, dikkatli bir bütçe planlaması gerektiren karmaşık bir süreçtir. Bu yazımızda, düğün bütçenizi nasıl verimli bir şekilde planlayabileceğinizi ve gereksiz harcamalardan nasıl kaçınabileceğinizi anlatacağız.

## Toplam Bütçenizi Belirleyin

Düğün planlamasına başlamadan önce, harcayabileceğiniz toplam bütçeyi belirlemek çok önemlidir. Bu rakamı belirlerken, gerçekçi olun ve finansal durumunuzu göz önünde bulundurun. Unutmayın ki, düğün sadece bir gün sürer, ancak mali yükümlülükleriniz uzun vadeli olabilir.

## Öncelikleri Belirleyin

Her çiftin düğünde öncelik verdiği farklı unsurlar vardır. Kimisi için mekan en önemliyken, kimisi için yemek veya müzik ön planda olabilir. Sizin için en önemli unsurları belirleyin ve bütçenizi buna göre dağıtın.

## Mekan ve Katering: Bütçenin Büyük Kısmı

Genellikle, düğün bütçesinin en büyük kısmı mekan ve yemek için ayrılır. Esbahçe Restaurant, kaliteli hizmet ve uygun fiyat politikasıyla, bütçenize en uygun paketleri sunmaktadır. Kişi başı menü seçenekleri ve esnek paket çözümleri ile ihtiyacınıza özel planlar yapılabilir.

## Gizli Maliyetlere Dikkat Edin

Düğün planlamasında, bazen gözden kaçan maliyetler olabilir:
- Davetiye ve basım malzemeleri
- Hediyeler ve nikah şekeri
- Ulaşım ve konaklama
- Son dakika değişiklikleri

Bu tür ek maliyetler için bütçenizin %10-15'ini yedek olarak ayırmanız akıllıca olacaktır.

## Para Tasarrufu İpuçları

- Düğününüzü düşük sezon dönemlerinde planlayın
- DIY (Kendin Yap) projelerle dekorasyon maliyetlerini düşürün
- Dijital davetiye kullanarak basım maliyetlerinden tasarruf edin
- Paket servisleri tercih ederek toplu indirimlerden faydalanın

## Sonuç

Düğün bütçesi planlaması, dikkatli bir çalışma ve öncelik belirleme gerektirir. Esbahçe Restaurant olarak, bütçenize uygun en iyi çözümleri sunmak için buradayız. Profesyonel ekibimiz, hayalinizdeki düğünü gerçekleştirmeniz için size yardımcı olacaktır.`
  }
};

export default function BlogPost() {
  const params = useParams();
  const id = params.id as string;
  const blog = blogContents[id];

  if (!blog) {
    notFound();
  }

  // Markdown benzeri formatı HTML'e çevir
  const formatContent = (content: string) => {
    return content.split('\n\n').map((paragraph, index) => {
      // Başlıkları tespit et
      if (paragraph.startsWith('## ')) {
        return (
          <h2 key={index} className="text-2xl md:text-3xl font-bold text-[#3D4A66] mt-8 mb-4">
            {paragraph.replace('## ', '')}
          </h2>
        );
      }

      // Bold metinleri işle
      const parts = paragraph.split('**');
      const formattedParagraph = parts.map((part, i) =>
        i % 2 === 1 ? <strong key={i} className="font-bold text-[#C82F2F]">{part}</strong> : part
      );

      return (
        <p key={index} className="text-gray-700 leading-relaxed mb-4 text-lg">
          {formattedParagraph}
        </p>
      );
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          className="object-cover"
          priority
          quality={95}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

        <div className="relative h-full flex items-center justify-center px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            {/* Category Badge */}
            <div className="inline-flex items-center gap-2 bg-[#C82F2F]/90 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <span className="text-sm text-white font-semibold uppercase tracking-wider">{blog.category}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4 leading-tight px-2">
              {blog.title}
            </h1>

            <div className="flex items-center justify-center gap-2 text-gray-200">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-sm md:text-base">{blog.date}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <article className="py-12 md:py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          {/* Featured Image */}
          <div className="relative w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl mb-12 group">
            <Image
              src={blog.image}
              alt={blog.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              quality={95}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-8">
              <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
                <div className="prose prose-lg max-w-none">
                  {formatContent(blog.content)}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-8 space-y-6">
                {/* Share Card */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-lg font-bold text-[#3D4A66] mb-4">Paylaş</h3>
                  <div className="flex gap-3">
                    <button className="flex-1 bg-[#3b5998] text-white p-3 rounded-lg hover:opacity-90 transition-opacity">
                      <svg className="w-5 h-5 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
                      </svg>
                    </button>
                    <button className="flex-1 bg-[#1DA1F2] text-white p-3 rounded-lg hover:opacity-90 transition-opacity">
                      <svg className="w-5 h-5 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    </button>
                    <button className="flex-1 bg-[#25D366] text-white p-3 rounded-lg hover:opacity-90 transition-opacity">
                      <svg className="w-5 h-5 mx-auto" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Quick Info */}
                <div className="bg-gradient-to-br from-[#3D4A66] to-[#4a5a7a] rounded-2xl shadow-lg p-6 text-white">
                  <h3 className="text-lg font-bold mb-4">Hızlı Bilgi</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-gray-300 text-xs">Yayın Tarihi</div>
                        <div className="font-semibold">{blog.date}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-gray-300 text-xs">Kategori</div>
                        <div className="font-semibold">{blog.category}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Popular Posts */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-lg font-bold text-[#3D4A66] mb-4">Popüler Yazılar</h3>
                  <div className="space-y-4">
                    {[
                      { id: 1, title: "Kış Sezonunda Düğün", category: "Düğün" },
                      { id: 2, title: "Doğayla Bütünleşen Düğün", category: "Menü" },
                      { id: 3, title: "Soğuk Mezeler", category: "Lezzet" }
                    ].map((item) => (
                      <Link
                        key={item.id}
                        href={`/blog/${item.id}`}
                        className="flex gap-3 group hover:bg-gray-50 p-2 rounded-lg transition-colors"
                      >
                        <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                          <Image
                            src={`/blog/indir${item.id > 1 ? ` (${item.id - 1})` : ''}.jpg`}
                            alt={item.title}
                            width={64}
                            height={64}
                            className="object-cover w-full h-full group-hover:scale-110 transition-transform"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs text-[#C82F2F] font-semibold mb-1">{item.category}</div>
                          <div className="text-sm font-semibold text-gray-800 line-clamp-2 group-hover:text-[#C82F2F] transition-colors">
                            {item.title}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Box */}
          <div className="mt-12 md:mt-16 bg-gradient-to-br from-[#3D4A66] to-[#4a5a7a] rounded-2xl p-8 md:p-12 text-white text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Daha Fazla Bilgi İçin
            </h3>
            <p className="text-gray-200 mb-6 text-lg">
              Organizasyonunuz hakkında <span className="text-[#EBD391] font-semibold">detaylı bilgi almak</span> için bizimle iletişime geçin
            </p>
            <Link
              href="/iletisim"
              className="group relative inline-block bg-[#C82F2F] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-2xl overflow-hidden transition-all duration-300 hover:shadow-[#C82F2F]/50 hover:-translate-y-1"
            >
              <span className="relative z-10">İletişime Geç</span>
              <div className="absolute bottom-0 left-0 w-full h-0 bg-black transition-all duration-500 ease-out group-hover:h-full" />
              <span className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 font-bold">
                İletişime Geç
              </span>
            </Link>
          </div>

          {/* Back to Blog */}
          <div className="mt-8 text-center">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-[#C82F2F] hover:text-[#3D4A66] font-semibold transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Tüm Yazılara Dön
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
