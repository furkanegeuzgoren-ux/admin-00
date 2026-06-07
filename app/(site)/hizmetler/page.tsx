import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hizmetler & Fiyatlar | Ziya Koç Coiffure",
  description:
    "Ziya Koç Coiffure bayan kuaförü hizmetleri ve fiyat listesi. Saç kesimi, boyama, keratin, röfle, balayage, gelin saçı. Muratpaşa, Antalya.",
};

const categories = [
  {
    title: "Saç Kesimi & Şekillendirme",
    icon: "✂️",
    items: [
      { name: "Saç Kesimi", price: "Fiyat için arayın", desc: "Her saç tipine özel kesim" },
      { name: "Saç Kesimi + Fön", price: "Fiyat için arayın", desc: "Kesim & şekillendirme" },
      { name: "Fön", price: "Fiyat için arayın", desc: "Düz, hacimli veya dalgalı" },
      { name: "Saç Yıkama & Fön", price: "Fiyat için arayın", desc: "Şampuan + bakım + şekillendirme" },
    ],
  },
  {
    title: "Boyama & Renk",
    icon: "🎨",
    items: [
      { name: "Komple Boya", price: "Fiyat için arayın", desc: "Saç dibi dahil tam boya" },
      { name: "Röfle", price: "Fiyat için arayın", desc: "Klasik açık röfle" },
      { name: "Balayage / Ombre", price: "Fiyat için arayın", desc: "Doğal geçişli modern teknik" },
      { name: "Parlaklık Röflesi", price: "Fiyat için arayın", desc: "İnce, ışıltılı efekt" },
    ],
  },
  {
    title: "Bakım & Tedaviler",
    icon: "💆‍♀️",
    items: [
      { name: "Keratin Düzleştirme", price: "Fiyat için arayın", desc: "Kalıcı düzleştirme & bakım" },
      { name: "Saç Bakım Maskesi", price: "Fiyat için arayın", desc: "Onarıcı yoğun nem maskesi" },
      { name: "Saç Botoksu", price: "Fiyat için arayın", desc: "Dolgunluk & parlaklık" },
      { name: "Kaynak / Çıkarma", price: "Fiyat için arayın", desc: "Saç uzatma & çıkarma" },
    ],
  },
  {
    title: "Özel Günler",
    icon: "👰",
    items: [
      { name: "Gelin Saçı", price: "Fiyat için arayın", desc: "Düğün günü özel tasarım" },
      { name: "Nişan & Kına Saçı", price: "Fiyat için arayın", desc: "Özel gün saç tasarımı" },
      { name: "Toplantı & Davet Stili", price: "Fiyat için arayın", desc: "Şık updo & yarım topuz" },
    ],
  },
];

export default function HizmetlerPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-black text-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-3">Hizmetler</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Fiyat Listemiz</h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Bayan kuaförümüzde saç kesimi, boyama, keratin, gelin saçı ve daha fazlası.
            Tüm hizmetler için randevu alın veya WhatsApp&apos;tan bilgi alın.
          </p>
        </div>
      </section>

      {/* Price list */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-16">
          {categories.map((cat) => (
            <div key={cat.title}>
              <div className="flex items-center gap-3 mb-8">
                <span className="text-2xl">{cat.icon}</span>
                <h2 className="text-2xl font-bold text-black">{cat.title}</h2>
              </div>
              <div className="divide-y divide-black/8 border border-black/10 rounded-2xl overflow-hidden">
                {cat.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between px-6 py-5 hover:bg-gray-50 transition-colors"
                  >
                    <div>
                      <p className="font-semibold text-black">{item.name}</p>
                      <p className="text-sm text-gray-500 mt-0.5">{item.desc}</p>
                    </div>
                    <span className="text-lg font-bold text-black ml-6 shrink-0">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Note */}
      <section className="bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-black/5 border border-black/10 rounded-2xl px-6 py-5 flex gap-4">
            <span className="text-xl shrink-0">ℹ️</span>
            <p className="text-sm text-gray-600 leading-relaxed">
              Fiyatlar bilgi amaçlıdır ve önceden haber verilmeksizin güncellenebilir.
              Güncel fiyatlar için{" "}
              <a
                href="https://wa.me/905418049260"
                className="font-semibold text-black underline underline-offset-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp&apos;tan ulaşabilirsiniz
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold text-black mb-4">Randevu Almaya Hazır mısınız?</h2>
          <p className="text-gray-500 mb-8">Boş tarih ve saatleri görmek için randevu sayfasını ziyaret edin.</p>
          <Link
            href="/randevu"
            className="inline-block px-10 py-4 bg-black text-white font-semibold rounded-full hover:bg-gray-800 transition-all hover:scale-105"
          >
            Randevu Al →
          </Link>
        </div>
      </section>
    </>
  );
}
