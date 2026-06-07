import MyAppointments from "@/components/MyAppointments";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Randevularım | Ziya Koç Coiffure",
  robots: { index: false, follow: false },
};

export default function RandevularimPage() {
  return (
    <>
      <section className="bg-black text-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-3">Yönetim</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Randevularım</h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Aktif randevularınızı görün, iptal edin veya tarih değiştirin.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50 min-h-screen">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <MyAppointments />
        </div>
      </section>
    </>
  );
}
