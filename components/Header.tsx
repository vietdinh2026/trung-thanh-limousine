"use client";

import Image from "next/image";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/#trang-chu", label: "Trang chủ" },
  { href: "/gioi-thieu", label: "Giới thiệu" },
  { href: "/#tuyen-xe", label: "Tuyến xe & Giá vé" },
  { href: "/#lich-trinh", label: "Lịch trình" },
  { href: "/#noi-that", label: "Nội thất xe" },
  { href: "/dat-ve", label: "Đặt vé" },
  { href: "/#lien-he", label: "Liên hệ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-navy text-white shadow-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="/" className="flex items-center gap-2.5">
          <Image
            src="/images/logo.png"
            alt="Logo Trung Thành Limousine"
            width={88}
            height={40}
            priority
            className="h-10 w-auto shrink-0"
          />
          <span className="leading-tight">
            <span className="block text-base font-bold tracking-wide sm:text-lg">
              TRUNG THÀNH <span className="text-gold-light">LIMOUSINE</span>
            </span>
            <span className="block text-[11px] uppercase tracking-widest text-white/70">
              Hà Nội – Hạ Long – Vân Đồn
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-white/85 transition hover:text-gold-light"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:0966896896"
            className="hidden items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-bold text-navy transition hover:bg-gold-light sm:flex"
          >
            <span aria-hidden>📞</span> 0966.896.896
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Mở menu"
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-white/30 text-lg lg:hidden"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-navy-800 px-4 py-3 lg:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-md px-2 py-2.5 text-sm font-medium text-white/90 hover:bg-white/10"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:0966896896"
            className="mt-2 block rounded-md bg-gold px-3 py-2.5 text-center text-sm font-bold text-navy"
          >
            📞 Gọi đặt vé: 0966.896.896
          </a>
        </nav>
      )}
    </header>
  );
}
