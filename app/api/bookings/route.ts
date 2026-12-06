import { NextResponse } from "next/server";
import {
  DEPARTURE_TIMES,
  ROUTES,
} from "@/lib/data";
import { expectedTotal, type PriceRow } from "@/lib/prices";
import { getSupabase } from "@/lib/supabase";

const VALID_SEAT_TYPES = ["front", "back", "middle", "whole"] as const;

function isValidDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const d = new Date(value + "T00:00:00");
  return !Number.isNaN(d.getTime());
}

export async function POST(req: Request) {
  const supabase = getSupabase();
  if (!supabase) {
    // Site chưa gắn Supabase (chưa có env var) — form sẽ fallback
    // về panel xác nhận client-side, không báo lỗi cho người dùng.
    return NextResponse.json(
      { error: "Supabase chưa được cấu hình." },
      { status: 503 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Dữ liệu không hợp lệ." }, { status: 400 });
  }

  const route =
    typeof body.route === "string" ? body.route.trim() : "";
  const departureDate = body.departure_date;
  const departureTime =
    typeof body.departure_time === "string" ? body.departure_time.trim() : "";
  const seatType =
    typeof body.seat_type === "string" ? body.seat_type.trim() : "";
  const seats = typeof body.seats === "number" ? body.seats : NaN;
  const customerName =
    typeof body.customer_name === "string" ? body.customer_name.trim() : "";
  const phoneRaw =
    typeof body.phone === "string" ? body.phone.replace(/[\s.]/g, "") : "";
  const totalPrice =
    typeof body.total_price === "number" ? body.total_price : NaN;

  // --- Validate từng trường ---
  if (!ROUTES.some((r) => r.id === route)) {
    return NextResponse.json({ error: "Tuyến đường không hợp lệ." }, { status: 400 });
  }
  if (!isValidDate(departureDate)) {
    return NextResponse.json({ error: "Ngày đi không hợp lệ." }, { status: 400 });
  }
  if (!DEPARTURE_TIMES.includes(departureTime)) {
    return NextResponse.json(
      { error: "Giờ khởi hành không hợp lệ." },
      { status: 400 },
    );
  }
  if (!(VALID_SEAT_TYPES as readonly string[]).includes(seatType)) {
    return NextResponse.json({ error: "Loại ghế không hợp lệ." }, { status: 400 });
  }
  if (!Number.isInteger(seats) || seats < 1 || seats > 9) {
    return NextResponse.json({ error: "Số ghế không hợp lệ." }, { status: 400 });
  }
  if (!customerName || customerName.length > 100) {
    return NextResponse.json({ error: "Họ tên không hợp lệ." }, { status: 400 });
  }
  if (!/^0\d{9}$/.test(phoneRaw)) {
    return NextResponse.json(
      { error: "Số điện thoại phải là 10 số, bắt đầu bằng 0." },
      { status: 400 },
    );
  }
  // Tổng tiền phải khớp bảng giá hiện hành: đọc từ bảng ticket_prices
  // khi có Supabase, fallback về bảng giá thật khi chưa cấu hình.
  let priceRows: PriceRow[] | null = null;
  const { data: rows } = await supabase
    .from("ticket_prices")
    .select("id,label,price,kind,sort_order")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });
  if (rows && rows.length > 0) priceRows = rows as PriceRow[];
  const expected = expectedTotal(seatType, seats, priceRows);
  if (!Number.isInteger(totalPrice) || totalPrice <= 0 || totalPrice !== expected) {
    return NextResponse.json({ error: "Tổng tiền không hợp lệ." }, { status: 400 });
  }

  // Tạo mã đơn trước rồi mới insert: anon KHÔNG có quyền SELECT trên
  // bảng bookings (đúng thiết kế — khách không được đọc đơn của nhau),
  // mà INSERT ... RETURNING của Postgres lại đòi quyền SELECT nên
  // .select("id") sau insert luôn lỗi 42501 "permission denied".
  // Sinh id ở server rồi trả về, không cần đọc lại dòng vừa tạo.
  const bookingId = crypto.randomUUID();
  const { error } = await supabase.from("bookings").insert({
    id: bookingId,
    route,
    departure_date: departureDate,
    departure_time: departureTime,
    seat_type: seatType,
    seats: seatType === "whole" ? 1 : seats,
    customer_name: customerName,
    phone: phoneRaw,
    total_price: totalPrice,
    status: "pending",
  });

  if (error) {
    console.error("Supabase insert booking failed:", error?.message);
    return NextResponse.json(
      { error: "Không lưu được đơn đặt vé. Vui lòng thử lại." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true, id: bookingId }, { status: 201 });
}
