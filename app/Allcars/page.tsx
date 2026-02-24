import Link from "next/link";
import { Search } from "lucide-react";

export default function CarsPage() {
  const carClasses = [
    { name: "A класс", href: "Allcars/cars/a-class" },
    { name: "B класс", href: "Allcars/cars/b-class" },
    { name: "C класс", href: "Allcars/cars/c-class" },
    { name: "E класс", href: "Allcars/cars/e-class" },
    { name: "G класс", href: "Allcars/cars/g-class" },
    { name: "M класс", href: "Allcars/cars/m-class" },
    { name: "S класс", href: "Allcars/cars/s-class" },
    { name: "V класса", href: "Allcars/cars/v-class" },
  ];

  return (
    <div className="bg-black min-h-screen">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="bg-black border border-gray-700 p-4 mb-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Поиск по сайту"
                  className="w-full bg-white text-black px-4 py-3 pr-10 focus:outline-none"
                />
                <button className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <Search size={20} className="text-gray-600" />
                </button>
              </div>
            </div>

            <div className="bg-black border border-gray-700">
              <h2 className="text-white text-center text-xl font-medium py-4 border-b border-gray-700">
                КАТЕГОРИИ
              </h2>
              <div className="py-2">
                {carClasses.map((car) => (
                  <Link
                    key={car.href}
                    href={car.href}
                    className="block text-white hover:bg-gray-800 px-6 py-4 border-b border-gray-700 transition"
                  >
                    {car.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="flex items-center justify-center min-h-[500px]">
              <h1 className="text-white text-4xl font-bold text-center">
                АВТОМОБИЛЕЙ ЕЩЁ НЕТ!
              </h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}