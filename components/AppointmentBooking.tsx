"use client";

import { useState, useEffect, useCallback } from "react";
import {
  createBooking,
  getBookedTimesForDate,
  getBlockedDays,
  type Booking,
} from "@/lib/bookingStore";
import { notifyNewBooking } from "@/lib/whatsapp";

const TIME_SLOTS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00",
];

const SERVICES = [
  "Saç Kesimi",
  "Saç Kesimi & Fön",
  "Saç Boyama",
  "Röfle / Balayage",
  "Keratin Düzleştirme",
  "Fön & Şekillendirme",
  "Gelin / Özel Gün Saçı",
  "Saç Bakım Maskesi",
];

const DAYS_TR   = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];
const MONTHS_TR = [
  "Ocak","Şubat","Mart","Nisan","Mayıs","Haziran",
  "Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık",
];

export function formatDateKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
}

export function formatDateTR(date: Date): string {
  return `${date.getDate()} ${MONTHS_TR[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatDateKeyTR(key: string): string {
  const [y, m, d] = key.split("-");
  return `${parseInt(d)} ${MONTHS_TR[parseInt(m)-1]} ${y}`;
}

// ─────────────────────────────────────────────
// Sub-component: Calendar
// ─────────────────────────────────────────────
interface CalendarProps {
  selectedDate: Date | null;
  onSelect: (date: Date) => void;
}

function Calendar({ selectedDate, onSelect }: CalendarProps) {
  const today = new Date(); today.setHours(0,0,0,0);
  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [blockedDays, setBlockedDays]   = useState<string[]>([]);
  const [bookedMap, setBookedMap]       = useState<Record<string, number>>({});

  useEffect(() => {
    setBlockedDays(getBlockedDays());
    // count booked slots per day for this month
    const year  = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const days  = new Date(year, month+1, 0).getDate();
    const map: Record<string, number> = {};
    for (let d = 1; d <= days; d++) {
      const date = new Date(year, month, d);
      const key  = formatDateKey(date);
      map[key]   = getBookedTimesForDate(key).length;
    }
    setBookedMap(map);
  }, [currentMonth]);

  const isDayUnavailable = (date: Date) =>
    date < today ||
    date.getDay() === 0 ||
    blockedDays.includes(formatDateKey(date)) ||
    (bookedMap[formatDateKey(date)] ?? 0) >= TIME_SLOTS.length;

  const isDayFull = (date: Date) =>
    !isDayUnavailable(date) &&
    (bookedMap[formatDateKey(date)] ?? 0) >= TIME_SLOTS.length;

  const year     = currentMonth.getFullYear();
  const month    = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month+1, 0).getDate();
  const cells: (number|null)[] = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i+1),
  ];

  const canGoPrev =
    year > today.getFullYear() || month > today.getMonth();

  return (
    <div className="bg-white rounded-3xl border border-black/10 p-6 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => setCurrentMonth(new Date(year, month-1, 1))}
          disabled={!canGoPrev}
          className="p-2 rounded-full hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >←</button>
        <h2 className="font-bold text-lg text-black">
          {MONTHS_TR[month]} {year}
        </h2>
        <button
          onClick={() => setCurrentMonth(new Date(year, month+1, 1))}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
        >→</button>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-4 text-xs text-gray-500">
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-green-200 border border-green-400 inline-block"/>Boş</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-red-100 border border-red-300 inline-block"/>Dolu</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-gray-100 inline-block"/>Kapalı</span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-7 gap-1 text-center">
        {DAYS_TR.map((d) => (
          <div key={d} className="py-2 text-xs font-semibold text-gray-400 uppercase tracking-wide">{d}</div>
        ))}
        {cells.map((day, idx) => {
          if (!day) return <div key={`e-${idx}`}/>;
          const date       = new Date(year, month, day);
          const unavailable = isDayUnavailable(date);
          const full        = isDayFull(date);
          const key         = formatDateKey(date);
          const isSelected  = selectedDate ? formatDateKey(selectedDate) === key : false;

          return (
            <button
              key={day}
              disabled={unavailable}
              onClick={() => onSelect(date)}
              className={[
                "aspect-square flex items-center justify-center rounded-full text-sm font-medium transition-all",
                isSelected && "bg-black text-white ring-2 ring-offset-2 ring-black",
                !isSelected && !unavailable && !full && "bg-green-50 border border-green-200 text-green-800 hover:bg-green-100",
                !isSelected && full && "bg-red-50 border border-red-200 text-red-400 cursor-not-allowed",
                !isSelected && unavailable && "text-gray-300 cursor-not-allowed",
              ].filter(Boolean).join(" ")}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────
type Step = "calendar" | "form" | "success";

export default function AppointmentBooking() {
  const [step, setStep]               = useState<Step>("calendar");
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState("");
  const [availableTimes, setAvailableTimes] = useState<string[]>([]);

  // form fields
  const [service, setService] = useState("");
  const [name, setName]       = useState("");
  const [phone, setPhone]     = useState("");
  const [note, setNote]       = useState("");

  const [createdBooking, setCreatedBooking] = useState<Booking | null>(null);

  // Refresh available times whenever date changes
  const refreshTimes = useCallback((date: Date) => {
    const key    = formatDateKey(date);
    const booked = getBookedTimesForDate(key);
    setAvailableTimes(TIME_SLOTS.filter((t) => !booked.includes(t)));
    setSelectedTime("");
  }, []);

  useEffect(() => {
    if (selectedDate) refreshTimes(selectedDate);
  }, [selectedDate, refreshTimes]);

  const handleConfirm = () => {
    if (!selectedDate || !selectedTime || !service || !name.trim()) return;

    const booking = createBooking({
      name: name.trim(),
      phone: phone.trim(),
      service,
      date: formatDateKey(selectedDate),
      time: selectedTime,
      note: note.trim() || undefined,
    });

    notifyNewBooking({
      name: booking.name,
      phone: booking.phone,
      service: booking.service,
      date: formatDateTR(selectedDate),
      time: booking.time,
      note: booking.note,
    });

    setCreatedBooking(booking);
    setStep("success");
  };

  const resetAll = () => {
    setStep("calendar");
    setSelectedDate(null);
    setSelectedTime("");
    setService("");
    setName("");
    setPhone("");
    setNote("");
    setCreatedBooking(null);
  };

  // ── Step indicators ──────────────────────────────────
  const steps = [
    { id: "calendar", label: "Tarih & Saat" },
    { id: "form",     label: "Bilgiler"    },
  ];
  const stepIndex = step === "success" ? 2 : steps.findIndex((s) => s.id === step);

  return (
    <div className="space-y-6">

      {/* Step bar */}
      {step !== "success" && (
        <div className="flex items-center gap-2 justify-center mb-8">
          {steps.map(({ id, label }, i) => (
            <div key={id} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${stepIndex >= i ? "bg-black text-white" : "bg-gray-200 text-gray-500"}`}>
                {i + 1}
              </div>
              <span className={`text-sm font-medium hidden sm:block ${stepIndex >= i ? "text-black" : "text-gray-400"}`}>{label}</span>
              {i < steps.length - 1 && (
                <div className={`w-10 h-0.5 mx-1 ${stepIndex > i ? "bg-black" : "bg-gray-200"}`}/>
              )}
            </div>
          ))}
        </div>
      )}

      {/* ── STEP 1: Calendar ─────────────────────────── */}
      {step === "calendar" && (
        <>
          <Calendar selectedDate={selectedDate} onSelect={setSelectedDate}/>

          {selectedDate && (
            <div className="bg-white rounded-3xl border border-black/10 p-6 shadow-sm">
              <h3 className="font-bold text-black mb-1">Saat Seçin</h3>
              <p className="text-sm text-gray-500 mb-5">{formatDateTR(selectedDate)}</p>
              {availableTimes.length === 0 ? (
                <p className="text-red-500 text-sm">Bu güne ait boş saat kalmadı.</p>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {availableTimes.map((t) => (
                    <button
                      key={t}
                      onClick={() => setSelectedTime(t)}
                      className={`py-2.5 rounded-xl border text-sm font-medium transition-all ${selectedTime === t ? "bg-black text-white border-black" : "border-black/10 hover:border-black text-black"}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="flex justify-end">
            <button
              disabled={!selectedDate || !selectedTime}
              onClick={() => setStep("form")}
              className="px-8 py-3.5 bg-black text-white font-semibold rounded-full disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-800 transition-all"
            >
              Devam Et →
            </button>
          </div>
        </>
      )}

      {/* ── STEP 2: Form ─────────────────────────────── */}
      {step === "form" && (
        <div className="bg-white rounded-3xl border border-black/10 p-8 shadow-sm space-y-6">

          {/* Summary bar */}
          <div className="flex items-center justify-between bg-gray-50 rounded-2xl px-5 py-4">
            <div className="flex gap-6 text-sm">
              <div>
                <span className="text-xs text-gray-400 uppercase tracking-wider block mb-0.5">Tarih</span>
                <span className="font-semibold text-black">{selectedDate && formatDateTR(selectedDate)}</span>
              </div>
              <div>
                <span className="text-xs text-gray-400 uppercase tracking-wider block mb-0.5">Saat</span>
                <span className="font-semibold text-black">{selectedTime}</span>
              </div>
            </div>
            <button onClick={() => setStep("calendar")} className="text-xs text-gray-400 hover:text-black underline underline-offset-2">
              Değiştir
            </button>
          </div>

          {/* Service */}
          <div>
            <label className="block text-sm font-semibold text-black mb-3">Hizmet <span className="text-red-500">*</span></label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {SERVICES.map((s) => (
                <button
                  key={s}
                  onClick={() => setService(s)}
                  className={`py-3 px-4 rounded-xl border text-sm font-medium text-left transition-all ${service === s ? "bg-black text-white border-black" : "border-black/10 hover:border-black text-black"}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-black mb-2">
              Ad Soyad <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Adınız ve soyadınız"
              className="w-full border border-black/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-black mb-2">Telefon</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="05XX XXX XX XX"
              className="w-full border border-black/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors"
            />
          </div>

          {/* Note */}
          <div>
            <label className="block text-sm font-semibold text-black mb-2">Not <span className="text-gray-400 font-normal">(isteğe bağlı)</span></label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Örn: saçım boyalı, uzun saçım var, özel bir isteğim var…"
              rows={3}
              className="w-full border border-black/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors resize-none"
            />
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => setStep("calendar")}
              className="px-6 py-3.5 border border-black text-black font-semibold rounded-full hover:bg-gray-50 transition-colors"
            >
              ← Geri
            </button>
            <button
              disabled={!service || !name.trim()}
              onClick={handleConfirm}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 bg-black text-white font-semibold rounded-full disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-800 transition-all"
            >
              <WhatsAppIcon/>
              WhatsApp ile Randevu Onayla
            </button>
          </div>
          <p className="text-xs text-gray-400 text-center">
            Butona tıklayınca WhatsApp açılır. Ziya Hanım mesajı onayladıktan sonra randevunuz kesinleşir.
          </p>
        </div>
      )}

      {/* ── STEP 3: Success ──────────────────────────── */}
      {step === "success" && createdBooking && (
        <div className="bg-white rounded-3xl border border-black/10 p-10 text-center shadow-sm">
          <div className="text-6xl mb-5">🎉</div>
          <h2 className="text-2xl font-bold text-black mb-2">Talep Gönderildi!</h2>
          <p className="text-gray-500 text-sm mb-1">
            WhatsApp açıldı — Ziya Hanım onayladıktan sonra randevunuz kesinleşir.
          </p>
          <div className="inline-flex flex-col gap-1 bg-gray-50 rounded-2xl px-6 py-4 mt-4 mb-8 text-sm text-left">
            <Row label="Hizmet" value={createdBooking.service}/>
            <Row label="Tarih"  value={selectedDate ? formatDateTR(selectedDate) : ""}/>
            <Row label="Saat"   value={createdBooking.time}/>
            {createdBooking.note && <Row label="Not" value={createdBooking.note}/>}
          </div>

          <p className="text-xs text-gray-400 mb-6">
            Randevunuzu iptal etmek veya saatini değiştirmek için aşağıdaki butonu kullanın.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="/randevu/randevularim"
              className="px-6 py-3 bg-black text-white font-semibold rounded-full hover:bg-gray-800 transition-colors text-sm"
            >
              Randevularım →
            </a>
            <button
              onClick={resetAll}
              className="px-6 py-3 border border-black text-black font-semibold rounded-full hover:bg-gray-50 transition-colors text-sm"
            >
              Yeni Randevu Al
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// Small helpers
// ─────────────────────────────────────────────
function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-3">
      <span className="text-gray-400 w-16 shrink-0">{label}</span>
      <span className="font-semibold text-black">{value}</span>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}
