// @ts-nocheck

import { Calendar, Eye, Share2 } from "lucide-react";
import CarsCarousel from "./components/carscorusel";
import Carscollection from "./components/carscollection";
import Features from "./components/Features";
import ServiceCards from "./components/ServiceCards";

const news = [
  {
    id: 1,
    image: "/card-1.jpeg",
    date: "17.Okt.2022",
    views: "298354",
    title: "ПРЕДСТАВЛЕН ЭЛЕКТРИЧЕСКИЙ КРОССОВЕР MERCEDES-BENZ EQE SUV",
    href: "/news/1",
  },
  {
    id: 2,
    image: "/card-2.webp",
    date: "11.Fev.2022",
    views: "315412",
    title: "MERCEDES-AMG TRACK DAYS НА MOSCOW RACEWAY",
    href: "/news/2",
  },
  {
    id: 3,
    image: "/card-3.jpg",
    date: "05.May.2022",
    views: "275412",
    title: "MERCEDES-BENZ ПРЕДСТАВИЛ НОВЫЙ КРОССОВЕР GLC",
    href: "/news/3",
  },    
  {
    id: 4,
    image: "/card-4.jpg",
    date: "20.Jun.2022",
    views: "198745",
    title: "MERCEDES-BENZ ПРЕДСТАВИЛ НОВЫЙ КРОССОВЕР GLC",
    href: "/news/4",
  }
];

