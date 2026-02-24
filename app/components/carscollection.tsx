const cars = [
  {
    id: 1,
    image:
      "https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/1167f.webp",
    name: "CLA AMG",
  },
  {
    id: 2,
    image:
      "https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/11b7b.webp",
    name: "EQS",
  },
  {
    id: 3,
    image:
      "https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/11a52.webp",
    name: "EQA",
  },
  {
    id: 4,
    image:
      "https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/1ee1.webp",
    name: "EQC",
  },
  {
    id: 5,
    image:
      "https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/116c0.webp",
    name: "GLS AMG",
  },
  {
    id: 6,
    image:
      "https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/1167d.webp",
    name: "GLB AMG",
  },
  {
    id: 7,
    image:
      "https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/116ce.webp",
    name: "GLS Maybach",
  },
  {
    id: 8,
    image:
      "https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/11692.webp",
    name: "GLC AMG",
  },
];

export default function carscollection() {
  return (
    <div>
      <div className="m-auto text-center mt-[100px]">
        <p>Наша галерея</p>
        <h2 className="text-3xl font-bold">Коллекция наших машин</h2>
        <span className="m-auto text-center flex flex-col items-center justify-center mt-[20px]">
          <hr className="w-[150px]" />
          <br />
          <hr className="w-[90px]" />
        </span>
      </div>
      <div>
        <ul className="flex justify-center space-x-4 mt-16">
          {["ВСЕ КЛАССЫ", "A класс", "C класс", "E класс", "G класс"].map(
            (item) => (
              <li
                key={item}
                className="text-sm font-medium cursor-pointer group"
              >
                {item}
                <div className="h-0.5 bg-white w-0 group-hover:w-full transition-all duration-300" />
              </li>
            ),
          )}
        </ul>
      </div>
      <div className="w-full mt-10">
        <div className="grid grid-cols-5 gap-0">
          {cars.slice(0, 5).map((car) => (
            <div
              key={car.id}
              className="aspect-[508/381] overflow-hidden group"
            >
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-5 gap-0">
          {cars.slice(5, 8).map((car) => (
            <div
              key={car.id}
              className="col-span-1 aspect-[508/381] overflow-hidden group"
              style={{ gridColumn: "span 1" }}
            >
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
            </div>
          ))}

          <div className="col-span-2 aspect-[508/381] bg-black" />
        </div>
      </div>
      <div></div>
    </div>
  );
}
