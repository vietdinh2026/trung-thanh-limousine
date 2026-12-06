import { NextResponse } from "next/server";
import { DEFAULT_PRICE_ROWS } from "@/lib/prices";
import { getSupabase } from "@/lib/supabase";

// Bảng giá phải đọc trực tiếp từ Supabase mỗi lần gọi — không được
// prerender tĩnh lúc build (giá sửa trong /admin phải hiện ngay, và lỗi
// lúc build sẽ đóng băng thành dữ liệu cũ).
export const dynamic = "force-dynamic";
// revalidate = 0: fetch bên trong route (supabase-js) cũng không được
// cache — chỉ force-dynamic thôi chưa đủ, Next.js vẫn cache fetch của
// PostgREST nên /api/prices từng trả giá cũ dù DB đã đổi.
export const revalidate = 0;

// GET /api/prices — bảng giá vé công khai (anon SELECT, RLS cho phép).
// Dùng cho BookingForm, bảng giá, thẻ tuyến... Khi Supabase chưa cấu
// hình hoặc bảng trống/lỗi thì trả về giá mặc định theo bảng giá thật.
// BẮT BUỘC no-store: Vercel/CDN từng cache bản giá cũ (ghế cuối 280000,
// VIP 300000) trong khi DB đã đổi — giá sửa trong /admin phải hiện ngay.
const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate",
  Pragma: "no-cache",
};
export async function GET() {
  const supabase = getSupabase();
  if (supabase) {
    const { data, error } = await supabase
      .from("ticket_prices")
      .select("id,label,price,kind,sort_order")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });
    if (!error && data && data.length > 0) {
      return NextResponse.json(
        { prices: data },
        { headers: NO_STORE_HEADERS },
      );
    }
    // Log tạm để chẩn đoán vì sao đọc Supabase thất bại (không ghi key).
    console.error("[prices] Supabase query failed or empty:", {
      message: error?.message ?? null,
      code: error?.code ?? null,
      status: (error as { status?: number } | null)?.status ?? null,
      rows: data?.length ?? 0,
    });
  } else {
    console.error("[prices] Supabase client is null (env missing)");
  }
  return NextResponse.json(
    { prices: DEFAULT_PRICE_ROWS, fallback: true },
    { headers: NO_STORE_HEADERS },
  );
}
