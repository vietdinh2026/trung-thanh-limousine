import Image from "next/image";
import {
  DEPARTURES_AFTERNOON,
  DEPARTURES_MORNING,
  PRICE_BACK_SEAT,
  PRICE_FRONT_SEAT,
  PRICE_MIDDLE_SEAT,
  PRICE_WHOLE_CAR,
  ROUTES,
  formatVnd,
} from "@/lib/data";

export default function Schedule() {
  return (
    <section id="lich-trinh" className="scroll-mt-20 bg-slate-100 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-gold-dark">
            Báo giá & lịch trình xe chạy
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">
            Bảng giá & lịch trình xe chạy hàng ngày
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Nhà xe Trung Thành Limousine chạy 10 chuyến cố định mỗi ngày, từ
            03:00 sáng đến 19:00 tối, tất cả các ngày trong tuần.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Bảng giá */}
          <div className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-200 lg:col-span-3">
            <h3 className="bg-navy px-5 py-3.5 text-base font-bold text-white">
              Bảng báo giá vé
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-slate-500">
                    <th className="px-5 py-3 font-semibold">Tuyến đường</th>
                    <th className="px-5 py-3 font-semibold">Khoảng cách</th>
                    <th className="px-5 py-3 font-semibold">Thời gian</th>
                    <th className="px-5 py-3 font-semibold">Ghế đầu</th>
                    <th className="px-5 py-3 font-semibold">Ghế cuối</th>
                    <th className="px-5 py-3 font-semibold">Ghế giữa (VIP)</th>
                  </tr>
                </thead>
                <tbody>
                  {ROUTES.map((route) => (
                    <tr
                      key={route.id}
                      className="border-b border-slate-100 last:border-0"
                    >
                      <td className="px-5 py-3.5 font-semibold text-navy">
                        {route.name}
                      </td>
                      <td className="px-5 py-3.5">{route.distance}</td>
                      <td className="px-5 py-3.5">{route.duration}</td>
                      <td className="px-5 py-3.5 font-bold text-navy">
                        {formatVnd(PRICE_FRONT_SEAT)}
                      </td>
                      <td className="px-5 py-3.5 font-bold text-navy">
                        {formatVnd(PRICE_BACK_SEAT)}
                      </td>
                      <td className="px-5 py-3.5 font-bold text-gold-dark">
                        {formatVnd(PRICE_MIDDLE_SEAT)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="border-t border-slate-100 bg-gold/10 px-5 py-3 text-sm font-semibold text-navy">
              Thuê cả xe:{" "}
              <span className="font-bold text-gold-dark">
                {formatVnd(PRICE_WHOLE_CAR)}
              </span>{" "}
              /xe (Limousine 9 chỗ)
            </p>
            <p className="px-5 py-3 text-xs leading-relaxed text-slate-500">
              Loại xe: Limousine 9 chỗ bản thượng đỉnh. Đón/trả tận nơi tại Hà
              Nội; Hạ Long &amp; Vân Đồn đón/trả tận nơi, điểm giới hạn là
              Cảng Ao Tiên.
            </p>
          </div>

          {/* Lịch chạy */}
          <div className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-200 lg:col-span-2">
            <h3 className="bg-navy px-5 py-3.5 text-base font-bold text-white">
              Giờ xe chạy mỗi ngày
            </h3>
            <div className="space-y-4 p-5">
              <div>
                <p className="mb-2 text-sm font-bold uppercase tracking-wider text-gold-dark">
                  Sáng
                </p>
                <div className="grid grid-cols-5 gap-2">
                  {DEPARTURES_MORNING.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg bg-slate-100 px-1 py-2 text-center text-sm font-bold text-navy"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 text-sm font-bold uppercase tracking-wider text-gold-dark">
                  Chiều
                </p>
                <div className="grid grid-cols-5 gap-2">
                  {DEPARTURES_AFTERNOON.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg bg-slate-100 px-1 py-2 text-center text-sm font-bold text-navy"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-600">
                10 chuyến cố định/ngày, chuyến đầu{" "}
                <strong>03:00</strong>, chuyến cuối{" "}
                <strong>19:00</strong>. Tổng đài đặt vé:{" "}
                <a href="tel:0966896896" className="font-bold text-navy">
                  0966.896.896
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bảng giá & lịch chạy gốc của nhà xe */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <figure className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-200">
            <Image
              src="/images/bao-gia.png"
              alt="Bảng báo giá nhà xe Trung Thành Limousine"
              width={602}
              height={401}
              className="h-auto w-full object-cover"
            />
            <figcaption className="px-4 py-3 text-center text-sm font-medium text-slate-600">
              Bảng báo giá nhà xe Trung Thành Limousine
            </figcaption>
          </figure>
          <figure className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-200">
            <Image
              src="/images/lich-chay.png"
              alt="Lịch trình xe chạy nhà xe Trung Thành Limousine"
              width={602}
              height={401}
              className="h-auto w-full object-cover"
            />
            <figcaption className="px-4 py-3 text-center text-sm font-medium text-slate-600">
              Lịch trình xe chạy nhà xe Trung Thành Limousine
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
