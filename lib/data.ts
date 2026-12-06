// Dữ liệu lấy từ site thật trungthanhlimousine.vn và 2 bảng giá/lịch chạy
// mới nhất nhà xe gửi ngày 2026-12-06 (bao-gia.png, lich-chay.png).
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

// Bảng giá theo bảng báo giá mới nhất của nhà xe (bao-gia.png, 2026-12-06)
export const PRICE_FRONT_SEAT = 260000; // Ghế đầu
export const PRICE_BACK_SEAT = 280000; // Ghế cuối
export const PRICE_MIDDLE_SEAT = 300000; // Ghế giữa (VIP)
export const PRICE_WHOLE_CAR = 3000000; // Thuê cả xe

export type SeatTier = {
  id: "front" | "back" | "middle";
  label: string;
  price: number;
};

export const SEAT_TIERS: SeatTier[] = [
  { id: "front", label: "Ghế đầu", price: PRICE_FRONT_SEAT },
  { id: "back", label: "Ghế cuối", price: PRICE_BACK_SEAT },
  { id: "middle", label: "Ghế giữa (VIP)", price: PRICE_MIDDLE_SEAT },
];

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
    name: "Hà Nội → Hạ Long → Vân Đồn",
    shortName: "Hà Nội – Hạ Long – Vân Đồn",
    from: "Hà Nội",
    to: "Vân Đồn",
    distance: "160km – 200km",
    duration: "Khoảng 2,5 đến 3 tiếng",
    frequency: "10 chuyến/ngày, 03:00 – 19:00",
    pickup:
      "Hà Nội: đón/trả tận nơi. Hạ Long & Vân Đồn: đón/trả tận nơi, điểm giới hạn là Cảng Ao Tiên.",
    path: "Hà Nội → Cao tốc 5B Hà Nội – Hải Phòng → Cầu Bạch Đằng → Hạ Long → Vân Đồn",
    image: "/images/route-1.jpg",
    imageAlt: "Xe Limousine Trung Thành tuyến Hà Nội – Hạ Long – Vân Đồn",
  },
  {
    id: "van-don-ha-long-ha-noi",
    name: "Vân Đồn → Hạ Long → Hà Nội",
    shortName: "Vân Đồn – Hạ Long – Hà Nội",
    from: "Vân Đồn",
    to: "Hà Nội",
    distance: "160km – 200km",
    duration: "Khoảng 2,5 đến 3 tiếng",
    frequency: "10 chuyến/ngày, 03:00 – 19:00",
    pickup:
      "Vân Đồn: đón/trả tận nơi, điểm giới hạn là Cảng Ao Tiên. Hạ Long & Hà Nội: đón/trả tận nơi.",
    path: "Vân Đồn → Hạ Long → Cầu Bạch Đằng → Cao tốc 5B Hà Nội – Hải Phòng → Hà Nội",
    image: "/images/route-1.jpg",
    imageAlt: "Xe Limousine Trung Thành tuyến Vân Đồn – Hạ Long – Hà Nội",
  },
  {
    id: "noi-bai-ha-long-van-don",
    name: "Nội Bài → Hạ Long → Vân Đồn",
    shortName: "Nội Bài – Hạ Long – Vân Đồn",
    from: "Nội Bài",
    to: "Vân Đồn",
    distance: "160km – 200km",
    duration: "Khoảng 2,5 đến 3 tiếng",
    frequency: "10 chuyến/ngày, 03:00 – 19:00",
    pickup:
      "Hà Nội: đón/trả tận nơi. Hạ Long & Vân Đồn: đón/trả tận nơi, điểm giới hạn là Cảng Ao Tiên.",
    path: "Nội Bài → Cao tốc 5B Hà Nội – Hải Phòng → Cầu Bạch Đằng → Hạ Long → Vân Đồn",
    image: "/images/route-2.jpg",
    imageAlt: "Xe Limousine Trung Thành tuyến Nội Bài – Hạ Long – Vân Đồn",
  },
  {
    id: "van-don-ha-long-noi-bai",
    name: "Vân Đồn → Hạ Long → Nội Bài",
    shortName: "Vân Đồn – Hạ Long – Nội Bài",
    from: "Vân Đồn",
    to: "Nội Bài",
    distance: "160km – 200km",
    duration: "Khoảng 2,5 đến 3 tiếng",
    frequency: "10 chuyến/ngày, 03:00 – 19:00",
    pickup:
      "Vân Đồn: đón/trả tận nơi, điểm giới hạn là Cảng Ao Tiên. Hạ Long & Nội Bài: đón/trả tận nơi.",
    path: "Vân Đồn → Hạ Long → Cầu Bạch Đằng → Cao tốc 5B Hà Nội – Hải Phòng → Nội Bài",
    image: "/images/route-2.jpg",
    imageAlt: "Xe Limousine Trung Thành tuyến Vân Đồn – Hạ Long – Nội Bài",
  },
];

// Giờ khởi hành: 10 chuyến cố định mỗi ngày theo bảng lịch chạy mới nhất
// của nhà xe (lich-chay.png, 2026-12-06) — KHÔNG còn chạy mỗi giờ.
export const DEPARTURES_MORNING: string[] = [
  "03:00",
  "05:00",
  "07:00",
  "09:00",
  "11:00",
];
export const DEPARTURES_AFTERNOON: string[] = [
  "13:00",
  "15:00",
  "17:00",
  "18:00",
  "19:00",
];
export const DEPARTURE_TIMES: string[] = [
  ...DEPARTURES_MORNING,
  ...DEPARTURES_AFTERNOON,
];

export const BOOKING_NOTICE =
  "Đây chỉ là yêu cầu đặt vé, vé sẽ được tổng đài 19008964 - 0966.896.896 - 02033.756.756 gọi lại để xác nhận sau 1-5 phút!";