export default function Page() {
  return (
    <div className="h-full w-full bg-[black]">
      <div className="carousel w-full h-[40vh] sm:h-[60vh] lg:h-screen">
  <div id="slide1" className="carousel-item relative w-full">
    <img src="/coruselimg-1.jpg" className="w-full h-full object-cover" />
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30">
      <h1 className="text-white text-xl sm:text-2xl lg:text-4xl font-bold tracking-widest mb-6 text-center px-4">
        ВАС ПРИВЕТСТВУЕТ
      </h1>
      <a
        href="#"
        className="bg-black/70 text-white px-5 py-2 sm:px-8 sm:py-3 hover:bg-black transition text-sm sm:text-base"
      >
        Читать далее
      </a>
    </div>
    {/* <div className="absolute  sm:left-5 sm:right-5 flex top-1/2 -translate-y-1/2 justify-between gap-10">
      <a href="#slide2" className="btn btn-circle bg-black/50 border-none relative left-10 text-white btn-sm sm:btn-md">❮</a>
      <a href="#slide2" className="btn btn-circle bg-black/50 border-none text-white btn-sm sm:btn-md">❯</a>
    </div> */}
  </div>

  <div id="slide2" className="carousel-item relative w-full">
    <img src="/carusel.img-2.jpg" className="w-full h-full object-cover" />
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30">
      <h1 className="text-white text-xl sm:text-2xl lg:text-4xl font-bold tracking-widest mb-6 text-center px-4">
        ОФИЦИАЛЬНЫЙ САЙТ MERCEDES
      </h1>
      <a
        href="#"
        className="bg-black/70 text-white px-5 py-2 sm:px-8 sm:py-3 hover:bg-black transition text-sm sm:text-base"
      >
        О КОМПАНИИ
      </a>
    </div>
    {/* <div className="relative  top-1/2 sm:left-5 sm:right-5 top-1/2 flex -translate-y-1/2 justify-between">
      <a href="#slide1" className="btn btn-circle relative left-10 bg-black/50 border-none text-white btn-sm sm:btn-md">❮</a>
      <a href="#slide1" className="btn btn-circle  bg-black/50 border-none text-white btn-sm sm:btn-md">❯</a>
    </div> */}
  </div>
</div>
      <div>
        <div className="m-auto text-center mt-[60px] sm:mt-[80px] lg:mt-[100px] px-4">
  <p>Последние новости</p>
  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold">НЕ ПРОПУСТИТЕ ГОРЯЧИЕ АКЦИИ</h1>
  <span className="m-auto text-center flex flex-col items-center justify-center mt-[20px] gap-2">
    <hr className="w-[150px] border-0 border-t border-white opacity-60" />
    <hr className="w-[90px] border-0 border-t border-white opacity-60" />
  </span>
</div>

<div className="bg-black text-black py-12 px-4">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-[1140px] mx-auto">
    {news.map((item) => (
      <div
        key={item.id}
        className="w-full h-auto md:h-[516px] bg-white overflow-hidden flex flex-col"
      >
        {/* Rasm */}
        <div className="w-full h-[200px] sm:h-[260px] md:h-[315px] overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover hover:scale-105 transition duration-500"
          />
        </div>

        {/* Info qator */}
        <div className="grid w-full h-[72px] text-center grid-cols-3 border-t border-b border-gray-200">
          <div className="flex flex-col items-center justify-center py-3 border-r border-gray-200">
            <Calendar size={16} className="text-gray-500 mb-1" />
            <span className="text-xs text-gray-500">{item.date}</span>
          </div>
          <div className="flex flex-col items-center justify-center py-3 border-r border-gray-200">
            <Eye size={16} className="text-gray-500 mb-1" />
            <span className="text-xs text-gray-500">{item.views}</span>
          </div>
          <div className="flex flex-col items-center justify-center py-3">
            <Share2 size={16} className="text-gray-500 mb-1" />
            <span className="text-xs text-gray-500">...</span>
          </div>
        </div>

        {/* Matn */}
        <div className="w-full px-6 py-4 flex flex-col items-center text-center">
          <h3 className="text-xs font-semibold tracking-wide uppercase mb-3 leading-relaxed">
            {item.title}
          </h3>
          <div className="w-8 h-0.5 bg-gray-400 mb-3" />
          <a
            href={item.href}
            className="text-xs font-medium tracking-widest uppercase hover:text-gray-500 transition"
          >
            Ko'proq
          </a>
        </div>
      </div>
    ))}
  </div>
</div>

<div>
  {/* Header */}
  <div className="m-auto text-center  mt-[60px] sm:mt-[80px] lg:mt-[100px] px-4">
    <p>О компании</p>
    <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold max-w-[800px] mx-auto">
      ПОЛУЧАЙТЕ ЛУЧШИЙ СЕРВИС ОТ ОФИЦИАЛЬНОГО ДИЛЕРСКОГО ЦЕНТРА
    </h1>
    <span className="m-auto text-center flex flex-col items-center justify-center mt-[20px] gap-2">
      <hr className="w-[150px] border-0 border-t border-white opacity-60" />
      <hr className="w-[90px] border-0 border-t border-white opacity-60" />
    </span>
  </div>

  <div>
    {/* Text block */}
    <div className="m-auto w-[1100px] max-w-[1100px] mt-[50px] px-4 xl:px-0 space-y-4">
      <p>
        Официальный дилерский центр имеет в своем распоряжении
        просторный демонстрационный зал. Стильный и лаконичный дизайн
        подчеркивает атмосферу роскоши и помогает сконцентрироваться на
        мощных автомобилях Mercedes-Benz. Кроме того, «Автоцентр в
        Коканде» оборудован складом оригинальных запасных частей и
        авторизованным отделением сервисного обслуживания для
        гарантийного и послегарантийного ремонта.
      </p>
      <p>
        Еще одной особенностью нашего автосалона является
        высококвалифицированная команда. В работе с клиентами мы
        руководствуемся принципами честности, открытости и
        ответственности. Все сотрудники, будь то менеджер или
        автослесарь, имеют успешный профессиональный опыт и большой
        спектр специальных знаний.
      </p>
      <p>
        Благодаря строгому отбору и постоянному обучению, наши
        специалисты соответствуют высоким стандартам марки
        Mercedes-Benz, что позволяет обеспечить премиальный сервис. В
        нашем автосалоне в дополнение к превосходному качеству
        автомобилей вы получите внимательное отношение ко всем Вашим
        пожеланиям.
      </p>
    </div>

    {/* Images + phone */}
    <div className="relative w-full h-[430px] top-[-90px] overflow-hidden hidden lg:block">
      {/* left img */}
      <div className="absolute -left-90 bottom-0 w-[830px] h-[430px]">
        <img
          src="/right-img.jpg"
          alt="Mercedes G-Class"
          className="w-full object-contain"
        />
      </div>

      {/* right img */}
      <div className="absolute -right-93 bottom-0 w-[830px] h-[430px]">
        <img
          src="/left-img.jpg"
          alt="Mercedes C-Class"
          className="w-full object-contain"
        />
      </div>

      {/* Central content */}
      <div className="container mx-auto px-4">
        <div className="max-w-[600px] mx-auto relative top-[150px] text-center text-white">
          <div className="mt-12">
            <p className="text-sm font-semibold tracking-widest text-[20px] font-bold uppercase mb-3">
              ЕСТЬ ВОПРОСЫ? ЗВОНИТЕ ПРЯМО СЕЙЧАС!
            </p>
            <a
              href="tel:+998975553136"
              className="text-3xl font-bold tracking-wider hover:text-gray-300 transition"
            >
              +998 97 555 31 36
            </a>
          </div>
        </div>
      </div>
    </div>

    {/* Mobile: phone CTA */}
    <div className="lg:hidden text-center text-white py-10 px-4">
      <p className="text-sm font-semibold tracking-widest uppercase mb-3">
        ЕСТЬ ВОПРОСЫ? ЗВОНИТЕ ПРЯМО СЕЙЧАС!
      </p>
      <a
        href="tel:+998975553136"
        className="text-2xl font-bold tracking-wider hover:text-gray-300 transition"
      >
        +998 97 555 31 36
      </a>
    </div>
  </div>
</div>   

        <div>

          <div>
            <CarsCarousel />
          </div>
        </div>
        <div>
          <Carscollection />
        </div>
        <div>
          <Features />
        </div>
        <div >
          <ServiceCards /> 
        </div>
      </div>
    </div>
  );
}
