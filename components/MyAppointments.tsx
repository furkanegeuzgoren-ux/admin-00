"use client";

import { useState, useEffect, useCallback } from "react";
import {
  getMyBookings,
  cancelBooking,
  rescheduleBooking,
  getBookedTimesForDate,
  getBlockedDays,
  type Booking,
} from "@/lib/bookingStore";
import { notifyCancellation, notifyReschedule } from "@/lib/whatsapp";
import {
  formatDateKey,
  formatDateTR,
  formatDateKeyTR,
} from "@/components/AppointmentBooking";

const TIME_SLOTS = [
  "09:00","09:30","10:00","10:30","11:00","11:30",
  "12:00","12:30","13:00","13:30","14:00","14:30",
  "15:00","15:30","16:00","16:30","17:00","17:30","18:00",
];

const MONTHS_TR = [
  "Ocak","Şubat","Mart","Nisan","Mayıs","Haziran",
  "Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık",
];
const DAYS_TR = ["Paz","Pzt","Sal","Çar","Per","Cum","Cmt"];

type ModalState =
  | { type: "none" }
  | { type: "cancel"; booking: Booking }
  | { type: "reschedule"; booking: Booking };

export default function MyAppointments() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [modal, setModal]       = useState<ModalState>({ type: "none" });

  const refresh = useCallback(() => {
    const today = new Date(); today.setHours(0,0,0,0);
    setBookings(
      getMyBookings()
        .filter((b) => new Date(b.date) >= today)
        .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
    );
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  // ── Cancel ──────────────────────────────────────────
  const handleCancel = (booking: Booking) => {
    cancelBooking(booking.id);
    notifyCancellation({
      name:    booking.name,
      phone:   booking.phone,
      service: booking.service,
      date:    formatDateKeyTR(booking.date),
      time:    booking.time,
      note:    booking.note,
    });
    setModal({ type: "none" });
    refresh();
  };

  // ── Reschedule ───────────────────────────────────────
  const handleReschedule = (booking: Booking, newDate: string, newTime: string) => {
    const result = rescheduleBooking(booking.id, newDate, newTime);
    if (!result) return;
    notifyReschedule({
      name:    result.updated.name,
      phone:   result.updated.phone,
      service: result.updated.service,
      date:    formatDateKeyTR(newDate),
      time:    newTime,
      note:    result.updated.note,
      oldDate: formatDateKeyTR(result.old.date),
      oldTime: result.old.time,
    });
    setModal({ type: "none" });
    refresh();
  };

  // ── Empty state ──────────────────────────────────────
  if (bookings.length === 0) {
    return (
      <div className="bg-white rounded-3xl border border-black/10 p-12 text-center shadow-sm">
        <div className="text-5xl mb-4">📅</div>
        <h2 className="text-xl font-bold text-black mb-2">Aktif randevunuz yok</h2>
        <p className="text-gray-500 text-sm mb-6">
          Bu cihazda kayıtlı gelecek randevu bulunamadı.
        </p>
        <a
          href="/randevu"
          className="inline-block px-8 py-3.5 bg-black text-white font-semibold rounded-full hover:bg-gray-800 transition-colors"
        >
          Randevu Al
        </a>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-4">
        {bookings.map((b) => (
          <BookingCard
            key={b.id}
            booking={b}
            onCancel={() => setModal({ type: "cancel", booking: b })}
            onReschedule={() => setModal({ type: "reschedule", booking: b })}
          />
        ))}
      </div>

      {/* Cancel modal */}
      {modal.type === "cancel" && (
        <Modal onClose={() => setModal({ type: "none" })}>
          <div className="text-center">
            <div className="text-5xl mb-4">❌</div>
            <h3 className="text-xl font-bold text-black mb-2">Randevuyu İptal Et</h3>
            <p className="text-gray-500 text-sm mb-1">{modal.booking.service}</p>
            <p className="font-semibold text-black mb-6">
              {formatDateKeyTR(modal.booking.date)} — {modal.booking.time}
            </p>
            <p className="text-sm text-gray-500 mb-8">
              İptal onaylandıktan sonra kuaföre WhatsApp bildirimi gönderilecek.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setModal({ type: "none" })}
                className="flex-1 py-3 border border-black text-black font-semibold rounded-full hover:bg-gray-50 transition-colors"
              >
                Vazgeç
              </button>
              <button
                onClick={() => handleCancel(modal.booking)}
                className="flex-1 py-3 bg-red-600 text-white font-semibold rounded-full hover:bg-red-700 transition-colors"
              >
                Evet, İptal Et
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Reschedule modal */}
      {modal.type === "reschedule" && (
        <RescheduleModal
          booking={modal.booking}
          onConfirm={(newDate, newTime) => handleReschedule(modal.booking, newDate, newTime)}
          onClose={() => setModal({ type: "none" })}
        />
      )}
    </>
  );
}

// ─────────────────────────────────────────────
// BookingCard
// ─────────────────────────────────────────────
function BookingCard({
  booking,
  onCancel,
  onReschedule,
}: {
  booking: Booking;
  onCancel: () => void;
  onReschedule: () => void;
}) {
  return (
    <div className="bg-white rounded-2xl border border-black/10 p-6 shadow-sm hover:border-black/20 transition-colors">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex gap-4">
          <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center shrink-0 text-white text-xl">
            💇‍♀️
          </div>
          <div>
            <p className="font-bold text-black text-lg">{booking.service}</p>
            <p className="text-sm text-gray-600 mt-0.5">
              {formatDateKeyTR(booking.date)} — <span className="font-semibold">{booking.time}</span>
            </p>
            {booking.note && (
              <p className="text-xs text-gray-400 mt-1 italic">📝 {booking.note}</p>
            )}
          </div>
        </div>

        <div className="flex gap-2 shrink-0">
          <button
            onClick={onReschedule}
            className="px-4 py-2 text-sm font-semibold border border-black text-black rounded-full hover:bg-gray-50 transition-colors"
          >
            🔄 Değiştir
          </button>
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm font-semibold border border-red-200 text-red-600 rounded-full hover:bg-red-50 transition-colors"
          >
            ✕ İptal
          </button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// RescheduleModal — inline mini-calendar
// ─────────────────────────────────────────────
function RescheduleModal({
  booking,
  onConfirm,
  onClose,
}: {
  booking: Booking;
  onConfirm: (newDate: string, newTime: string) => void;
  onClose: () => void;
}) {
  const today = new Date(); today.setHours(0,0,0,0);
  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [newDate, setNewDate]         = useState<Date | null>(null);
  const [newTime, setNewTime]         = useState("");
  const [available, setAvailable]     = useState<string[]>([]);
  const [blockedDays, setBlockedDays] = useState<string[]>([]);

  useEffect(() => {
    setBlockedDays(getBlockedDays());
  }, []);

  useEffect(() => {
    if (!newDate) return;
    const key    = formatDateKey(newDate);
    const booked = getBookedTimesForDate(key)
      .filter((t) => !(key === booking.date && t === booking.time)); // exclude own slot
    setAvailable(TIME_SLOTS.filter((t) => !booked.includes(t)));
    setNewTime("");
  }, [newDate, booking.date, booking.time]);

  const year  = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDay    = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month+1, 0).getDate();
  const cells: (number|null)[] = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i+1),
  ];

  const isUnavailable = (d: Date) =>
    d < today || d.getDay() === 0 || blockedDays.includes(formatDateKey(d));

  return (
    <Modal onClose={onClose}>
      <h3 className="text-xl font-bold text-black mb-1">Randevu Tarihini Değiştir</h3>
      <p className="text-sm text-gray-500 mb-5">
        Mevcut: <strong>{formatDateKeyTR(booking.date)} — {booking.time}</strong>
      </p>

      {/* Mini calendar */}
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={() => setCurrentMonth(new Date(year, month-1, 1))}
          disabled={year === today.getFullYear() && month <= today.getMonth()}
          className="p-1.5 rounded-full hover:bg-gray-100 disabled:opacity-30"
        >←</button>
        <span className="font-semibold text-sm">{MONTHS_TR[month]} {year}</span>
        <button onClick={() => setCurrentMonth(new Date(year, month+1, 1))}
          className="p-1.5 rounded-full hover:bg-gray-100">→</button>
      </div>

      <div className="grid grid-cols-7 gap-0.5 text-center mb-4">
        {DAYS_TR.map((d) => (
          <div key={d} className="py-1 text-xs font-semibold text-gray-400">{d}</div>
        ))}
        {cells.map((day, idx) => {
          if (!day) return <div key={`e-${idx}`}/>;
          const date       = new Date(year, month, day);
          const unavailable = isUnavailable(date);
          const key         = formatDateKey(date);
          const isSelected  = newDate ? formatDateKey(newDate) === key : false;
          const isOld       = booking.date === key;

          return (
            <button
              key={day}
              disabled={unavailable}
              onClick={() => setNewDate(date)}
              className={[
                "aspect-square flex items-center justify-center rounded-full text-xs font-medium transition-all",
                isSelected && "bg-black text-white",
                isOld && !isSelected && "border border-dashed border-gray-400 text-gray-400",
                !isSelected && !isOld && !unavailable && "hover:bg-gray-100 text-black",
                unavailable && "text-gray-300 cursor-not-allowed",
              ].filter(Boolean).join(" ")}
            >
              {day}
            </button>
          );
        })}
      </div>

      {/* Time picker */}
      {newDate && (
        <>
          <p className="text-sm font-semibold text-black mb-2">
            Yeni saat — {formatDateTR(newDate)}
          </p>
          {available.length === 0 ? (
            <p className="text-red-500 text-sm mb-4">Bu gün dolu.</p>
          ) : (
            <div className="grid grid-cols-4 gap-1.5 mb-4">
              {available.map((t) => (
                <button
                  key={t}
                  onClick={() => setNewTime(t)}
                  className={`py-2 rounded-lg border text-xs font-medium transition-all ${newTime === t ? "bg-black text-white border-black" : "border-black/10 hover:border-black"}`}
                >
                  {t}
                </button>
              ))}
            </div>
          )}
        </>
      )}

      <div className="flex gap-3 mt-2">
        <button
          onClick={onClose}
          className="flex-1 py-3 border border-black text-black font-semibold rounded-full hover:bg-gray-50 text-sm"
        >
          Vazgeç
        </button>
        <button
          disabled={!newDate || !newTime}
          onClick={() => onConfirm(formatDateKey(newDate!), newTime)}
          className="flex-1 py-3 bg-black text-white font-semibold rounded-full disabled:opacity-40 hover:bg-gray-800 text-sm"
        >
          Güncelle & Bildir
        </button>
      </div>
    </Modal>
  );
}

// ─────────────────────────────────────────────
// Generic modal wrapper
// ─────────────────────────────────────────────
function Modal({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}/>
      <div className="relative bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md max-h-[90vh] overflow-y-auto">
        {children}
      </div>
    </div>
  );
}
