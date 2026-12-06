import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingForm from "@/components/BookingForm";
import {
  DEPARTURES_AFTERNOON,
  DEPARTURES_MORNING,
  HOTLINES,
  PRICE_WHOLE_CAR,
  SEAT_TIERS,
  formatVnd,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Đặt vé xe Limousine Trung Thành | Hà Nội – Hạ Long – Vân Đồn",
  description:
    "Đặt vé xe Limousine Trung Thành tuyến Hà Nội ⇔ Hạ Long ⇔ Vân Đồn và Nội Bài ⇔ Hạ Long ⇔ Vân Đồn. Xe DCAR Solati Limousine 9 chỗ, 10 chuyến/ngày từ 03:00 đến 19:00. Giá ghế đầu 260.000đ, ghế cuối 280.000đ, ghế giữa (VIP) 300.000đ, thuê cả xe 3.000.000đ. Tổng đài gọi lại xác nhận sau 1-5 phút.",
  keywords: [
    "đặt vé limousine Hà Nội Hạ Long",
    "đặt vé xe Vân Đồn",
    "Trung Thành Limousine",
    "vé xe Hạ Long Hà Nội",
  ],
  openGraph: {
    title: "Đặt vé xe Limousine Trung Thành | Hà Nội – Hạ Long – Vân Đồn",
    description:
      "Xe DCAR Solati Limousine 9 chỗ, 10 chuyến/ngày từ 03:00 đến 19:00, đón trả tận nơi. Giá ghế đầu 260.000đ, ghế cuối 280.000đ, ghế giữa (VIP) 300.000đ, thuê cả xe 3.000.000đ.",
    url: "https://trungthanhlimousine.vn/dat-ve",
    siteName: "Trung Thành Limousine",
    locale: "vi_VN",
    type: "website",
    images: [
      {
        url: "/images/banner.jpg",
        width: 2048,
        height: 1372,
        alt: "Đặt vé xe Limousine Trung Thành Hà Nội – Hạ Long – Vân Đồn",
      },
    ],
  },
};

export default function DatVePage() {
  return (
    <div className="min-h-screen bg-slate-100">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-gold-dark">
            Đặt vé online
          </p>
          <h1 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">
            Đặt vé xe Limousine Trung Thành
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Tuyến Hà Nội ⇔ Hạ Long ⇔ Vân Đồn và Nội Bài ⇔ Hạ Long ⇔ Vân Đồn.
            Gửi yêu cầu đặt vé, tổng đài sẽ gọi lại xác nhận sau 1-5 phút.
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <BookingForm />
        </div>

        <section className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-slate-200">
            <h2 className="text-base font-bold text-navy">
              Lịch chạy 10 chuyến/ngày
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              <strong>Buổi sáng:</strong>{" "}
              {DEPARTURES_MORNING.join(" · ")}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              <strong>Buổi chiều:</strong>{" "}
              {DEPARTURES_AFTERNOON.join(" · ")}
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Tuyến Hà Nội – Hạ Long – Vân Đồn và Nội Bài – Hạ Long – Vân Đồn.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-slate-200">
            <h2 className="text-base font-bold text-navy">Bảng giá vé</h2>
            <dl className="mt-3 space-y-2 text-sm text-slate-700">
              {SEAT_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className="flex justify-between gap-4 border-b border-slate-100 pb-2"
                >
                  <dt className="font-semibold">{tier.label}</dt>
                  <dd className="font-bold text-navy">
                    {formatVnd(tier.price)}
                  </dd>
                </div>
              ))}
              <div className="flex justify-between gap-4">
                <dt className="font-semibold">Thuê cả xe</dt>
                <dd className="font-bold text-navy">
                  {formatVnd(PRICE_WHOLE_CAR)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl bg-navy p-6 text-white shadow-md">
            <h2 className="text-base font-bold">Cần hỗ trợ đặt vé?</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/85">
              Gọi tổng đài để được tư vấn chuyến xe phù hợp. Tổng đài hoạt
              động từ 04:00 đến 22:00 hàng ngày.
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {HOTLINES.map((h) => (
                <li key={h.number}>
                  {h.label}:{" "}
                  <a
                    href={`tel:${h.tel}`}
                    className="font-bold text-gold-light hover:underline"
                  >
                    {h.number}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
