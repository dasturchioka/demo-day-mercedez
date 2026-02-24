import React from 'react'

export default function Aboutsection() {
  return (
    <div>
        <div>
  {/* Header */}
  <div className="m-auto text-center mt-[60px] sm:mt-[80px] lg:mt-[100px] px-4">
    <p>О компании</p>
    <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold max-w-[800px] mx-auto">
      ПОЛУЧАЙТЕ ЛУЧШИЙ СЕРВИС ОТ ОФИЦИАЛЬНОГО ДИЛЕРСКОГО ЦЕНТРА
    </h1>
    <span className="m-auto text-center flex flex-col items-center justify-center mt-[20px] gap-2">
      <hr className="w-[150px] border-t border-white" />
      <hr className="w-[90px] border-t border-white" />
    </span>
  </div>

  <div>
    {/* Text block */}
    <div className="mx-auto w-full max-w-[1100px] mt-[50px] px-4 sm:px-8 lg:px-0 space-y-4">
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

    {/* Images + phone block */}
    <div className="relative w-full h-[250px] sm:h-[340px] lg:h-[430px] top-[-90px] overflow-hidden">
      {/* left img — mobileda yashiriladi */}
      <div className="hidden sm:block absolute -left-90 bottom-0 w-[500px] lg:w-[830px] h-[250px] sm:h-[340px] lg:h-[430px]">
        <img
          src="/right-img.jpg"
          alt="Mercedes G-Class"
          className="w-full object-contain"
        />
      </div>

      {/* right img — mobileda yashiriladi */}
      <div className="hidden sm:block absolute -right-93 bottom-0 w-[500px] lg:w-[830px] h-[250px] sm:h-[340px] lg:h-[430px]">
        <img
          src="/left-img.jpg"
          alt="Mercedes C-Class"
          className="w-full object-contain"
        />
      </div>

      {/* Central content */}
      <div className="container mx-auto px-4">
        <div className="max-w-[600px] mx-auto relative top-[80px] sm:top-[120px] lg:top-[150px] text-center text-white">
          <div className="mt-12">
            <p className="text-sm sm:text-base lg:text-[20px] font-bold tracking-widest uppercase mb-3">
              ЕСТЬ ВОПРОСЫ? ЗВОНИТЕ ПРЯМО СЕЙЧАС!
            </p>
            <a
              href="tel:+998975553136"
              className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-wider hover:text-gray-300 transition"
            >
              +998 97 555 31 36
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
    </div>
  )
}
