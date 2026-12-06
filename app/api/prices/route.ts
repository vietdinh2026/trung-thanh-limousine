import { NextResponse } from "next/server";
import { DEFAULT_PRICE_ROWS } from "@/lib/prices";
import { getSupabase } from "@/lib/supabase";

// GET /api/prices — bảng giá vé công khai (anon SELECT, RLS cho phép).
// Dùng cho BookingForm, bảng giá, thẻ tuyến... Khi Supabase chưa cấu
// hình hoặc bảng trống/lỗi thì trả về giá mặc định theo bảng giá thật.
export async function GET() {
  const supabase = getSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("ticket_prices")
      .select("id,label,price,kind,sort_order")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });
    if (!error && data && data.length > 0) {
      return NextResponse.json({ prices: data });
    }
  }
  return NextResponse.json({ prices: DEFAULT_PRICE_ROWS, fallback: true });
}
