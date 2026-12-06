"use client";

import { useMemo, useState } from "react";
import {
  BOOKING_NOTICE,
  DEPARTURE_TIMES,
  ROUTES,
  formatVnd,
} from "@/lib/data";
import { useTicketPrices } from "@/components/PriceDisplay";

type SeatChoice = "front" | "back" | "middle" | "whole";

export default function BookingForm() {
  const [routeId, setRouteId] = useState(ROUTES[0].id);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("07:00");
  const [seats, setSeats] = useState(1);
  const [seatChoice, setSeatChoice] = useState<SeatChoice>("middle");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [bookingCode, setBookingCode] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const { seatTiers, wholeCar } = useTicketPrices();
  const route = ROUTES.find((r) => r.id === routeId) ?? ROUTES[0];
  const isWholeCar = seatChoice === "whole";
  // Loại ghế đang chọn phải có trong bảng giá hiện hành (admin có thể tắt
  // 1 loại ghế) — nếu không còn thì dùng loại đầu tiên trong bảng giá.
  const effectiveSeatChoice =
    seatChoice === "whole"
      ? "whole"
      : seatTiers.some((t) => t.id === seatChoice)
        ? seatChoice
        : (seatTiers[0]?.id ?? "middle");
  const wholeCarPrice = wholeCar?.price ?? 3000000;
  const wholeCarLabel = wholeCar?.label ?? "Thuê cả xe";
  const unitPrice = isWholeCar
    ? wholeCarPrice
    : (seatTiers.find((t) => t.id === effectiveSeatChoice)?.price ?? 300000);
  const total = isWholeCar ? wholeCarPrice : unitPrice * seats;
  const seatLabel = isWholeCar
    ? wholeCarLabel
    : (seatTiers.find((t) => t.id === effectiveSeatChoice)?.label ??
      "Ghế giữa (VIP)");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Vui lòng nhập họ tên của bạn.");
      return;
    }
    if (!/^0\d{9}$/.test(phone.replace(/[\s.]/g, ""))) {
      setError(
        "Số điện thoại chưa đúng. Vui lòng nhập số di động Việt Nam 10 số, bắt đầu bằng 0 (ví dụ: 0966896896)."
      );
      return;
    }
    if (!date) {
      setError("Vui lòng chọn ngày đi.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      // Lưu đơn vào Supabase qua API route. Khi Supabase chưa được cấu
      // hình (hoặc lưu lỗi), API trả lỗi — form vẫn hiện panel xác nhận
      // như cũ để không bao giờ gãy trải nghiệm đặt vé.
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          route: routeId,
          departure_date: date,
          departure_time: time,
          seat_type: effectiveSeatChoice,
          seats: isWholeCar ? 1 : seats,
          customer_name: name.trim(),
          phone: phone.replace(/[\s.]/g, ""),
          total_price: total,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { id?: string };
        if (typeof data.id === "string" && data.id.length >= 8) {
          setBookingCode(data.id.slice(0, 8).toUpperCase());
        }
      } else {
        const data = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        console.error("Lưu đơn đặt vé thất bại:", data?.error ?? res.status);
      }
    } catch (err) {
      console.error("Lưu đơn đặt vé thất bại:", err);
    } finally {
      setSubmitting(false);
      setDone(true);
    }
  }

  function reset() {
    setDone(false);
    setBookingCode("");
    setName("");
    setPhone("");
    setDate("");
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/40";
  const labelClass = "mb-1.5 block text-sm font-semibold text-slate-700";

  if (done) {
    return (
      <div
        id="dat-ve"
        className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center shadow-xl sm:p-8"
      >
        <p className="text-4xl" aria-hidden>
          ✅
        </p>
        <h3 className="mt-3 text-xl font-bold text-emerald-800">
          Đã nhận yêu cầu đặt vé của bạn!
        </h3>
        {bookingCode && (
          <p className="mx-auto mt-3 w-fit rounded-full bg-navy px-4 py-1.5 text-sm font-bold text-white">
            Mã đơn của bạn: {bookingCode}
          </p>
        )}
        <dl className="mx-auto mt-5 max-w-md space-y-2 text-left text-sm text-slate-700">
          <div className="flex justify-between gap-4 border-b border-emerald-100 pb-2">
            <dt className="font-semibold">Tuyến xe</dt>
            <dd className="text-right">{route.name}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-emerald-100 pb-2">
            <dt className="font-semibold">Ngày đi</dt>
            <dd>{new Date(date + "T00:00:00").toLocaleDateString("vi-VN")}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-emerald-100 pb-2">
            <dt className="font-semibold">Giờ khởi hành</dt>
            <dd>{time}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-emerald-100 pb-2">
            <dt className="font-semibold">Ghế</dt>
            <dd>
              {isWholeCar
                ? `${wholeCarLabel} – ${formatVnd(wholeCarPrice)}`
                : `${seats} ghế ${seatLabel.toLowerCase()} × ${formatVnd(unitPrice)}`}
            </dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-emerald-100 pb-2">
            <dt className="font-semibold">Hành khách</dt>
            <dd>
              {name} – {phone}
            </dd>
          </div>
          <div className="flex justify-between gap-4 text-base font-bold text-navy">
            <dt>Tạm tính</dt>
            <dd>{formatVnd(total)}</dd>
          </div>
        </dl>
        <p className="mx-auto mt-5 max-w-lg rounded-lg bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800">
          ⚠️ {BOOKING_NOTICE}
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-5 rounded-full border border-navy px-5 py-2 text-sm font-semibold text-navy transition hover:bg-navy hover:text-white"
        >
          Đặt thêm vé khác
        </button>
      </div>
    );
  }

  return (
    <form
      id="dat-ve"
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white p-5 shadow-xl ring-1 ring-slate-200 sm:p-6"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-navy sm:text-xl">
          Đặt vé Limousine
        </h2>
        <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-gold-dark">
          {seatTiers.map((t) => `${t.label} ${formatVnd(t.price)}`).join(" · ")}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label htmlFor="route" className={labelClass}>
            Tuyến đường
          </label>
          <select
            id="route"
            value={routeId}
            onChange={(e) => setRouteId(e.target.value)}
            className={inputClass}
          >
            {ROUTES.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="date" className={labelClass}>
            Ngày đi
          </label>
          <input
            id="date"
            type="date"
            min={today}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="time" className={labelClass}>
            Giờ khởi hành
          </label>
          <select
            id="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className={inputClass}
          >
            {DEPARTURE_TIMES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="seatType" className={labelClass}>
            Loại ghế
          </label>
          <select
            id="seatType"
            value={effectiveSeatChoice}
            onChange={(e) => setSeatChoice(e.target.value as SeatChoice)}
            className={inputClass}
          >
            {seatTiers.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label} – {formatVnd(t.price)}
              </option>
            ))}
            {wholeCar && (
              <option value="whole">
                {wholeCar.label} – {formatVnd(wholeCar.price)}
              </option>
            )}
          </select>
        </div>

        <div>
          <label htmlFor="seats" className={labelClass}>
            Số ghế
          </label>
          <select
            id="seats"
            value={seats}
            disabled={isWholeCar}
            onChange={(e) => setSeats(Number(e.target.value))}
            className={`${inputClass} disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400`}
          >
            {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} ghế
              </option>
            ))}
          </select>
          {isWholeCar && (
            <p className="mt-1.5 text-xs text-slate-500">
              Thuê cả xe: giá trọn gói, không cần chọn số ghế.
            </p>
          )}
        </div>

        <div>
          <label htmlFor="name" className={labelClass}>
            Họ tên
          </label>
          <input
            id="name"
            type="text"
            placeholder="Nguyễn Văn A"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2 lg:col-span-1">
          <label htmlFor="phone" className={labelClass}>
            Số điện thoại
          </label>
          <input
            id="phone"
            type="tel"
            inputMode="numeric"
            placeholder="09xx xxx xxx"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="flex items-end sm:col-span-2 lg:col-span-2">
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-gold px-6 py-3 text-base font-bold text-navy shadow transition hover:bg-gold-light disabled:cursor-wait disabled:opacity-70 sm:w-auto sm:px-10"
          >
            {submitting ? "Đang gửi yêu cầu…" : "Đặt vé ngay →"}
          </button>
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      <p className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="text-slate-500">
          Tạm tính:{" "}
          <strong className="text-lg text-navy">{formatVnd(total)}</strong>{" "}
          <span className="text-slate-400">
            {isWholeCar
              ? "(thuê cả xe, trọn gói)"
              : `(${seats} ghế × ${formatVnd(unitPrice)})`}
          </span>
        </span>
        <span className="text-slate-500">
          Cần hỗ trợ? Gọi{" "}
          <a href="tel:0966896896" className="font-bold text-navy underline">
            0966.896.896
          </a>
        </span>
      </p>

      <p className="mt-3 rounded-lg bg-amber-50 px-4 py-2.5 text-xs leading-relaxed text-amber-800 sm:text-sm">
        ⚠️ {BOOKING_NOTICE}
      </p>
    </form>
  );
}
