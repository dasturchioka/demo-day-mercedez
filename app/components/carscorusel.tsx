"use client";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";

const cars = [
  {
    id: 1,
    image: "https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/car-eqs.webp",
    type: "EV",
    speed: "210 км/ч",
    fuel: "Электричество",
    stars: 5,
    class: "E класс",
    name: "Mercedes-Benz EQS",
    href: "https://mercedes-benz-uzbekistan.uz/mercedes-benz-eqs/",
  },
  {
    id: 2,
    image: "https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/car-eqc.webp",
    type: "EE",
    speed: "180 км/ч",
    fuel: "Электричество",
    stars: 4,
    class: "E класс",
    name: "Mercedes-Benz EQC",
    href: "https://mercedes-benz-uzbekistan.uz/mercedes-benz-eqc/",
  },
  {
    id: 3,
    image: "https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/car-eqa.webp",
    type: "EV",
    speed: "160 км/ч",
    fuel: "Электричество",
    stars: 5,
    class: "E класс",
    name: "Mercedes-Benz EQA",
    href: "https://mercedes-benz-uzbekistan.uz/mercedes-benz-eqa/",
  },
  {
    id: 4,
    image: "https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/yj.webp",
    type: "4,0 AT AWD",
    speed: "250 км/ч",
    fuel: "",
    stars: 4,
    class: "G класс",
    name: "Mercedes-Benz GLS Maybach",
    href: "https://mercedes-benz-uzbekistan.uz/mercedes-benz-gls-maybach/",
  },
  {
    id: 5,
    image: "https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/car-gls.webp",
    type: "4,0 AT AWD",
    speed: "250 км/ч",
    fuel: "",
    stars: 4,
    class: "G класс",
    name: "Mercedes-Benz GLS AMG",
    href: "https://mercedes-benz-uzbekistan.uz/mercedes-benz-gls-amg/",
  },
  {
    id: 6,
    image: "https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/hth.webp",
    type: "2,0 AMT AWD",
    speed: "250 км/ч",
    fuel: "",
    stars: 3,
    class: "G класс",
    name: "Mercedes-Benz GLB AMG",
    href: "https://mercedes-benz-uzbekistan.uz/mercedes-benz-glb-amg/",
  },
  {
    id: 7,
    image: "https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/th.webp",
    type: "4,0 AT AWD",
    speed: "280 км/ч",
    fuel: "9,8 / 16,8л",
    stars: 4,
    class: "G класс",
    name: "Mercedes-Benz GLC AMG",
    href: "https://mercedes-benz-uzbekistan.uz/mercedes-benz-glc-amg/",
  },
  {
    id: 8,
    image: "https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/vds.webp",
    type: "2,0 AMT AWD",
    speed: "270 км/ч",
    fuel: "7,1 / 10,5л",
    stars: 1,
    class: "C класс",
    name: "Mercedes-Benz CLA AMG",
    href: "https://mercedes-benz-uzbekistan.uz/mercedes-benz-cla-amg/",
  },
];

function getVisible(width: number): number {
  if (width < 640) return 1;
  if (width < 768) return 2;
  if (width < 1024) return 3;
  return 4;
}

export default function CarsCarousel() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(4);

  useEffect(() => {
    const update = () => setVisible(getVisible(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const prev = () => setCurrent((c) => (c === 0 ? cars.length - visible : c - 1));
  const next = () => setCurrent((c) => (c >= cars.length - visible ? 0 : c + 1));

  const visibleCars = cars.slice(current, current + visible);

  return (
  <div className="m-auto text-center mt-[60px] sm:mt-[80px] lg:mt-[100px] px-4">
  <p className="text-sm sm:text-base">Наши автомобили</p>
  <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold">Машины вашей мечты</h2>
  <span className="m-auto text-center flex flex-col items-center justify-center mt-[20px] gap-2">
    <hr className="w-[100px] sm:w-[150px] border-t border-white" />
    <hr className="w-[60px] sm:w-[90px] border-t border-white" />
  </span>


    <div className="relative px-10 py-6">
      <button
        onClick={prev}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center border-gray-300 hover:bg-gray-100 hover:text-black transition"
      >
        <ChevronLeft size={20} />
      </button>

      {/* inline style ishlatamiz — Tailwind purge muammosi yo'q */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${visible}, minmax(0, 1fr))`,
          gap: "1rem",
        }}
      >
        {visibleCars.map((car) => (
          <div key={car.id} className="text-center border border-gray-200 bg-white">
            <div className="relative overflow-hidden group">
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-[180px] object-cover group-hover:scale-105 transition duration-300"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                <a href={car.href} className="text-white">
                  <Search size={24} />
                </a>
              </div>
            </div>

            <div className="py-2 text-xs text-gray-500 flex justify-center gap-3 border-b border-gray-100 flex-wrap">
              <span>⚙ {car.type}</span>
              <span>🏎 {car.speed}</span>
              {car.fuel && <span>⛽ {car.fuel}</span>}
            </div>

            <div className="py-3 px-2">
              <div className="flex justify-center gap-0.5 mb-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <span key={s} className={s <= car.stars ? "text-orange-400" : "text-gray-300"}>
                    ★
                  </span>
                ))}
              </div>
              <div className="text-sm font-medium text-gray-700 mb-1">{car.class}</div>
              <div className="w-8 h-0.5 bg-gray-300 mx-auto mb-2" />
              <a href={car.href} className="text-xs text-gray-600 hover:text-black transition">
                {car.name}
              </a>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={next}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center hover:text-black hover:bg-gray-100 transition"
      >
        <ChevronRight size={20} />
      </button>
    </div>
    </div>
  );
}