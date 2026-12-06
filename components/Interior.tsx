import Image from "next/image";

/**
 * Ảnh nội thất thật do nhà xe gửi ngày 2026-12-06 (4 ảnh DCAR Solati):
 * interior-1..4.jpg trong public/images/. Ảnh nội thất gốc trên site
 * cũ đã 404 nên không dùng nữa.
 */
const GALLERY = [
  {
    src: "/images/interior-1.jpg",
    alt: "Khoang ghế VIP xe DCAR Solati Limousine Trung Thành với trần đèn sao",
    caption: "Khoang ghế VIP rộng rãi",
  },
  {
    src: "/images/interior-2.jpg",
    alt: "Ghế da cao cấp xe Limousine Trung Thành",
    caption: "Ghế da cao cấp, êm ái",
  },
  {
    src: "/images/interior-3.jpg",
    alt: "Màn hình giải trí và khoang lái xe DCAR Solati Limousine Trung Thành",
    caption: "Màn hình giải trí trên xe",
  },
  {
    src: "/images/interior-4.jpg",
    alt: "Khoang hành khách 9 chỗ xe DCAR Solati Limousine Trung Thành",
    caption: "Khoang hành khách 9 chỗ",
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
            <div className="relative aspect-square w-full overflow-hidden">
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
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-navy p-6 text-white shadow-md sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-gold-light">
            DCAR Solati · Bản thượng đỉnh
          </p>
          <h3 className="mt-2 text-xl font-bold leading-snug">
            Limousine 9 chỗ, chuẩn xe VIP
          </h3>
          <p className="mt-2 text-sm text-white/85">
            Tuyến Hà Nội – Hạ Long – Vân Đồn · Tuyến Nội Bài – Hạ Long – Vân
            Đồn · Đón trả tận nơi
          </p>
        </div>
        <a
          href="#dat-ve"
          className="inline-block shrink-0 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-navy transition hover:bg-gold-light"
        >
          Đặt vé ngay →
        </a>
      </div>
    </section>
  );
}
