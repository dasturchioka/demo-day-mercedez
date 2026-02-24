"use client";
import Link from "next/link";
import {
  Mail,
  Phone,
  Facebook,
  Youtube,
  Instagram,
  Send,
  Calendar,
  MapPin,
  Menu,
  X,
} from "lucide-react";
import "./globals.css";
import LoadingScreen from "./components/LoadingScreen";
import { useState } from "react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);


  return (
    <html lang="uz">
      <body className="min-h-screen">
        <LoadingScreen>
          {/* Header */}
          <header className="bg-black w-[1905px] m-auto text-white sticky top-0 z-50 ">

            {/* Top Bar - Desktop only */}
            <div className="border-b border-gray-800 hidden lg:block">
              <div className="container mx-auto px-4">
                <div className="flex items-center justify-between w-[1146px] m-auto text-sm">
                  {/* Left side - Contact info */}
                  <div className="flex items-center gap-6">
                    <a
                      href="mailto:info@mercedes-benz-uzbekistan.uz"
                      className="flex items-center gap-2 hover:text-gray-300"
                    >
                      <Mail size={16} />
                      <span className="hidden xl:inline">
                        info@mercedes-benz-uzbekistan.uz
                      </span>
                    </a>
                    <div className="hidden xl:flex items-center gap-2">
                      <Phone size={16} />
                      <span>Пон - Пят 9.00 - 18.00 | Суб 9.00 - 16.00</span>
                    </div>
                  </div>

                  {/* Right side - Phone and social media */}
                  <div className="flex items-center gap-4">
                    <a
                      href="tel:+998900000100"
                      className="flex items-center gap-2 hover:text-gray-300"
                    >
                      <Phone size={16} />
                      <span>+998 90 000 01 00</span>
                    </a>
                    <div className="flex items-center gap-3">
                      <a href="#" className="hover:text-gray-300">
                        <Facebook size={18} />
                      </a>
                      <a
                        href="https://t.me/your_channel"
                        className="hover:text-gray-300"
                      >
                        <Send size={18} />
                      </a>
                      <a href="#" className="hover:text-gray-300">
                        <Instagram size={18} />
                      </a>
                      <a href="#" className="hover:text-gray-300">
                        <Youtube size={18} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Navigation */}
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-between w-[1146px] m-auto py-4">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 md:gap-3">
                  <div className="w-8 h-8 md:w-12 md:h-12 rounded-full bg-black flex items-center justify-center">
                    <img
                      src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Mercedes-Logo.svg/800px-Mercedes-Logo.svg.png"
                      alt="Mercedes-Benz logo"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                  <span className="text-lg md:text-2xl font-light tracking-wider">
                    Mercedes-Benz
                  </span>
                </Link>

                {/* Desktop Navigation Menu */}
                <nav className="hidden lg:flex items-center gap-4 xl:gap-8 text-sm">
                  <Link href="/" className="hover:text-gray-300 transition">
                    ГЛАВНАЯ
                  </Link>
                  <Link
                    href="/about"
                    className="hover:text-gray-300 transition"
                  >
                    О КОМПАНИИ
                  </Link>
            
                  <Link
                    href="/Allcars"
                    className="hover:text-gray-300 transition flex items-center gap-1"
                  >
                    ВСЕ АВТОМОБИЛИ
                    <span className="text-xs">▼</span>
                  </Link>

                  <Link href="/shop" className="hover:text-gray-300 transition">
                    МАГАЗИН
                  </Link>
                  <Link href="/news" className="hover:text-gray-300 transition">
                    НОВОСТИ
                  </Link>
                  <Link
                    href="/Contact"
                    className="hover:text-gray-300 transition"
                  >
                    КОНТАКТЫ
                  </Link>
                </nav>

                {/* Mobile Menu Button */}
                <button
                  className="lg:hidden p-2"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  aria-label="Toggle menu"
                >
                  {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>

              {/* Mobile Navigation Menu */}
              {mobileMenuOpen && (
                <nav className="lg:hidden pb-4 border-t border-gray-800 pt-4">
                  <div className="flex flex-col gap-4 text-sm">
                    <Link
                      href="/"
                      className="hover:text-gray-300 transition py-2"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      ГЛАВНАЯ
                    </Link>
                    <Link
                      href="/about"
                      className="hover:text-gray-300 transition py-2"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      О КОМПАНИИ
                    </Link>
                    <Link
                      href="/Allcars"
                      className="hover:text-gray-300 transition py-2"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      ВСЕ АВТОМОБИЛИ
                    </Link>
                    <Link
                      href="/shop"
                      className="hover:text-gray-300 transition py-2"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      МАГАЗИН
                    </Link>
                    <Link
                      href="/News"
                      className="hover:text-gray-300 transition py-2"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      НОВОСТИ
                    </Link>
                    <Link
                      href="/Contact"
                      className="hover:text-gray-300 transition py-2"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      КОНТАКТЫ
                    </Link>

                    {/* Mobile Contact Info */}
                    <div className="border-t border-gray-800 pt-4 mt-2">
                      <a
                        href="tel:+998900000100"
                        className="flex items-center gap-2 hover:text-gray-300 py-2"
                      >
                        <Phone size={18} />
                        <span>+998 90 000 01 00</span>
                      </a>
                      <a
                        href="mailto:info@mercedes-benz-uzbekistan.uz"
                        className="flex items-center gap-2 hover:text-gray-300 py-2"
                      >
                        <Mail size={18} />
                        <span className="text-xs">
                          info@mercedes-benz-uzbekistan.uz
                        </span>
                      </a>
                    </div>

                    {/* Mobile Social Media */}
                    <div className="flex items-center gap-4 pt-2">
                      <a href="#" className="hover:text-gray-300">
                        <Facebook size={20} />
                      </a>
                      <a href="https://t.me/your_channel" className="hover:text-gray-300">
                        <Send size={20} />
                      </a>
                      <a href="#" className="hover:text-gray-300">
                        <Instagram size={20} />
                      </a>
                      <a href="#" className="hover:text-gray-300">
                        <Youtube size={20} />
                      </a>
                    </div>
                  </div>
                </nav>
              )}
            </div>
          </header>

          {/* Main Content */}
          <main>{children}</main>
<footer
  className="text-white relative"
  style={{
    backgroundImage:
      "url('https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/dvv.webp')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
  {/* Qoraytirgich qatlam */}
  <div className="absolute inset-0 bg-black opacity-90 z-0" />

  {/* Barcha kontent */}
  <div className="relative z-10">
    {/* Social Media Bar */}
    <div className="border-b border-gray-800">
      <div className="container mx-auto px-4 w-[1146px] py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <a
            href="#"
            className="flex items-center justify-between px-4 gap-3 h-[50px] hover:bg-blue-500 hover:text-gray-300 transition"
          >
            <span className="text-sm">FACEBOOK</span>
            <Facebook size={24} className="text-gray-400" />
            
          </a>
          <a
            href="#"
            className="flex items-center justify-between px-4 gap-3 h-[50px] hover:bg-pink-600 hover:text-gray-300 transition"
          >
            <span className="text-sm">INSTAGRAM</span>
            <Instagram size={24} className="text-gray-400" />
            
          </a>
          <a
            href="#"
            className="flex items-center justify-between px-4 gap-3 h-[50px] hover:bg-red-700 hover:text-gray-300 transition"
          >
             <span className="text-sm">YOUTUBE</span>
            <Youtube size={24} className="text-gray-400" />
           
          </a>
          <a
            href="#"
            className="flex items-center justify-between px-4 gap-3 h-[50px] hover:bg-blue-700 hover:text-gray-300 transition"
          >   
            <span className="text-sm">TELEGRAM</span>
            <Send size={24} className="text-gray-400" />
            
          </a>
        </div>
      </div>
    </div>

    {/* Main Footer Content */}
    <div className="container mx-auto px-4 w-[1146px] py-8 md:py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        {/* Company Info */}
        <div>
          <Link href="/" className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-black flex items-center justify-center">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Mercedes-Logo.svg/800px-Mercedes-Logo.svg.png"
                alt="Mercedes-Benz logo"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
            <span className="text-xl md:text-2xl font-light tracking-wider">
              Mercedes-Benz
            </span>
          </Link>
          <p className="text-gray-400 text-sm mb-6 leading-relaxed">
            Новый дилерский центр Mercedes-Benz «Автоцентр в Коканде» в
            2022 году стал официальным дилером концерна Daimler AG в
            Узбекистане.
          </p>
          <div className="space-y-3 text-sm text-gray-400">
            <div className="flex items-start gap-3">
              <MapPin size={18} className="mt-1 flex-shrink-0" />
              <span>Узбекистан, г. Коканд, ул. Туркистон 1А</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={18} className="flex-shrink-0" />
              <a href="tel:+998900000100" className="hover:text-white transition">
                +998 90 000 01 00
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={18} className="flex-shrink-0" />
              <a
                href="mailto:info@mercedes-benz-uzbekistan.uz"
                className="hover:text-white transition break-all"
              >
                info@mercedes-benz-uzbekistan.uz
              </a>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-lg font-medium mb-6 uppercase">
            Категории
            <div className="w-12 h-0.5 bg-blue-600 mt-2"></div>
          </h3>
          <div className="grid grid-cols-2 gap-x-4 md:gap-x-8 gap-y-3 text-sm">
            <Link
              href="/a-class"
              className="text-gray-400 hover:text-white transition flex items-center gap-2"
            >
              <span className="text-gray-600">»</span>A класс
            </Link>
            <Link
              href="/g-class"
              className="text-gray-400 hover:text-white transition flex items-center gap-2"
            >
              <span className="text-gray-600">»</span>G класс
            </Link>
            <Link
              href="/b-class"
              className="text-gray-400 hover:text-white transition flex items-center gap-2"
            >
              <span className="text-gray-600">»</span>B класс
            </Link>
            <Link
              href="/m-class"
              className="text-gray-400 hover:text-white transition flex items-center gap-2"
            >
              <span className="text-gray-600">»</span>M класс
            </Link>
            <Link
              href="/c-class"
              className="text-gray-400 hover:text-white transition flex items-center gap-2"
            >
              <span className="text-gray-600">»</span>C класс
            </Link>
            <Link
              href="/s-class"
              className="text-gray-400 hover:text-white transition flex items-center gap-2"
            >
              <span className="text-gray-600">»</span>S класс
            </Link>
            <Link
              href="/e-class"
              className="text-gray-400 hover:text-white transition flex items-center gap-2"
            >
              <span className="text-gray-600">»</span>E класс
            </Link>
            <Link
              href="/v-class"
              className="text-gray-400 hover:text-white transition flex items-center gap-2"
            >
              <span className="text-gray-600">»</span>V класса
            </Link>
          </div>
        </div>

        {/* News */}
        <div className="md:col-span-2 lg:col-span-1">
          <h3 className="text-lg font-medium mb-6 uppercase">
            Новости
            <div className="w-12 h-0.5 bg-blue-600 mt-2"></div>
          </h3>
          <div className="space-y-6">
            <div>
              <Link
                href="/news/1"
                className="text-sm text-gray-400 hover:text-white transition leading-relaxed block mb-2"
              >
                Программа MANUFAKTUR
              </Link>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Calendar size={14} />
                <span>11.dec.2022</span>
              </div>
            </div>
            <div>
              <Link
                href="/news/2"
                className="text-sm text-gray-400 hover:text-white transition leading-relaxed block mb-2"
              >
                Коллаборация с художником Игнаси Монреаль в честь
                столетия бренда Maybach
              </Link>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Calendar size={14} />
                <span>11.dec.2022</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Copyright Bar */}
    <div className="border-t border-gray-800">
      <div className="container mx-auto w-[1146px] px-4 py-6">
        <div className="flex flex-col w-[1146px] md:flex-row items-center justify-between gap-4 text-sm text-gray-400 text-center md:text-left">
          <p>
            © Copyright 2026 Mercedes Benz Uzbekistan | All rights reserved
          </p>
          <p>
            Developed by company{" "}
            <a href="#" className="text-white hover:text-gray-300 transition">
              Innovations
            </a>
          </p>
        </div>
      </div>
    </div>
  </div>
</footer>

        </LoadingScreen>
      </body>
    </html>
  );
}