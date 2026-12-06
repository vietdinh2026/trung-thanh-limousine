import Image from "next/image";
import BookingForm from "./BookingForm";

/**
 * Hero thấp theo yêu cầu: ảnh banner chỉ cao ~280px trên mobile,
 * ~340px trên tablet và 400px trên desktop, dùng object-cover để
 * không bóp méo tỉ lệ. Form đặt vé được kéo lên chồng một phần
 * lên hero để người dùng thấy ngay mà không cần cuộn nhiều.
 */
export default function Hero() {
  return (
    <section id="trang-chu" className="bg-slate-100">
      <div className="relative h-[280px] overflow-hidden sm:h-[340px] lg:h-[400px]">
        <Image
          src="/images/banner.jpg"
          alt="Trung Thành Limousine VIP Hà Nội – Hạ Long – Vân Đồn"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/85 via-navy-900/55 to-navy-900/10" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-center px-4 sm:px-6 lg:px-8">
          <p className="mb-2 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy sm:text-xs">
            ★ Limousine VIP · 9 chỗ · Bản thượng đỉnh
          </p>
          <h1 className="max-w-2xl text-2xl font-extrabold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
            Trung Thành Limousine
            <span className="block text-gold-light">
              Hà Nội ⇔ Hạ Long ⇔ Vân Đồn
            </span>
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
            Xe DCAR Solati Limousine 9 chỗ, đón trả tận nơi, 10 chuyến cố định
            mỗi ngày từ 03:00 đến 19:00. Giá ghế đầu 260.000đ, ghế giữa (VIP)
            300.000đ.
          </p>
        </div>
      </div>

      {/* Form đặt vé kéo lên chồng lên hero để thấy ngay */}
      <div className="relative z-10 mx-auto -mt-14 max-w-7xl px-4 pb-2 sm:-mt-16 sm:px-6 lg:px-8">
        <BookingForm />
      </div>
    </section>
  );
}
