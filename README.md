# Ziya Koç Coiffure — Müşteri Sitesi

Müşterilere yönelik web sitesi: ana sayfa, hizmetler ve online randevu sistemi.

## Sayfalar

| URL | İçerik |
|---|---|
| `/` | Ana sayfa — hero, hizmet kartları, çalışma saatleri, harita |
| `/hizmetler` | Tüm hizmetler ve kategoriler |
| `/randevu` | Online randevu al |
| `/randevu/randevularim` | Randevularımı gör / iptal et |

## Hızlı Başlangıç

```bash
npm install
cp .env.example .env.local   # WhatsApp numarasını .env.local'a gir
npm run dev
```

→ http://localhost:3000

## Ortam Değişkenleri

```bash
NEXT_PUBLIC_WHATSAPP_NUMBER=905418049260   # zorunlu
```

## Production Build

```bash
npm run build
npm start
```

## Vercel'e Deploy

1. GitHub'a push yap
2. https://vercel.com/new → repo'yu seç
3. Environment Variables → `NEXT_PUBLIC_WHATSAPP_NUMBER` ekle
4. Deploy

## Klasör Yapısı

```
CUSTOMER-SITE/
├── app/
│   ├── layout.tsx           # Root layout (SEO metadata)
│   ├── globals.css
│   └── (site)/
│       ├── layout.tsx       # Navbar + Footer wrapper
│       ├── page.tsx         # Ana sayfa
│       ├── hizmetler/       # Hizmetler sayfası
│       └── randevu/         # Randevu + randevularım
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── AppointmentBooking.tsx
│   └── MyAppointments.tsx
├── lib/
│   ├── whatsapp.ts          # wa.me bildirimleri
│   ├── bookingStore.ts      # Randevu CRUD (localStorage)
│   ├── serviceStore.ts      # Hizmet CRUD
│   └── settingsStore.ts     # Ayarlar
└── public/logo.png
```

> Veriler localStorage'da tutulur. Farklı cihazlarda senkronize olmaz.
> Veritabanına geçmek için `lib/bookingStore.ts` fonksiyonlarını API çağrılarıyla değiştir.
