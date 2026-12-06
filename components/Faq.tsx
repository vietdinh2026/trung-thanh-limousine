"use client";

import { useState } from "react";

// Chỉ trả lời từ thông tin có trên site thật. Chính sách hủy/đổi vé và
// hành lý không được site công bố → hướng khách gọi tổng đài.
const FAQS = [
  {
    q: "Đặt vé như thế nào?",
    a: "Bạn điền form đặt vé ở đầu trang (tuyến đường, ngày đi, giờ khởi hành, số ghế, họ tên, số điện thoại). Đây chỉ là yêu cầu đặt vé — tổng đài 19008964 - 0966.896.896 - 02033.756.756 sẽ gọi lại để xác nhận sau 1-5 phút. Bạn cũng có thể gọi thẳng tổng đài để đặt vé.",
  },
  {
    q: "Xe đón và trả khách ở đâu?",
    a: "Tại Hà Nội, xe đón/trả tận nơi. Tại Hạ Long & Vân Đồn, xe đón/trả tận nơi, điểm giới hạn là Cảng Ao Tiên (Vân Đồn).",
  },
  {
    q: "Xe chạy vào những giờ nào? Đi mất bao lâu?",
    a: "Xe chạy 10 chuyến cố định mỗi ngày: sáng 03:00, 05:00, 07:00, 09:00, 11:00; chiều 13:00, 15:00, 17:00, 18:00, 19:00. Quãng đường 160km – 200km, thời gian di chuyển khoảng 2,5 đến 3 tiếng tùy tuyến và tình hình giao thông.",
  },
  {
    q: "Muốn hủy/đổi vé hoặc mang theo hành lý cồng kềnh thì làm sao?",
    a: "Site hiện không công bố chính sách hủy/đổi vé và hành lý. Vui lòng gọi tổng đài 0966.896.896 hoặc 19008964 để được hỗ trợ trực tiếp.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-slate-100 py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-gold-dark">
            Câu hỏi thường gặp
          </p>
          <h2 className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">
            Giải đáp thắc mắc
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, i) => {
            const open = openIndex === i;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-bold text-navy sm:text-base">
                    {item.q}
                  </span>
                  <span className="shrink-0 text-lg text-gold-dark" aria-hidden>
                    {open ? "−" : "+"}
                  </span>
                </button>
                {open && (
                  <p className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-700">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
