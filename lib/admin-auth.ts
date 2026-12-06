// Bảo vệ đơn giản cho trang admin /admin bằng mật khẩu.
// Mật khẩu nằm trong env ADMIN_PASSWORD, kiểm tra phía server.
// Session lưu bằng cookie httpOnly: giá trị là SHA-256 của mật khẩu
// (không lưu mật khẩu trong cookie). Cookie chỉ để chống truy cập
// trực tiếp, không thay thế việc bảo mật service role key.
import { createHash, timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";

export const ADMIN_COOKIE = "tt-admin";

function hashPassword(password: string): string {
  return createHash("sha256").update(password).digest("hex");
}

export function isAdminConfigured(): boolean {
  return Boolean(
    process.env.ADMIN_PASSWORD &&
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.SUPABASE_SERVICE_ROLE_KEY,
  );
}

export function missingAdminConfig(): string[] {
  const missing: string[] = [];
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    missing.push("NEXT_PUBLIC_SUPABASE_URL");
  }
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    missing.push("SUPABASE_SERVICE_ROLE_KEY");
  }
  if (!process.env.ADMIN_PASSWORD) missing.push("ADMIN_PASSWORD");
  return missing;
}

export function verifyAdminPassword(password: string): boolean {
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword || !password) return false;
  const a = Buffer.from(hashPassword(password));
  const b = Buffer.from(hashPassword(adminPassword));
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function adminSessionValue(): string {
  return hashPassword(process.env.ADMIN_PASSWORD ?? "");
}

export function isAdminAuthenticated(req: NextRequest): boolean {
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) return false;
  const cookie = req.cookies.get(ADMIN_COOKIE)?.value;
  if (!cookie) return false;
  const a = Buffer.from(cookie);
  const b = Buffer.from(hashPassword(adminPassword));
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}
