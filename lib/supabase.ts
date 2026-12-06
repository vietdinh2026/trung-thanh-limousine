// Supabase client cho site Trung Thành Limousine.
// Dùng 2 biến môi trường NEXT_PUBLIC_SUPABASE_URL và
// NEXT_PUBLIC_SUPABASE_ANON_KEY — KHÔNG hardcode key nào vào code.
// Khi 2 biến chưa được cấu hình (site chưa gắn Supabase), getSupabase()
// trả về null và form đặt vé tự fallback về xác nhận client-side.
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let cached: SupabaseClient | null | undefined;

export function getSupabase(): SupabaseClient | null {
  if (cached !== undefined) return cached;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    cached = null;
    return null;
  }
  cached = createClient(url, anonKey);
  return cached;
}

export const isSupabaseConfigured = (): boolean => getSupabase() !== null;

// --- Admin client (service role) — CHỈ dùng phía server (API route admin).
// Service role key bỏ qua RLS nên mới đọc/ghi được đơn đặt vé.
// KHÔNG bao giờ import hàm này vào component client, KHÔNG để key lộ ra
// trình duyệt (biến env không có NEXT_PUBLIC_).
let adminCached: SupabaseClient | null | undefined;

export function getSupabaseAdmin(): SupabaseClient | null {
  if (adminCached !== undefined) return adminCached;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    adminCached = null;
    return null;
  }
  adminCached = createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return adminCached;
}
