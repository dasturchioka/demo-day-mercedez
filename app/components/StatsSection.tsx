import { Car, Handshake, Award, Building2 } from "lucide-react";

const stats = [
  {
    icon: <Car className="w-8 h-8" />,
    label: "ТЕСТ ДРАЙВОВ",
    value: 190,
  },
  {
    icon: <Handshake className="w-8 h-8" />,
    label: "ПРОДАННЫЕ АВТОМОБИЛИ",
    value: 592,
  },
  {
    icon: <Award className="w-8 h-8" />,
    label: "СЕРТИФИКАТОВ",
    value: 6,
  },
  {
    icon: <Building2 className="w-8 h-8" />,
    label: "ОФИСОВ ПО ВСЕМУ МИРУ",
    value: 145,
  },
];

export default function StatsSection() {
  return (
    <section className="bg-black py-8 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-0">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`flex flex-col gap-2 px-8 py-4 ${
              index !== 0 ? "border-l border-gray-700" : ""
            }`}
          >
            <p className="text-white text-xs font-bold tracking-widest uppercase">
              {stat.label}
            </p>
            <div className="flex items-center gap-3 text-white">
              {stat.icon}
              <span className="text-4xl font-bold">{stat.value}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}