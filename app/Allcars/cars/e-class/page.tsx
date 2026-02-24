
import Link from "next/link";
import { Search, Home, ChevronRight } from "lucide-react";

export default function EClassPage() {
  const carClasses = [
    { name: "A класс", href: "/cars/a-class" },
    { name: "B класс", href: "/cars/b-class" },
    { name: "C класс", href: "/cars/c-class" },
    { name: "E класс", href: "/cars/e-class" },
    { name: "G класс", href: "/cars/g-class" },
    { name: "M класс", href: "/cars/m-class" },
    { name: "S класс", href: "/cars/s-class" },
    { name: "V класса", href: "/cars/v-class" },
  ];

  return (
    <div className="bg-black min-h-screen">
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center gap-2 text-white mb-8">
          <Link href="/" className="hover:text-gray-300 flex items-center gap-2">
            <Home size={18} />
            Главная
          </Link>
          <ChevronRight size={16} className="text-gray-500" />
          <span className="text-gray-400">Е класс</span>
        </div>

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
                    className={`block hover:bg-gray-800 px-6 py-4 border-b border-gray-700 transition ${
                      car.href === "/cars/e-class"
                        ? "text-white bg-gray-800"
                        : "text-white"
                    }`}
                  >
                    {car.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-3">
            <h1 className="text-white text-4xl font-bold mb-8">Е КЛАСС</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white">
                <div className="aspect-video bg-gray-100 flex items-center justify-center p-4">
                  <img className="img-fluid" src="https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/car-eqs.webp" alt="cars"></img>
                </div>
                <div className="p-4 text-center">
                  <div className="flex justify-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-gray-300"><Link href="https://mercedes-benz-uzbekistan.uz/mercedes-benz-eqs/">★</Link></span>
                    ))}
                  </div>
                  <h3 className="text-lg font-semibold mb-1 border-b-2 border-gray-300 pb-2 inline-block">
                    Е класс
                  </h3>
                  <p className="text-gray-600 mt-3">Mercedes-Benz EQS</p>
                </div>
              </div>

              <div className="bg-white">
                <div className="aspect-video bg-gray-100 flex items-center justify-center p-4">
                  <img className="img-fluid" src="https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/car-eqc.webp" alt="cars"></img>
                </div>
                <div className="p-4 text-center">
                  <div className="flex justify-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-gray-300"><Link href="https://mercedes-benz-uzbekistan.uz/mercedes-benz-eqc/">★</Link></span>
                    ))}
                  </div>
                  <h3 className="text-lg font-semibold mb-1 border-b-2 border-gray-300 pb-2 inline-block">
                    Е класс
                  </h3>
                  <p className="text-gray-600 mt-3">Mercedes-Benz EQC</p>
                </div>
              </div>

              <div className="bg-white">
                <div className="aspect-video bg-gray-100 flex items-center justify-center p-4">
                  <img className="img-fluid" src="https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/car-eqa.webp" alt="cars"></img>
                </div>
                <div className="p-4 text-center">
                  <div className="flex justify-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-gray-300"><Link href="https://mercedes-benz-uzbekistan.uz/mercedes-benz-eqa/">★</Link></span>
                    ))}
                  </div>
                  <h3 className="text-lg font-semibold mb-1 border-b-2 border-gray-300 pb-2 inline-block">
                    Е класс
                  </h3>
                  <p className="text-gray-600 mt-3">Mercedes-Benz EQA</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}