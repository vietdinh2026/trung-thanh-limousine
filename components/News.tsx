export default function News() {
  return (
    <section id="tin-tuc" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-8 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-gold-dark">
          Tin tức nổi bật
        </p>
        <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">
          Cập nhật mới nhất từ nhà xe Trung Thành Limousine
        </h2>
      </div>

      <article className="mx-auto max-w-3xl overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-200">
        <div className="border-l-4 border-gold bg-gold/10 px-6 py-4">
          <p className="text-xs font-bold uppercase tracking-widest text-gold-dark">
            Giới thiệu nhà xe
          </p>
        </div>
        <div className="p-6 sm:p-8">
          <h3 className="text-lg font-bold leading-snug text-navy sm:text-xl">
            Xe Limousine Vân Đồn – Hạ Long – Hà Nội
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
            Xe Limousine Trung Thành được thành lập bởi {`CÔNG TY TNHH VÀ DU
            LỊCH QUẢNG NINH`} chuyên vận chuyển hành khách tận nơi Vân Đồn –
            Hạ Long – Hà Nội – Nội Bài và ngược lại, bằng xe Dcar Solati đời
            mới 2021.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
            Tuyến Hà Nội ⇔ Hạ Long ⇔ Vân Đồn và Nội Bài ⇔ Hạ Long ⇔ Vân Đồn,
            xe chạy 1 tiếng/1 chuyến từ 4h đến 20h mỗi ngày.
          </p>
          <button
            type="button"
            className="mt-5 rounded-full border border-navy px-5 py-2 text-sm font-bold text-navy transition hover:bg-navy hover:text-white"
          >
            Đọc thêm →
          </button>
        </div>
      </article>
    </section>
  );
}
