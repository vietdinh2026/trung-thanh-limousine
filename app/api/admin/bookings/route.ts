import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  isAdminAuthenticated,
  isAdminConfigured,
} from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase";

// GET — danh sách đơn mới nhất trước (tối đa 200 đơn).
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
    .from("bookings")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);
  if (error) {
    console.error("Admin list bookings failed:", error.message);
    return NextResponse.json(
      { error: "Không tải được danh sách đơn." },
      { status: 500 },
    );
  }
  return NextResponse.json({ bookings: data ?? [] });
}

// PATCH — cập nhật ghi chú admin và/hoặc trạng thái đã xử lý của 1 đơn.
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
    return NextResponse.json({ error: "Thiếu mã đơn." }, { status: 400 });
  }
  const patch: { admin_note?: string | null; is_processed?: boolean } = {};
  if (typeof body.admin_note === "string") {
    patch.admin_note = body.admin_note.trim().slice(0, 500) || null;
  }
  if (typeof body.is_processed === "boolean") {
    patch.is_processed = body.is_processed;
  }
  if (Object.keys(patch).length === 0) {
    return NextResponse.json({ error: "Không có gì để cập nhật." }, { status: 400 });
  }
  const { data, error } = await supabase
    .from("bookings")
    .update(patch)
    .eq("id", id)
    .select("*")
    .single();
  if (error || !data) {
    console.error("Admin update booking failed:", error?.message);
    return NextResponse.json(
      { error: "Không cập nhật được đơn." },
      { status: 500 },
    );
  }
  return NextResponse.json({ booking: data });
}
