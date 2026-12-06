"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ROUTES, formatVnd } from "@/lib/data";

type Booking = {
  id: string;
  route: string;
  departure_date: string;
  departure_time: string;
  seat_type: string;
  seats: number;
  customer_name: string;
  phone: string;
  total_price: number;
  status: string;
  admin_note: string | null;
  is_processed: boolean;
  created_at: string;
};

type PriceRow = {
  id: string;
  label: string;
  price: number;
  kind: string;
  sort_order: number;
  is_active: boolean;
};

type Phase = "loading" | "setup" | "login" | "ready";
type StatusFilter = "all" | "processed" | "unprocessed";
type AdminTab = "bookings" | "prices";

const SEAT_LABELS: Record<string, string> = {
  front: "Ghế đầu",
  back: "Ghế cuối",
  middle: "Ghế giữa (VIP)",
  whole: "Thuê cả xe",
};

function routeName(routeId: string): string {
  return ROUTES.find((r) => r.id === routeId)?.name ?? routeId;
}

function formatDate(value: string): string {
  const d = new Date(value + "T00:00:00");
  return Number.isNaN(d.getTime())
    ? value
    : d.toLocaleDateString("vi-VN", {
        weekday: "short",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
}

function formatDateTime(value: string): string {
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? value
    : d.toLocaleString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
}

export default function AdminPage() {
  const [phase, setPhase] = useState<Phase>("loading");
  const [missing, setMissing] = useState<string[]>([]);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [listError, setListError] = useState("");
  const [loadingList, setLoadingList] = useState(false);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [adminTab, setAdminTab] = useState<AdminTab>("bookings");
  const [dateFilter, setDateFilter] = useState("");
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [savingIds, setSavingIds] = useState<Record<string, boolean>>({});
  const [prices, setPrices] = useState<PriceRow[]>([]);
  const [pricesError, setPricesError] = useState("");
  const [pricesSuccess, setPricesSuccess] = useState("");
  const pricesSuccessTimer = useRef<number | null>(null);
  const [priceDrafts, setPriceDrafts] = useState<
    Record<string, { label: string; price: string }>
  >({});
  const [priceSavingIds, setPriceSavingIds] = useState<
    Record<string, boolean>
  >({});

  const loadBookings = useCallback(async () => {
    setLoadingList(true);
    setListError("");
    try {
      const res = await fetch("/api/admin/bookings");
      const data = (await res.json()) as {
        bookings?: Booking[];
        error?: string;
      };
      if (!res.ok) {
        setListError(data.error ?? "Không tải được danh sách đơn.");
        return;
      }
      const list = [...(data.bookings ?? [])].sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
      );
      setBookings(list);
      setNoteDrafts((prev) => {
        const next = { ...prev };
        for (const b of list) {
          if (next[b.id] === undefined) next[b.id] = b.admin_note ?? "";
        }
        return next;
      });
    } catch (err) {
      console.error("Tải danh sách đơn thất bại:", err);
      setListError("Không tải được danh sách đơn. Vui lòng thử lại.");
    } finally {
      setLoadingList(false);
    }
  }, []);

  const loadPrices = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/prices");
      const data = (await res.json()) as {
        prices?: PriceRow[];
        error?: string;
      };
      if (!res.ok) {
        setPricesError(data.error ?? "Không tải được bảng giá.");
        return;
      }
      const list = [...(data.prices ?? [])].sort(
        (a, b) => a.sort_order - b.sort_order,
      );
      setPrices(list);
      setPriceDrafts((prev) => {
        const next = { ...prev };
        for (const p of list) {
          if (next[p.id] === undefined) {
            next[p.id] = { label: p.label, price: String(p.price) };
          }
        }
        return next;
      });
    } catch (err) {
      console.error("Tải bảng giá thất bại:", err);
      setPricesError("Không tải được bảng giá. Vui lòng thử lại.");
    }
  }, []);

  useEffect(() => {
    async function checkStatus() {
      try {
        const res = await fetch("/api/admin/status");
        const data = (await res.json()) as {
          configured: boolean;
          missing: string[];
          authenticated: boolean;
        };
        if (!data.configured) {
          setMissing(data.missing ?? []);
          setPhase("setup");
          return;
        }
        if (!data.authenticated) {
          setPhase("login");
          return;
        }
        setPhase("ready");
        await loadBookings();
        await loadPrices();
      } catch (err) {
        console.error("Kiểm tra trạng thái admin thất bại:", err);
        setMissing(["NEXT_PUBLIC_SUPABASE_URL"]);
        setPhase("setup");
      }
    }
    void checkStatus();
  }, [loadBookings, loadPrices]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setLoginError(data.error ?? "Mật khẩu không đúng.");
        return;
      }
      setPassword("");
      setPhase("ready");
      await loadBookings();
      await loadPrices();
    } catch (err) {
      console.error("Đăng nhập admin thất bại:", err);
      setLoginError("Không đăng nhập được. Vui lòng thử lại.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } catch (err) {
      console.error("Đăng xuất admin thất bại:", err);
    }
    setBookings([]);
    setPhase("login");
  }

  async function patchBooking(
    id: string,
    patch: { admin_note?: string; is_processed?: boolean },
  ) {
    setSavingIds((prev) => ({ ...prev, [id]: true }));
    try {
      const res = await fetch("/api/admin/bookings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...patch }),
      });
      const data = (await res.json()) as {
        booking?: Booking;
        error?: string;
      };
      if (!res.ok || !data.booking) {
        setListError(data.error ?? "Không cập nhật được đơn.");
        return;
      }
      setBookings((prev) =>
        prev.map((b) => (b.id === id ? data.booking as Booking : b)),
      );
    } catch (err) {
      console.error("Cập nhật đơn thất bại:", err);
      setListError("Không cập nhật được đơn. Vui lòng thử lại.");
    } finally {
      setSavingIds((prev) => ({ ...prev, [id]: false }));
    }
  }

  async function patchPrice(
    id: string,
    patch: { label?: string; price?: number; is_active?: boolean },
  ) {
    setPriceSavingIds((prev) => ({ ...prev, [id]: true }));
    setPricesError("");
    setPricesSuccess("");
    if (pricesSuccessTimer.current !== null) {
      window.clearTimeout(pricesSuccessTimer.current);
      pricesSuccessTimer.current = null;
    }
    try {
      const res = await fetch("/api/admin/prices", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...patch }),
      });
      const data = (await res.json()) as {
        price?: PriceRow;
        error?: string;
      };
      if (!res.ok || !data.price) {
        setPricesError(data.error ?? "Không cập nhật được giá vé.");
        return;
      }
      setPrices((prev) =>
        prev.map((p) => (p.id === id ? (data.price as PriceRow) : p)),
      );
      setPricesSuccess("Đã lưu giá vé ✓");
      pricesSuccessTimer.current = window.setTimeout(() => {
        setPricesSuccess("");
        pricesSuccessTimer.current = null;
      }, 3000);
    } catch (err) {
      console.error("Cập nhật giá vé thất bại:", err);
      setPricesError("Không cập nhật được giá vé. Vui lòng thử lại.");
    } finally {
      setPriceSavingIds((prev) => ({ ...prev, [id]: false }));
    }
  }

  const counts = useMemo(() => {
    const processed = bookings.filter((b) => b.is_processed).length;
    return {
      all: bookings.length,
      processed,
      unprocessed: bookings.length - processed,
    };
  }, [bookings]);

  const filtered = useMemo(() => {
    return bookings.filter((b) => {
      if (statusFilter === "processed" && !b.is_processed) return false;
      if (statusFilter === "unprocessed" && b.is_processed) return false;
      if (dateFilter && b.departure_date !== dateFilter) return false;
      return true;
    });
  }, [bookings, statusFilter, dateFilter]);

  const filterTabs: { id: StatusFilter; label: string; count: number }[] = [
    { id: "all", label: "Tất cả", count: counts.all },
    { id: "unprocessed", label: "Chưa xử lý", count: counts.unprocessed },
    { id: "processed", label: "Đã xử lý", count: counts.processed },
  ];

  const adminTabs: { id: AdminTab; label: string }[] = [
    { id: "bookings", label: "Đơn đặt vé" },
    { id: "prices", label: "Bảng giá vé" },
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-extrabold text-navy sm:text-3xl">
          Quản trị
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Trang nội bộ của nhà xe Trung Thành Limousine — đơn đặt vé và bảng
          giá vé.
        </p>

        {phase === "loading" && (
          <p className="mt-8 text-sm text-slate-600">Đang kiểm tra…</p>
        )}

        {phase === "setup" && (
          <section className="mt-8 max-w-3xl rounded-2xl bg-white p-6 shadow-md ring-1 ring-slate-200 sm:p-8">
            <h2 className="text-lg font-bold text-navy">
              Trang admin chưa được cấu hình
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Để quản lý đơn đặt vé, cần cấu hình Supabase và mật khẩu admin
              trước. Các biến môi trường còn thiếu:
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm font-semibold text-red-700">
              {missing.map((m) => (
                <li key={m}>
                  <code>{m}</code>
                </li>
              ))}
            </ul>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
              <li>
                Tạo một Supabase project mới cho site limousine (không dùng
                chung project của PawCoupons / RooCoupons).
              </li>
              <li>
                Chạy file SQL{" "}
                <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                  trung-thanh-limousine-bookings.sql
                </code>{" "}
                trong Supabase SQL Editor để tạo bảng{" "}
                <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                  bookings
                </code>
                .
              </li>
              <li>
                Vào Vercel → project trung-thanh-limousine → Settings →
                Environment Variables, thêm đủ 4 biến:{" "}
                <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                  NEXT_PUBLIC_SUPABASE_URL
                </code>
                ,{" "}
                <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                  NEXT_PUBLIC_SUPABASE_ANON_KEY
                </code>
                ,{" "}
                <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                  SUPABASE_SERVICE_ROLE_KEY
                </code>
                ,{" "}
                <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                  ADMIN_PASSWORD
                </code>{" "}
                rồi redeploy.
              </li>
            </ol>
            <p className="mt-4 text-sm text-slate-500">
              Trước khi cấu hình xong, form đặt vé trên site vẫn hoạt động
              bình thường (hiện xác nhận cho khách, chưa lưu vào database).
            </p>
          </section>
        )}

        {phase === "login" && (
          <section className="mt-8 max-w-md rounded-2xl bg-white p-6 shadow-md ring-1 ring-slate-200 sm:p-8">
            <h2 className="text-lg font-bold text-navy">
              Đăng nhập quản trị
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Nhập mật khẩu admin (biến môi trường{" "}
              <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">
                ADMIN_PASSWORD
              </code>
              ).
            </p>
            <form onSubmit={handleLogin} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-1.5 block text-sm font-semibold text-slate-700"
                >
                  Mật khẩu
                </label>
                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/40"
                />
              </div>
              {loginError && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700"
                >
                  {loginError}
                </p>
              )}
              <button
                type="submit"
                disabled={loggingIn}
                className="w-full rounded-xl bg-navy px-6 py-3 text-sm font-bold text-white transition hover:bg-navy-700 disabled:cursor-wait disabled:opacity-70"
              >
                {loggingIn ? "Đang đăng nhập…" : "Đăng nhập →"}
              </button>
            </form>
          </section>
        )}

        {phase === "ready" && (
          <>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Mục quản trị"
              >
                {adminTabs.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={adminTab === t.id}
                    onClick={() => setAdminTab(t.id)}
                    className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                      adminTab === t.id
                        ? "bg-navy text-white"
                        : "bg-white text-navy ring-1 ring-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="ml-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleLogout()}
                  className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:bg-slate-50"
                >
                  Đăng xuất
                </button>
              </div>
            </div>

            {adminTab === "prices" && (
            <section className="mt-6 rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200 sm:p-6">
              <h2 className="text-lg font-bold text-navy">Bảng giá vé</h2>
              <p className="mt-1 text-sm text-slate-600">
                Đổi tên hoặc giá tại đây, site tự cập nhật — không cần sửa
                code hay deploy lại. Tắt 1 dòng là loại ghế đó ẩn khỏi form
                đặt vé và bảng giá.
              </p>
              {pricesError && (
                <p
                  role="alert"
                  className="mt-3 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700"
                >
                  {pricesError}
                </p>
              )}
              {pricesSuccess && (
                <p
                  role="status"
                  className="mt-3 rounded-lg bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-700"
                >
                  {pricesSuccess}
                </p>
              )}
              {prices.length === 0 ? (
                <p className="mt-4 text-sm text-slate-600">
                  Chưa có dòng giá nào. Chạy file SQL để tạo bảng
                  ticket_prices và seed 4 dòng giá.
                </p>
              ) : (
                <ul className="mt-4 space-y-3">
                  {prices.map((p) => (
                    <li
                      key={p.id}
                      className="flex flex-col gap-2 rounded-xl bg-slate-50 p-3 sm:flex-row sm:items-center"
                    >
                      <span className="w-fit shrink-0 rounded-full bg-navy px-3 py-1 text-xs font-bold text-white">
                        {p.kind === "whole_car" ? "Thuê cả xe" : "Ghế"}
                      </span>
                      <input
                        type="text"
                        aria-label={`Tên loại ${p.label}`}
                        value={priceDrafts[p.id]?.label ?? p.label}
                        onChange={(e) =>
                          setPriceDrafts((prev) => ({
                            ...prev,
                            [p.id]: {
                              label: e.target.value,
                              price:
                                prev[p.id]?.price ?? String(p.price),
                            },
                          }))
                        }
                        className="w-full flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/40"
                      />
                      <span className="flex items-center gap-1.5">
                        <input
                          type="number"
                          inputMode="numeric"
                          min={0}
                          step={1000}
                          aria-label={`Giá ${p.label}`}
                          value={priceDrafts[p.id]?.price ?? String(p.price)}
                          onChange={(e) =>
                            setPriceDrafts((prev) => ({
                              ...prev,
                              [p.id]: {
                                label:
                                  prev[p.id]?.label ?? p.label,
                                price: e.target.value,
                              },
                            }))
                          }
                          className="w-36 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-navy outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/40"
                        />
                        <span className="text-sm font-semibold text-slate-500">
                          đ
                        </span>
                      </span>
                      <label className="flex shrink-0 cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700">
                        <input
                          type="checkbox"
                          checked={p.is_active}
                          disabled={Boolean(priceSavingIds[p.id])}
                          onChange={(e) =>
                            void patchPrice(p.id, {
                              is_active: e.target.checked,
                            })
                          }
                          className="h-5 w-5 accent-emerald-600"
                        />
                        Đang bán
                      </label>
                      <button
                        type="button"
                        disabled={Boolean(priceSavingIds[p.id])}
                        onClick={() => {
                          const draft = priceDrafts[p.id];
                          const price = Number(draft?.price);
                          if (
                            !draft ||
                            !draft.label.trim() ||
                            !Number.isInteger(price) ||
                            price <= 0
                          ) {
                            setPricesError(
                              "Tên và giá tiền chưa hợp lệ (giá phải là số nguyên dương).",
                            );
                            return;
                          }
                          void patchPrice(p.id, {
                            label: draft.label.trim(),
                            price,
                          });
                        }}
                        className="shrink-0 rounded-full bg-navy px-4 py-2 text-sm font-bold text-white transition hover:bg-navy-700 disabled:cursor-wait disabled:opacity-70"
                      >
                        {priceSavingIds[p.id] ? "Đang lưu…" : "Lưu giá"}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
            )}

            {adminTab === "bookings" && (
              <>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <div className="flex flex-wrap gap-2">
                    {filterTabs.map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setStatusFilter(tab.id)}
                        aria-pressed={statusFilter === tab.id}
                        className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                          statusFilter === tab.id
                            ? "bg-navy text-white"
                            : "bg-white text-navy ring-1 ring-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        {tab.label} ({tab.count})
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <label
                      htmlFor="filter-date"
                      className="text-sm font-semibold text-slate-700"
                    >
                      Ngày đi:
                    </label>
                    <input
                      id="filter-date"
                      type="date"
                      value={dateFilter}
                      onChange={(e) => setDateFilter(e.target.value)}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/40"
                    />
                    {dateFilter && (
                      <button
                        type="button"
                        onClick={() => setDateFilter("")}
                        className="rounded-full border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-navy transition hover:bg-slate-50"
                      >
                        ✕ Xóa lọc
                      </button>
                    )}
                  </div>
                  <div className="ml-auto flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void loadBookings()}
                      disabled={loadingList}
                      className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:bg-slate-50 disabled:opacity-60"
                    >
                      ↻ Tải lại
                    </button>
                  </div>
                </div>

            {listError && (
              <p
                role="alert"
                className="mt-4 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700"
              >
                {listError}
              </p>
            )}

            {loadingList ? (
              <p className="mt-8 text-sm text-slate-600">
                Đang tải danh sách đơn…
              </p>
            ) : filtered.length === 0 ? (
              <p className="mt-8 rounded-2xl bg-white p-6 text-sm text-slate-600 shadow-md ring-1 ring-slate-200">
                {bookings.length === 0
                  ? "Chưa có đơn đặt vé nào."
                  : "Không có đơn nào khớp bộ lọc hiện tại."}
              </p>
            ) : (
              <ul className="mt-6 space-y-4">
                {filtered.map((b) => (
                  <li
                    key={b.id}
                    className="rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200 sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-navy">
                          Mã đơn:{" "}
                          <span className="rounded bg-navy px-2 py-0.5 text-white">
                            {b.id.slice(0, 8).toUpperCase()}
                          </span>
                        </p>
                        <p className="mt-1 text-sm text-slate-700">
                          {routeName(b.route)} ·{" "}
                          {formatDate(b.departure_date)} · {b.departure_time}
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          b.is_processed
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {b.is_processed ? "Đã xử lý" : "Chưa xử lý"}
                        {b.status !== "pending" ? ` · ${b.status}` : ""}
                      </span>
                    </div>

                    <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm text-slate-700 sm:grid-cols-2">
                      <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
                        <dt className="font-semibold text-slate-500">Ghế</dt>
                        <dd>
                          {SEAT_LABELS[b.seat_type] ?? b.seat_type}
                          {b.seat_type !== "whole" ? ` × ${b.seats} ghế` : ""}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
                        <dt className="font-semibold text-slate-500">
                          Tổng tiền
                        </dt>
                        <dd className="font-bold text-navy">
                          {formatVnd(b.total_price)}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
                        <dt className="font-semibold text-slate-500">
                          Khách hàng
                        </dt>
                        <dd>{b.customer_name}</dd>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
                        <dt className="font-semibold text-slate-500">
                          Số điện thoại
                        </dt>
                        <dd>
                          <a
                            href={`tel:${b.phone}`}
                            className="font-bold text-navy underline"
                          >
                            {b.phone}
                          </a>
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-slate-100 pb-2 sm:col-span-2">
                        <dt className="font-semibold text-slate-500">
                          Đặt lúc
                        </dt>
                        <dd>{formatDateTime(b.created_at)}</dd>
                      </div>
                    </dl>

                    <div className="mt-4">
                      <label
                        htmlFor={`note-${b.id}`}
                        className="mb-1.5 block text-sm font-semibold text-slate-700"
                      >
                        Ghi chú admin
                      </label>
                      <div className="flex flex-col gap-2 sm:flex-row">
                        <input
                          id={`note-${b.id}`}
                          type="text"
                          placeholder="Ví dụ: đã gọi khách, hẹn đón 06:45…"
                          value={noteDrafts[b.id] ?? ""}
                          onChange={(e) =>
                            setNoteDrafts((prev) => ({
                              ...prev,
                              [b.id]: e.target.value,
                            }))
                          }
                          className="w-full flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/40"
                        />
                        <button
                          type="button"
                          disabled={Boolean(savingIds[b.id])}
                          onClick={() =>
                            void patchBooking(b.id, {
                              admin_note: noteDrafts[b.id] ?? "",
                            })
                          }
                          className="shrink-0 rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white transition hover:bg-navy-700 disabled:cursor-wait disabled:opacity-70"
                        >
                          {savingIds[b.id] ? "Đang lưu…" : "Lưu ghi chú"}
                        </button>
                      </div>
                    </div>

                    <label className="mt-4 flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700">
                      <input
                        type="checkbox"
                        checked={b.is_processed}
                        disabled={Boolean(savingIds[b.id])}
                        onChange={(e) =>
                          void patchBooking(b.id, {
                            is_processed: e.target.checked,
                          })
                        }
                        className="h-5 w-5 accent-emerald-600"
                      />
                      Đã xử lý (tổng đài đã gọi khách)
                    </label>
                  </li>
                ))}
              </ul>
            )}
              </>
            )}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
