import Link from "next/link";

const services = [
  { icon: "✂️", title: "Saç Kesimi & Şekillendirme", desc: "Her saç tipine özel kesim & stil" },
  { icon: "💆‍♀️", title: "Saç Boyama", desc: "Röfle, balayage, komple boya" },
  { icon: "💨", title: "Fön & Saç Bakımı", desc: "Keratin, maske & onarım tedavileri" },
  { icon: "⭐", title: "VIP Gelin Paketi", desc: "Düğün & özel gün saç tasarımı" },
];

const hours = [
  { day: "Pazartesi", time: "09:00 – 19:00" },
  { day: "Salı", time: "09:00 – 19:00" },
  { day: "Çarşamba", time: "09:00 – 19:00" },
  { day: "Perşembe", time: "09:00 – 19:00" },
  { day: "Cuma", time: "09:00 – 19:00" },
  { day: "Cumartesi", time: "09:00 – 18:00" },
  { day: "Pazar", time: "Kapalı" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(0,0,0,0.06),transparent)]" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-24 pb-28 text-center relative">
          <div className="inline-flex items-center gap-2 bg-black text-white text-xs font-medium px-4 py-1.5 rounded-full mb-8 animate-fade-in">
            <span className="w-1.5 h-1.5 bg-white rounded-full" />
            Antalya&apos;nın Kalbi — Muratpaşa
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-black mb-6 animate-fade-in leading-tight">
            Ziya Koç Coiffure
            <br />
            <span className="text-gray-400">Zarafet Saçlarınızdan</span>
            <br />
            <span className="text-gray-400">Başlar</span>
          </h1>

          <p className="text-lg text-gray-500 max-w-xl mx-auto mb-10 animate-fade-in-delay">
            Antalya Muratpaşa&apos;nın köklü bayan kuaförü. Saç kesimi, boyama, keratin bakımı
            ve gelin saçı tasarımında uzman ekibimizle en güzel halinize kavuşun.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-delay-2">
            <Link
              href="/randevu"
              className="w-full sm:w-auto px-8 py-4 bg-black text-white font-semibold rounded-full hover:bg-gray-800 transition-all hover:scale-105 text-base"
            >
              Randevu Al
            </Link>
            <Link
              href="/hizmetler"
              className="w-full sm:w-auto px-8 py-4 border-2 border-black text-black font-semibold rounded-full hover:bg-black hover:text-white transition-all text-base"
            >
              Hizmetler
            </Link>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-black/20 to-transparent" />
      </section>

      {/* Services snapshot */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-3">Ne Yapıyoruz</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-black">Hizmetlerimiz</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="group bg-white border border-black/10 rounded-2xl p-7 hover:border-black hover:shadow-lg transition-all duration-300"
              >
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3 className="font-bold text-black text-lg mb-1">{s.title}</h3>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/hizmetler"
              className="inline-flex items-center gap-2 text-sm font-semibold text-black underline-offset-4 hover:underline"
            >
              Tüm hizmetleri ve fiyatları gör →
            </Link>
          </div>
        </div>
      </section>

      {/* Working hours + CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-3">Çalışma Saatleri</p>
            <h2 className="text-3xl font-bold text-black mb-8">Bizi Ne Zaman Bulabilirsiniz?</h2>
            <div className="divide-y divide-black/8">
              {hours.map((h) => (
                <div key={h.day} className="flex justify-between py-3 text-sm">
                  <span className="font-medium text-black">{h.day}</span>
                  <span className={h.time === "Kapalı" ? "text-red-500 font-semibold" : "text-gray-600"}>
                    {h.time}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-black text-white rounded-3xl p-10 flex flex-col gap-6">
            <div className="text-4xl">💈</div>
            <h3 className="text-2xl font-bold leading-snug">
              Hemen Randevu<br />Oluşturun
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Online randevu sistemi ile dilediğiniz tarihi ve saati seçin.
              Randevunuz anında WhatsApp&apos;tan onaylanır. İptal veya saat değişikliği de çok kolay.
            </p>
            <div className="flex flex-col gap-3">
              <Link
                href="/randevu"
                className="text-center px-6 py-3.5 bg-white text-black font-semibold rounded-full hover:bg-gray-100 transition-colors"
              >
                Online Randevu Al
              </Link>
              <a
                href="https://wa.me/905418049260?text=Merhaba,%20randevu%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="text-center px-6 py-3.5 border border-white/30 text-white font-medium rounded-full hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp&apos;tan Yaz
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-3 text-center">Konumumuz</p>
          <h2 className="text-3xl font-bold text-black mb-8 text-center">Bizi Bulun</h2>
          <div className="rounded-2xl overflow-hidden border border-black/10 h-80 w-full">
            <iframe
              title="Kuaför Ziya Koç Konumu"
              src="https://maps.google.com/maps?q=%C3%87aybas%C4%B1%2C+Ali+%C3%87etinkaya+Cd.+Ta%C5%9Fl%C4%B1+Apt+D%3A106%2FA%2C+07100+Muratpa%C5%9Fa%2FAntalya&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p className="text-center text-gray-500 text-sm mt-4">
            Çaybaşı, Ali Çetinkaya Cd. Taşlı Apt D:106/A, 07100 Muratpaşa/Antalya
          </p>
        </div>
      </section>
    </>
  );
}
