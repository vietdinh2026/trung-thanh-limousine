// Giá vé động — đọc từ bảng ticket_prices trong Supabase, fallback về
// đúng bảng giá thật của nhà xe khi Supabase chưa cấu hình hoặc bảng trống.
// Tên ghế đã chốt với Mikasa (2026-12-06): Ghế đầu, Ghế cuối, Ghế giữa (VIP).

export type PriceRow = {
  id: string;
  label: string;
  price: number;
  kind: "seat" | "whole_car";
  sort_order: number;
  is_active?: boolean;
};

export type SeatTierData = {
  id: "front" | "back" | "middle";
  label: string;
  price: number;
};

export type MappedPrices = {
  seatTiers: SeatTierData[];
  wholeCar: { label: string; price: number } | null;
};

// Giá mặc định = đúng bảng giá thật của nhà xe (bao-gia.png, 2026-12-06).
// Dùng làm fallback khi chưa có Supabase, và làm seed cho bảng ticket_prices.
export const DEFAULT_PRICE_ROWS: PriceRow[] = [
  { id: "default-front", label: "Ghế đầu", price: 260000, kind: "seat", sort_order: 1 },
  { id: "default-back", label: "Ghế cuối", price: 280000, kind: "seat", sort_order: 2 },
  { id: "default-middle", label: "Ghế giữa (VIP)", price: 300000, kind: "seat", sort_order: 3 },
  { id: "default-whole", label: "Thuê cả xe", price: 3000000, kind: "whole_car", sort_order: 4 },
];

const SEAT_IDS: SeatTierData["id"][] = ["front", "back", "middle"];

// Map các dòng giá trong DB thành loại ghế của site. Ghép theo kind +
// sort_order (seed: ghế sort 1/2/3, thuê cả xe sort 4) nên admin đổi tên
// hay đổi giá trong trang quản trị cũng không làm lệch loại ghế.
export function mapPriceRows(rows: PriceRow[] | null | undefined): MappedPrices {
  const list = (rows ?? []).filter((r) => r.price > 0);
  const seats = list
    .filter((r) => r.kind === "seat")
    .sort((a, b) => a.sort_order - b.sort_order);
  const seatTiers: SeatTierData[] = seats.slice(0, 3).map((r, i) => ({
    id: SEAT_IDS[i],
    label: r.label,
    price: r.price,
  }));
  const wholeRow = list.find((r) => r.kind === "whole_car");
  return {
    seatTiers: seatTiers.length > 0 ? seatTiers : DEFAULT_PRICE_ROWS.filter(
      (r) => r.kind === "seat",
    ).map((r, i) => ({ id: SEAT_IDS[i], label: r.label, price: r.price })),
    wholeCar: wholeRow
      ? { label: wholeRow.label, price: wholeRow.price }
      : { label: "Thuê cả xe", price: 3000000 },
  };
}

// Tổng tiền kỳ vọng cho 1 lựa chọn — dùng để validate ở API đặt vé.
export function expectedTotal(
  seatType: string,
  seats: number,
  rows: PriceRow[] | null | undefined,
): number {
  const { seatTiers, wholeCar } = mapPriceRows(rows);
  if (seatType === "whole") return wholeCar?.price ?? 3000000;
  const tier = seatTiers.find((t) => t.id === seatType);
  if (!tier) return 0;
  return tier.price * seats;
}
