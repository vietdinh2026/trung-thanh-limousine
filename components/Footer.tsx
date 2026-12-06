import { COMPANY_NAME, EMAIL, HOTLINES, WEBSITE, WORKING_HOURS } from "@/lib/data";

export default function Footer() {
  return (
    <footer id="lien-he" className="scroll-mt-20 bg-navy-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="text-lg font-bold">
            TRUNG THÀNH <span className="text-gold-light">LIMOUSINE</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-white/70">
            {COMPANY_NAME} — chuyên vận chuyển hành khách tuyến Hà Nội ⇔ Hạ
            Long ⇔ Vân Đồn và Nội Bài ⇔ Hạ Long ⇔ Vân Đồn bằng xe DCAR Solati
            Limousine 9 chỗ.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-gold-light">
            Liên hệ đặt vé
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-white/85">
            {HOTLINES.map((h) => (
              <li key={h.number}>
                {h.label}:{" "}
                <a
                  href={`tel:${h.tel}`}
                  className="font-bold text-white hover:text-gold-light"
                >
                  {h.number}
                </a>
              </li>
            ))}
            <li>
              Email:{" "}
              <a
                href={`mailto:${EMAIL}`}
                className="font-bold text-white hover:text-gold-light"
              >
                {EMAIL}
              </a>
            </li>
            <li>
              Website:{" "}
              <a
                href="https://trungthanhlimousine.vn"
                className="font-bold text-white hover:text-gold-light"
              >
                {WEBSITE}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-gold-light">
            Tuyến xe
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-white/85">
            <li>Trung Thành Limousine tuyến Hà Nội ⇔ Hạ Long ⇔ Vân Đồn</li>
            <li>Trung Thành Limousine tuyến Nội Bài ⇔ Hạ Long ⇔ Vân Đồn</li>
            <li>Hoạt động từ {WORKING_HOURS}</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-gold-light">
            Đặt vé nhanh
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-white/70">
            Xe chạy 10 chuyến cố định mỗi ngày, từ 03:00 đến 19:00. Đặt vé
            online để tổng đài gọi lại xác nhận sau 1-5 phút.
          </p>
          <a
            href="/dat-ve"
            className="mt-4 inline-block rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-navy transition hover:bg-gold-light"
          >
            Đặt vé ngay →
          </a>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © 2026 Trung Thành Limousine – {WEBSITE}. Bảo lưu mọi quyền. ·{" "}
        <a href="/admin" className="hover:text-white">
          Quản trị
        </a>
      </div>
    </footer>
  );
}
