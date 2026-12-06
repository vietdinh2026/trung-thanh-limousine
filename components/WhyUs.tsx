const BENEFITS = [
  {
    icon: "📍",
    title: "Đón trả tận nơi",
    text: "Hà Nội đón/trả tận nơi. Hạ Long & Vân Đồn đón/trả tận nơi, điểm giới hạn là Cảng Ao Tiên.",
  },
  {
    icon: "🚌",
    title: "Xe đời mới",
    text: "Xe Dcar Solati đời mới 2021, dòng Limousine 9 chỗ bản thượng đỉnh, chạy êm trên cao tốc.",
  },
  {
    icon: "⏰",
    title: "Chạy đúng giờ, 10 chuyến/ngày",
    text: "10 chuyến cố định mỗi ngày: sáng 03:00 – 11:00, chiều 13:00 – 19:00. Hành trình khoảng 2,5 đến 3 tiếng.",
  },
  {
    icon: "📞",
    title: "Tổng đài hỗ trợ",
    text: "Tổng đài 19008964 – 0966.896.896 – 02033.756.756, hoạt động từ 04:00 đến 22:00 hàng ngày.",
  },
];

export default function WhyUs() {
  return (
    <section className="bg-navy py-12 text-white sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-gold-light">
            Vì sao chọn chúng tôi
          </p>
          <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
            Trung Thành Limousine – đi lại thảnh thơi
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b) => (
            <div
              key={b.title}
              className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 transition hover:bg-white/10"
            >
              <p className="text-3xl" aria-hidden>
                {b.icon}
              </p>
              <h3 className="mt-3 text-base font-bold text-gold-light">
                {b.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                {b.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
