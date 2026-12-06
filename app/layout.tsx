import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://trungthanhlimousine.vn"),
  title: "Trung Thành Limousine VIP Hà Nội – Hạ Long – Vân Đồn",
  description:
    "Trung Thành Limousine VIP tuyến Hà Nội ⇔ Hạ Long ⇔ Vân Đồn và Nội Bài ⇔ Hạ Long ⇔ Vân Đồn. Xe DCAR Solati Limousine 9 chỗ bản thượng đỉnh, đón trả tận nơi, 10 chuyến/ngày từ 03:00 đến 19:00. Giá ghế đầu 260.000đ, ghế cuối 280.000đ, ghế giữa (VIP) 300.000đ, thuê cả xe 3.000.000đ. Tổng đài: 19008964 – 0966.896.896.",
  keywords: [
    "limousine Hà Nội Hạ Long",
    "xe limousine Vân Đồn",
    "Trung Thành Limousine",
    "xe Hạ Long Hà Nội",
    "limousine Nội Bài Hạ Long",
  ],
  openGraph: {
    title: "Trung Thành Limousine VIP Hà Nội – Hạ Long – Vân Đồn",
    description:
      "Xe DCAR Solati Limousine 9 chỗ bản thượng đỉnh, đón trả tận nơi, 10 chuyến/ngày từ 03:00 đến 19:00. Giá ghế đầu 260.000đ, ghế cuối 280.000đ, ghế giữa (VIP) 300.000đ, thuê cả xe 3.000.000đ.",
    url: "https://trungthanhlimousine.vn",
    siteName: "Trung Thành Limousine",
    locale: "vi_VN",
    type: "website",
    images: [
      {
        url: "/images/banner.jpg",
        width: 2048,
        height: 1372,
        alt: "Trung Thành Limousine VIP Hà Nội – Hạ Long – Vân Đồn",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="antialiased">{children}</body>
    </html>
  );
}
