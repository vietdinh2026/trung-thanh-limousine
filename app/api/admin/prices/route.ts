import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  isAdminAuthenticated,
  isAdminConfigured,
} from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase";

// GET — toàn bộ dòng giá (kể cả đang tắt) theo sort_order.
export async function GET(req: NextRequest) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: "Trang admin chưa được cấu hình." },
      { status: 503 },
    );
  }
  if (!isAdminAuthenticated(req)) {
    return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase chưa được cấu hình." },
      { status: 503 },
    );
  }
  const { data, error } = await supabase
    .from("ticket_prices")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) {
    console.error("Admin list prices failed:", error.message);
    return NextResponse.json(
      { error: "Không tải được bảng giá." },
      { status: 500 },
    );
  }
  return NextResponse.json({ prices: data ?? [] });
}

// PATCH — sửa tên, giá tiền, bật/tắt 1 dòng giá.
export async function PATCH(req: NextRequest) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: "Trang admin chưa được cấu hình." },
      { status: 503 },
    );
  }
  if (!isAdminAuthenticated(req)) {
    return NextResponse.json({ error: "Chưa đăng nhập." }, { status: 401 });
  }
  const supabase = getSupabaseAdmin();
  if (!supabase) {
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
  const id = typeof body.id === "string" ? body.id.trim() : "";
  if (!id) {
    return NextResponse.json({ error: "Thiếu mã dòng giá." }, { status: 400 });
  }
  const patch: {
    label?: string;
    price?: number;
    is_active?: boolean;
    updated_at?: string;
  } = {};
  if (typeof body.label === "string") {
    const label = body.label.trim();
    if (!label || label.length > 100) {
      return NextResponse.json({ error: "Tên loại ghế không hợp lệ." }, { status: 400 });
    }
    patch.label = label;
  }
  if (typeof body.price === "number") {
    if (!Number.isInteger(body.price) || body.price <= 0) {
      return NextResponse.json({ error: "Giá tiền không hợp lệ." }, { status: 400 });
    }
    patch.price = body.price;
  }
  if (typeof body.is_active === "boolean") {
    patch.is_active = body.is_active;
  }
  if (Object.keys(patch).length === 0) {
    return NextResponse.json({ error: "Không có gì để cập nhật." }, { status: 400 });
  }
  patch.updated_at = new Date().toISOString();
  const { data, error } = await supabase
    .from("ticket_prices")
    .update(patch)
    .eq("id", id)
    .select("*")
    .single();
  if (error || !data) {
    console.error("Admin update price failed:", error?.message);
    return NextResponse.json(
      { error: "Không cập nhật được giá vé." },
      { status: 500 },
    );
  }
  return NextResponse.json({ price: data });
}
