import Image from "next/image";

/**
 * Ảnh nội thất gốc halong-limousine-1-2.jpg trên site thật đã trả 404
 * nên đã loại bỏ. Gallery dùng các ảnh thật còn tải được (banner + ảnh
 * tuyến) và 1 thẻ thông tin, không để ảnh hỏng.
 */
const GALLERY = [
  {
    src: "/images/banner.jpg",
    alt: "Xe DCAR Solati Limousine 9 chỗ của nhà xe Trung Thành",
    caption: "DCAR Solati Limousine 9 chỗ",
  },
  {
    src: "/images/route-1.jpg",
    alt: "Nội thất xe Limousine Trung Thành tuyến Hà Nội – Hạ Long – Vân Đồn",
    caption: "Khoang hành khách rộng rãi",
  },
  {
    src: "/images/route-2.jpg",
    alt: "Nội thất xe Limousine Trung Thành tuyến Nội Bài – Hạ Long – Vân Đồn",
    caption: "Ghế ngồi thoải mái trên hành trình dài",
  },
];

export default function Interior() {
  return (
    <section id="noi-that" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-8 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-gold-dark">
          Nội thất xe
        </p>
        <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">
          Nội thất xe DCAR Solati Limousine 9 chỗ
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
          Nội thất xe Limousine 9 chỗ DCAR Solati bản thượng đỉnh của nhà xe
          Trung Thành Limousine.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {GALLERY.map((img) => (
          <figure
            key={img.src}
            className="group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-200"
          >
            <div className="relative h-52 w-full overflow-hidden sm:h-60">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition duration-300 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            </div>
            <figcaption className="px-4 py-3 text-sm font-semibold text-navy">
              {img.caption}
            </figcaption>
          </figure>
        ))}

        <div className="flex flex-col justify-center rounded-2xl bg-navy p-6 text-white shadow-md">
          <p className="text-xs font-bold uppercase tracking-widest text-gold-light">
            DCAR Solati · Bản thượng đỉnh
          </p>
          <h3 className="mt-2 text-xl font-bold leading-snug">
            Limousine 9 chỗ, chuẩn xe VIP
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/85">
            <li>✓ 9 ghế ngồi rộng rãi</li>
            <li>✓ Tuyến Hà Nội – Hạ Long – Vân Đồn</li>
            <li>✓ Tuyến Nội Bài – Hạ Long – Vân Đồn</li>
            <li>✓ Đón trả tận nơi</li>
          </ul>
          <a
            href="#dat-ve"
            className="mt-6 inline-block w-fit rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-navy transition hover:bg-gold-light"
          >
            Đặt vé ngay →
          </a>
        </div>
      </div>
    </section>
  );
}
