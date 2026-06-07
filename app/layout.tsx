import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ziya Koç Coiffure — Bayan Kuaförü, Antalya Muratpaşa",
  description:
    "Antalya Muratpaşa'nın köklü bayan kuaförü Ziya Koç Coiffure. Saç kesimi, boyama, keratin, balayage, gelin saçı. Online randevu alın.",
  keywords: [
    "bayan kuaför", "kuaför", "saç kesimi", "saç boyama",
    "keratin", "gelin saçı", "Antalya kuaför", "Muratpaşa kuaför",
    "Ziya Koç", "online randevu",
  ],
  openGraph: {
    title: "Ziya Koç Coiffure — Bayan Kuaförü, Antalya",
    description: "Saç kesimi, boyama, keratin ve gelin saçı. Online randevu sistemi ile kolayca randevu alın.",
    type: "website",
    locale: "tr_TR",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-black">
        {children}
      </body>
    </html>
  );
}
