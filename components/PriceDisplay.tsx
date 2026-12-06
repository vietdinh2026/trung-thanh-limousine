// Hiển thị giá vé lấy từ Supabase (qua /api/prices), fallback về bảng giá
// thật khi chưa cấu hình. Dùng chung cho BookingForm, bảng giá, thẻ tuyến,
// trang giới thiệu và trang đặt vé — đổi giá trong admin là site tự đổi.
"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_PRICE_ROWS,
  mapPriceRows,
  type MappedPrices,
  type PriceRow,
} from "@/lib/prices";
import { ROUTES, formatVnd } from "@/lib/data";

export function useTicketPrices(): MappedPrices {
  const [mapped, setMapped] = useState<MappedPrices>(() =>
    mapPriceRows(DEFAULT_PRICE_ROWS),
  );
  useEffect(() => {
    let alive = true;
    fetch("/api/prices")
      .then((res) => res.json())
      .then((data: { prices?: PriceRow[] }) => {
        if (!alive || !data.prices || data.prices.length === 0) return;
        setMapped(mapPriceRows(data.prices));
      })
      .catch((err) => {
        console.error("Không tải được bảng giá, dùng giá mặc định:", err);
      });
    return () => {
      alive = false;
    };
  }, []);
  return mapped;
}

// Bảng giá theo từng tuyến (dùng trong mục Lịch trình): giá lấy từ
// Supabase, các tuyến dùng chung một bảng giá.
export function SchedulePriceTable() {
  const { seatTiers, wholeCar } = useTicketPrices();
  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
              <th className="px-5 py-3 font-semibold">Tuyến đường</th>
              <th className="px-5 py-3 font-semibold">Khoảng cách</th>
              <th className="px-5 py-3 font-semibold">Thời gian</th>
              {seatTiers.map((tier) => (
                <th key={tier.id} className="px-5 py-3 font-semibold">
                  {tier.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROUTES.map((route) => (
              <tr
                key={route.id}
                className="border-b border-slate-100 last:border-0"
              >
                <td className="px-5 py-3.5 font-semibold text-navy">
                  {route.name}
                </td>
                <td className="px-5 py-3.5">{route.distance}</td>
                <td className="px-5 py-3.5">{route.duration}</td>
                {seatTiers.map((tier) => (
                  <td
                    key={tier.id}
                    className={`px-5 py-3.5 font-bold ${
                      tier.id === "middle" ? "text-gold-dark" : "text-navy"
                    }`}
                  >
                    {formatVnd(tier.price)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {wholeCar && (
        <p className="border-t border-slate-100 bg-gold/10 px-5 py-3 text-sm font-semibold text-navy">
          {wholeCar.label}:{" "}
          <span className="font-bold text-gold-dark">
            {formatVnd(wholeCar.price)}
          </span>{" "}
          /xe (Limousine 9 chỗ)
        </p>
      )}
    </>
  );
}

// Bảng giá đầy đủ: các loại ghế + thuê cả xe.
export function PriceTable() {
  const { seatTiers, wholeCar } = useTicketPrices();
  return (
    <table className="w-full text-left text-sm sm:text-base">
      <tbody>
        {seatTiers.map((tier) => (
          <tr key={tier.id} className="border-b border-slate-100">
            <td className="px-5 py-3 font-semibold text-slate-700">
              {tier.label}
            </td>
            <td className="px-5 py-3 text-right font-bold text-navy">
              {formatVnd(tier.price)}
            </td>
          </tr>
        ))}
        {wholeCar && (
          <tr>
            <td className="px-5 py-3 font-semibold text-slate-700">
              {wholeCar.label} (9 chỗ)
            </td>
            <td className="px-5 py-3 text-right font-bold text-navy">
              {formatVnd(wholeCar.price)}
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

// Khối giá gọn cho thẻ tuyến xe: 3 loại ghế + thuê cả xe.
export function RoutePrice() {
  const { seatTiers, wholeCar } = useTicketPrices();
  const byId = (id: string) =>
    seatTiers.find((t) => t.id === id) ?? { label: id, price: 0 };
  return (
    <div>
      <p className="text-sm text-slate-500">
        {byId("front").label}{" "}
        <strong className="text-base text-navy">
          {formatVnd(byId("front").price)}
        </strong>
        {" · "}
        {byId("back").label}{" "}
        <strong className="text-base text-navy">
          {formatVnd(byId("back").price)}
        </strong>
      </p>
      <p className="text-sm text-slate-500">
        {byId("middle").label}{" "}
        <strong className="text-base text-navy">
          {formatVnd(byId("middle").price)}
        </strong>
        {wholeCar && (
          <>
            {" · "}
            {wholeCar.label}{" "}
            <strong className="text-base text-navy">
              {formatVnd(wholeCar.price)}
            </strong>
          </>
        )}
      </p>
    </div>
  );
}
