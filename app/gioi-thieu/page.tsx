import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  BOOKING_NOTICE,
  DEPARTURES_AFTERNOON,
  DEPARTURES_MORNING,
  EMAIL,
  HOTLINES,
  PRICE_BACK_SEAT,
  PRICE_FRONT_SEAT,
  PRICE_MIDDLE_SEAT,
  PRICE_WHOLE_CAR,
  WORKING_HOURS,
  formatVnd,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Giới thiệu nhà xe Trung Thành Limousine | Hà Nội – Hạ Long – Vân Đồn",
  description:
    "Giới thiệu nhà xe Trung Thành Limousine tuyến Hà Nội ⇔ Hạ Long ⇔ Vân Đồn và Nội Bài ⇔ Hạ Long ⇔ Vân Đồn. Xe DCAR Solati Limousine 9 chỗ bản thượng đỉnh đời mới 2021, 10 chuyến/ngày từ 03:00 đến 19:00, đón trả tận nơi. Giá ghế đầu 260.000đ, ghế cuối 280.000đ, ghế giữa (VIP) 300.000đ, thuê cả xe 3.000.000đ.",
  keywords: [
    "giới thiệu Trung Thành Limousine",
    "nhà xe Hà Nội Hạ Long",
    "xe limousine Vân Đồn",
    "DCAR Solati Limousine 9 chỗ",
  ],
  openGraph: {
    title:
      "Giới thiệu nhà xe Trung Thành Limousine | Hà Nội – Hạ Long – Vân Đồn",
    description:
      "Xe DCAR Solati Limousine 9 chỗ bản thượng đỉnh đời mới 2021, 10 chuyến/ngày từ 03:00 đến 19:00, đón trả tận nơi. Giá ghế đầu 260.000đ, ghế cuối 280.000đ, ghế giữa (VIP) 300.000đ, thuê cả xe 3.000.000đ.",
    url: "https://trungthanhlimousine.vn/gioi-thieu",
    siteName: "Trung Thành Limousine",
    locale: "vi_VN",
    type: "article",
    images: [
      {
        url: "/images/interior-1.jpg",
        width: 1200,
        height: 1200,
        alt: "Nội thất xe DCAR Solati Limousine 9 chỗ Trung Thành",
      },
    ],
  },
};

