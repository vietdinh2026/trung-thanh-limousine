// Dữ liệu lấy từ site thật trungthanhlimousine.vn (xem ngày 2026-12-06).
// Không bịa thêm giá, số điện thoại hay tuyến đường.

export const COMPANY_NAME = "CÔNG TY TNHH VÀ DU LỊCH QUẢNG NINH";
export const BRAND = "Trung Thành Limousine";
export const VEHICLE = "DCAR Solati Limousine 9 chỗ bản thượng đỉnh";

export const HOTLINES = [
  { label: "Tổng đài", number: "19008964", tel: "19008964" },
  { label: "Hotline", number: "0966.896.896", tel: "0966896896" },
  { label: "Số máy bàn", number: "02033.756.756", tel: "02033756756" },
];

export const EMAIL = "trungthanhlimousine@gmail.com";
export const WEBSITE = "trungthanhlimousine.vn";
export const WORKING_HOURS = "04:00 – 22:00 hàng ngày";

export const PRICE_FRONT_SEAT = 260000;
export const PRICE_VIP_SEAT = 300000;

export function formatVnd(n: number): string {
  return n.toLocaleString("vi-VN") + "đ";
}

export type Route = {
  id: string;
  name: string;
  shortName: string;
  from: string;
  to: string;
  distance: string;
  duration: string;
  frequency: string;
  pickup: string;
  path: string;
  image: string;
  imageAlt: string;
};

export const ROUTES: Route[] = [
  {
    id: "ha-noi-ha-long-van-don",
    name: "Hà Nội ⇔ Hạ Long ⇔ Vân Đồn",
    shortName: "Hà Nội – Hạ Long – Vân Đồn",
    from: "Hà Nội",
    to: "Hạ Long – Vân Đồn",
    distance: "160km – 200km",
    duration: "Khoảng 2,5 đến 3 tiếng",
    frequency: "1 tiếng/1 chuyến, từ 4h đến 20h",
    pickup:
      "Hà Nội: đón/trả tận nơi. Hạ Long & Vân Đồn: đón/trả tận nơi, điểm giới hạn là Cảng Ao Tiên.",
    path: "Hà Nội ⇔ Cao tốc 5B Hà Nội – Hải Phòng ⇔ Cầu Bạch Đằng ⇔ Hạ Long ⇔ Vân Đồn",
    image: "/images/route-1.jpg",
    imageAlt: "Xe Limousine Trung Thành tuyến Hà Nội – Hạ Long – Vân Đồn",
  },
  {
    id: "noi-bai-ha-long-van-don",
    name: "Nội Bài ⇔ Hạ Long ⇔ Vân Đồn",
    shortName: "Nội Bài – Hạ Long – Vân Đồn",
    from: "Nội Bài",
    to: "Hạ Long – Vân Đồn",
    distance: "160km – 200km",
    duration: "Khoảng 2,5 đến 3 tiếng",
    frequency: "1 tiếng/1 chuyến, từ 4h đến 20h",
    pickup:
      "Hà Nội: đón/trả tận nơi. Hạ Long & Vân Đồn: đón/trả tận nơi, điểm giới hạn là Cảng Ao Tiên.",
    path: "Hà Nội ⇔ Cao tốc 5B Hà Nội – Hải Phòng ⇔ Cầu Bạch Đằng ⇔ Hạ Long ⇔ Vân Đồn",
    image: "/images/route-2.jpg",
    imageAlt: "Xe Limousine Trung Thành tuyến Nội Bài – Hạ Long – Vân Đồn",
  },
];

// Giờ khởi hành: mỗi giờ 1 chuyến, từ 04:00 đến 20:00
export const DEPARTURE_TIMES: string[] = Array.from({ length: 17 }, (_, i) =>
  String(i + 4).padStart(2, "0") + ":00"
);

export const BOOKING_NOTICE =
  "Đây chỉ là yêu cầu đặt vé, vé sẽ được tổng đài 19008964 - 0966.896.896 - 02033.756.756 gọi lại để xác nhận sau 1-5 phút!";
