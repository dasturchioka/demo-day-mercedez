"use client";

import { Phone, DollarSign, CheckSquare, User, Truck, Car } from "lucide-react";

const features = [
  {
    icon: Phone,
    title: "Консультация",
    desc: "Наши консультанты помогут вам, выбрать машину вашей мечты",
    cardBg: "bg-white",
    iconColor: "text-black group-hover:text-white",
    titleColor: "text-white group-hover:text-white",
    descColor: "text-black group-hover:text-white",
  },
  {
    icon: DollarSign,
    title: "Цена",
    desc: "Самые низкие цены по всему Узбекистану только у нас",
    cardBg: "bg-white",
    iconColor: "text-black group-hover:text-white",
    titleColor: "text-white  group-hover:text-white",
    descColor: "text-black group-hover:text-white",
  },
  {
    icon: CheckSquare,
    title: "КАЧЕСТВО",
    desc: "Все автомобили проходят тест - драйвы",
    cardBg: "bg-white",
    iconColor: "text-black group-hover:text-white",
    titleColor: "text-white group-hover:text-white",
    descColor: "text-black group-hover:text-white",
  },
  {
    icon: User,
    title: "УВЕРЕННОСТЬ",
    desc: "Вы не ошибитесь выбрав нас",
    cardBg: "bg-white",
    iconColor: "text-black group-hover:text-white",
    titleColor: "text-white group-hover:text-white",
    descColor: "text-black group-hover:text-white",
  },
  {
    icon: Truck,
    title: "ЗАКАЗ",
    desc: "Мы гарантируем краткий срок на заказы",
    cardBg: "bg-white",
    iconColor: "text-black group-hover:text-white",
    titleColor: "text-white group-hover:text-white",
    descColor: "text-black group-hover:text-white",
  },
  {
    icon: Car,
    title: "ДОСТАВКА",
    desc: "Доставка любую точку Узбекистана",
    cardBg: "bg-white",
    iconColor: "text-black group-hover:text-white",
    titleColor: "text-white group-hover:text-white",
    descColor: "text-black group-hover:text-white",
  },
];

export default function FeaturesGrid() {
  return (
    <section className="bg-black py-0.5 mt-[30px]">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div
              key={index}
              className={`group ${feature.cardBg} hover:bg-black transition-colors duration-300 flex flex-col items-center justify-center gap-4 p-12 text-center min-h-52 cursor-pointer`}
            >
              <Icon className={`w-10 h-10 transition-colors duration-300 ${feature.iconColor}`} />

              {feature.title && (
                <p className={`font-bold text-sm tracking-widest uppercase transition-colors duration-300 ${feature.titleColor}`}>
                  {feature.title}
                </p>
              )}

              <p className={`text-sm leading-relaxed transition-colors duration-300 ${feature.descColor}`}>
                {feature.desc}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