export default function GioiThieuPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-gold-dark">
            Giới thiệu nhà xe
          </p>
          <h1 className="mt-2 text-3xl font-extrabold leading-tight text-navy sm:text-4xl">
            Trung Thành Limousine — xe VIP tuyến Hà Nội – Hạ Long – Vân Đồn
          </h1>

          <p className="mt-5 text-base leading-relaxed text-slate-700">
            Trung Thành Limousine là nhà xe chạy tuyến Hà Nội – Hạ Long – Vân
            Đồn và Nội Bài – Hạ Long – Vân Đồn, phục vụ hành khách đi lại giữa
            thủ đô Hà Nội và tỉnh Quảng Ninh bằng xe limousine 9 chỗ. Mỗi ngày
            nhà xe chạy 10 chuyến cố định, từ chuyến sớm nhất lúc 03:00 đến
            chuyến muộn nhất lúc 19:00, đón trả tận nơi để hành khách không
            phải mất thêm thời gian di chuyển ra bến xe.
          </p>

          <h2 className="mt-9 text-xl font-bold text-navy sm:text-2xl">
            Công ty vận hành
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            Xe Limousine Trung Thành được vận hành bởi CÔNG TY TNHH VÀ DU LỊCH
            QUẢNG NINH — đơn vị chuyên vận chuyển hàng hóa siêu tốc, đưa đón
            hành khách tận nơi Vân Đồn – Hạ Long – Hà Nội – Nội Bài và ngược
            lại. Nhà xe định vị dịch vụ của mình là “hàng không mặt đất 5
            sao”: hành khách đặt vé, được đón tận nơi, ngồi xe limousine đời
            mới và trả tận điểm đến.
          </p>

          <h2 className="mt-9 text-xl font-bold text-navy sm:text-2xl">
            Xe DCAR Solati Limousine 9 chỗ bản thượng đỉnh
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            Đội xe của nhà xe là xe Dcar Solati đời mới 2021, dòng DCAR Solati
            Limousine 9 chỗ bản thượng đỉnh. Khoang hành khách rộng rãi với
            ghế da nâu cao cấp, trần xe gắn đèn trang trí và màn hình giải trí
            phục vụ hành khách trong suốt hành trình. Mỗi xe chỉ bố trí 9 ghế
            nên không gian ngồi thoải mái hơn xe khách thông thường, phù hợp cả
            đi công tác, đi du lịch Hạ Long hay về quê Vân Đồn.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <figure className="overflow-hidden rounded-2xl shadow-md ring-1 ring-slate-200">
              <div className="relative aspect-square w-full">
                <Image
                  src="/images/interior-1.jpg"
                  alt="Khoang ghế VIP xe DCAR Solati Limousine Trung Thành với trần đèn sao"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
              <figcaption className="bg-white px-4 py-3 text-sm font-semibold text-navy">
                Khoang ghế VIP rộng rãi
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-2xl shadow-md ring-1 ring-slate-200">
              <div className="relative aspect-square w-full">
                <Image
                  src="/images/interior-3.jpg"
                  alt="Màn hình giải trí và khoang lái xe DCAR Solati Limousine Trung Thành"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
              <figcaption className="bg-white px-4 py-3 text-sm font-semibold text-navy">
                Màn hình giải trí trên xe
              </figcaption>
            </figure>
          </div>

          <h2 className="mt-9 text-xl font-bold text-navy sm:text-2xl">
            Tuyến đường và lịch chạy
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            Tuyến chính của nhà xe là Hà Nội ⇔ Hạ Long ⇔ Vân Đồn, cùng tuyến
            Nội Bài ⇔ Hạ Long ⇔ Vân Đồn phục vụ hành khách bay đến sân bay Nội
            Bài. Lộ trình đi theo Hà Nội ⇔ Cao tốc 5B Hà Nội – Hải Phòng ⇔ Cầu
            Bạch Đằng ⇔ Hạ Long ⇔ Vân Đồn, quãng đường khoảng 160–200km, thời
            gian di chuyển khoảng 2,5 đến 3 tiếng tùy điểm đón trả.
          </p>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            Mỗi ngày xe chạy 10 chuyến cố định: buổi sáng 03:00, 05:00, 07:00,
            09:00, 11:00; buổi chiều 13:00, 15:00, 17:00, 18:00, 19:00. Giờ
            chạy cố định giúp hành khách chủ động sắp xếp lịch trình, đặc biệt
            là những chuyến bay sớm ở Nội Bài hay lịch trình du lịch Hạ Long.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-navy p-5 text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-gold-light">
                Buổi sáng
              </p>
              <p className="mt-2 text-lg font-bold leading-relaxed">
                {DEPARTURES_MORNING.join(" · ")}
              </p>
            </div>
            <div className="rounded-2xl bg-navy p-5 text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-gold-light">
                Buổi chiều
              </p>
              <p className="mt-2 text-lg font-bold leading-relaxed">
                {DEPARTURES_AFTERNOON.join(" · ")}
              </p>
            </div>
          </div>

          <h2 className="mt-9 text-xl font-bold text-navy sm:text-2xl">
            Giá vé
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            Giá vé tính theo vị trí ghế trên xe. Hành khách đi theo nhóm hoặc
            gia đình có thể thuê cả xe với giá trọn gói một chuyến.
          </p>
          <div className="mt-5 overflow-hidden rounded-2xl ring-1 ring-slate-200">
            <table className="w-full text-left text-sm sm:text-base">
              <tbody>
                <tr className="border-b border-slate-100">
                  <td className="px-5 py-3 font-semibold text-slate-700">
                    Ghế đầu
                  </td>
                  <td className="px-5 py-3 text-right font-bold text-navy">
                    {formatVnd(PRICE_FRONT_SEAT)}
                  </td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="px-5 py-3 font-semibold text-slate-700">
                    Ghế cuối
                  </td>
                  <td className="px-5 py-3 text-right font-bold text-navy">
                    {formatVnd(PRICE_BACK_SEAT)}
                  </td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="px-5 py-3 font-semibold text-slate-700">
                    Ghế giữa (VIP)
                  </td>
                  <td className="px-5 py-3 text-right font-bold text-navy">
                    {formatVnd(PRICE_MIDDLE_SEAT)}
                  </td>
                </tr>
                <tr>
                  <td className="px-5 py-3 font-semibold text-slate-700">
                    Thuê cả xe (9 chỗ)
                  </td>
                  <td className="px-5 py-3 text-right font-bold text-navy">
                    {formatVnd(PRICE_WHOLE_CAR)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="mt-9 text-xl font-bold text-navy sm:text-2xl">
            Đón trả tận nơi và tổng đài
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            Tại Hà Nội, nhà xe đón và trả khách tận nơi. Tại Hạ Long và Vân
            Đồn, nhà xe đón trả tận nơi với điểm giới hạn là Cảng Ao Tiên (Vân
            Đồn). Hành khách có thể đặt vé qua tổng đài 19008964, hotline
            0966.896.896 hoặc số máy bàn 02033.756.756. Tổng đài hoạt động từ{" "}
            {WORKING_HOURS} hàng ngày; cần hỗ trợ thêm, hành khách có thể gửi
            email về {EMAIL}.
          </p>

          <h2 className="mt-9 text-xl font-bold text-navy sm:text-2xl">
            Đặt vé như thế nào
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">
            Ngoài gọi điện, hành khách có thể đặt vé ngay trên website này:
            chọn tuyến, ngày đi, giờ khởi hành, loại ghế và số ghế, hệ thống
            sẽ tính tạm tổng tiền. Sau khi gửi yêu cầu, tổng đài sẽ gọi lại để
            xác nhận sau 1-5 phút. Lưu ý: yêu cầu đặt vé trên website chỉ được
            xác nhận sau khi tổng đài gọi lại.
          </p>
          <p className="mt-3 rounded-lg bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800">
            ⚠️ {BOOKING_NOTICE}
          </p>

          <p className="mt-6 text-base leading-relaxed text-slate-700">
            Trung Thành Limousine mong được đồng hành cùng hành khách trên mỗi
            chuyến đi Hà Nội – Hạ Long – Vân Đồn. Đặt vé ngay hôm nay hoặc gọi
            tổng đài để được tư vấn chuyến xe phù hợp.
          </p>

          <div className="mt-8 flex flex-col gap-3 rounded-2xl bg-navy p-6 text-white sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gold-light">
                10 chuyến mỗi ngày · 03:00 – 19:00
              </p>
              <p className="mt-1 text-lg font-bold">
                Đặt vé Limousine Trung Thành
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="/dat-ve"
                className="rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-navy transition hover:bg-gold-light"
              >
                Đặt vé ngay →
              </a>
              <a
                href={`tel:${HOTLINES[1].tel}`}
                className="rounded-full border border-white/40 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                📞 {HOTLINES[1].number}
              </a>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
