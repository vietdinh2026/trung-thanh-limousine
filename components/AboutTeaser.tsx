import Image from "next/image";

/**
 * Teaser giới thiệu nhà xe trên trang chủ — thay cho mục Tin tức cũ
 * (nội dung cũ trùng với bài giới thiệu đầy đủ tại /gioi-thieu).
 */
export default function AboutTeaser() {
  return (
    <section
      id="gioi-thieu"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="grid items-center gap-8 overflow-hidden rounded-2xl bg-navy text-white shadow-md lg:grid-cols-2">
        <div className="relative h-64 w-full sm:h-80 lg:h-full lg:min-h-[320px]">
          <Image
            src="/images/interior-1.jpg"
            alt="Khoang ghế VIP xe DCAR Solati Limousine Trung Thành"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="p-6 sm:p-8 lg:p-10">
          <p className="text-xs font-bold uppercase tracking-widest text-gold-light">
            Giới thiệu nhà xe
          </p>
          <h2 className="mt-2 text-2xl font-extrabold leading-snug sm:text-3xl">
            Trung Thành Limousine — “hàng không mặt đất 5 sao”
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
            Nhà xe Trung Thành chạy tuyến Hà Nội – Hạ Long – Vân Đồn và Nội
            Bài – Hạ Long – Vân Đồn bằng xe Dcar Solati đời mới 2021, dòng
            DCAR Solati Limousine 9 chỗ bản thượng đỉnh. Mỗi ngày 10 chuyến cố
            định, từ 03:00 đến 19:00, đón trả tận nơi.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
            Nhà xe được vận hành bởi CÔNG TY TNHH VÀ DU LỊCH QUẢNG NINH, chuyên
            đưa đón hành khách tận nơi Vân Đồn – Hạ Long – Hà Nội – Nội Bài và
            ngược lại.
          </p>
          <a
            href="/gioi-thieu"
            className="mt-5 inline-block rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-navy transition hover:bg-gold-light"
          >
            Đọc thêm →
          </a>
        </div>
      </div>
    </section>
  );
}
