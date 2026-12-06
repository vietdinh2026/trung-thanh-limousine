import Image from "next/image";
import {
  PRICE_BACK_SEAT,
  PRICE_FRONT_SEAT,
  PRICE_MIDDLE_SEAT,
  PRICE_WHOLE_CAR,
  ROUTES,
  formatVnd,
} from "@/lib/data";

export default function Routes() {
  return (
    <section id="tuyen-xe" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-8 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-gold-dark">
          Tuyến đường nổi bật
        </p>
        <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">
          Hai tuyến Limousine chạy mỗi ngày
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
          Xe DCAR Solati Limousine 9 chỗ bản thượng đỉnh, 10 chuyến cố định
          mỗi ngày, từ 03:00 đến 19:00.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {ROUTES.map((route) => (
          <article
            key={route.id}
            className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-200 transition hover:shadow-xl"
          >
            <div className="relative h-48 w-full sm:h-56">
              <Image
                src={route.image}
                alt={route.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <span className="absolute left-3 top-3 rounded-full bg-navy/90 px-3 py-1 text-xs font-bold text-white">
                {route.from} → {route.to}
              </span>
            </div>

            <div className="p-5 sm:p-6">
              <h3 className="text-lg font-bold text-navy sm:text-xl">
                Đặt vé Limousine {route.name}
              </h3>

              <dl className="mt-4 space-y-2.5 text-sm text-slate-700">
                <div className="flex gap-2">
                  <dt className="w-32 shrink-0 font-semibold text-slate-500">
                    Giờ khởi hành
                  </dt>
                  <dd>{route.frequency}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-32 shrink-0 font-semibold text-slate-500">
                    Khoảng cách
                  </dt>
                  <dd>{route.distance}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-32 shrink-0 font-semibold text-slate-500">
                    Loại xe
                  </dt>
                  <dd>Limousine 9 chỗ bản thượng đỉnh</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-32 shrink-0 font-semibold text-slate-500">
                    Thời gian
                  </dt>
                  <dd>{route.duration}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-32 shrink-0 font-semibold text-slate-500">
                    Đón trả
                  </dt>
                  <dd>{route.pickup}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-32 shrink-0 font-semibold text-slate-500">
                    Lộ trình
                  </dt>
                  <dd>{route.path}</dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <div>
                  <p className="text-sm text-slate-500">
                    Ghế đầu{" "}
                    <strong className="text-base text-navy">
                      {formatVnd(PRICE_FRONT_SEAT)}
                    </strong>
                    {" · "}Ghế cuối{" "}
                    <strong className="text-base text-navy">
                      {formatVnd(PRICE_BACK_SEAT)}
                    </strong>
                  </p>
                  <p className="text-sm text-slate-500">
                    Ghế giữa (VIP){" "}
                    <strong className="text-base text-navy">
                      {formatVnd(PRICE_MIDDLE_SEAT)}
                    </strong>
                    {" · "}Thuê cả xe{" "}
                    <strong className="text-base text-navy">
                      {formatVnd(PRICE_WHOLE_CAR)}
                    </strong>
                  </p>
                </div>
                <a
                  href="#dat-ve"
                  className="rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white transition hover:bg-navy-700"
                >
                  Đặt vé →
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
