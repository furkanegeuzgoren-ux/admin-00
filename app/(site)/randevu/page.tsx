import type { Metadata } from "next";
import AppointmentBooking from "@/components/AppointmentBooking";

export const metadata: Metadata = {
  title: "Randevu Al | Kuaför Ziya Koç",
  description:
    "Kuaför Ziya Koç online randevu sistemi. Boş günleri görün, istediğiniz saati seçin ve WhatsApp üzerinden randevunuzu onaylatın.",
};

export default function RandevuPage() {
  return (
    <>
      <section className="bg-black text-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-3">Online Randevu</p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Randevu Al</h1>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Boş günleri takvimde görün, tarih ve saati seçin — randevunuz WhatsApp üzerinden onaylanır.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <AppointmentBooking />
        </div>
      </section>
    </>
  );
}
