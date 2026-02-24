// @ts-nocheck
import { IoHomeSharp } from "react-icons/io5";
import { SlArrowRight } from "react-icons/sl";
import { BsFillTelephoneFill } from "react-icons/bs";
import { FaDollarSign } from "react-icons/fa";
import FeaturesGrid from '../components/FeaturesGrid';
import { FaCarCrash } from "react-icons/fa";
import { FaHandshake } from "react-icons/fa";
import { FaCertificate } from "react-icons/fa";
import { FaBuilding } from "react-icons/fa6";
import ServiceCards from "../components/ServiceCards";
import StatsSection from "../components/StatsSection";
import Link from "next/link";
import { MapPin, Phone, Mail, ChevronRight, Home } from "lucide-react";

export default function page() {
  return (
    <div 

    >
      {/* Header breadcrumb */}
      <div className="h-20 "
      style={{
          position: "sticky", height: "250px", display: "flex", alignItems: "center",
          backgroundImage: "linear-gradient(to right, rgba(0,0,0,0.6), rgba(0,0,0,0.4)), url('https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/about1.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
        }}
      >
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <h1 style={{ color: "#fff", fontWeight: "700", fontSize: "26px", letterSpacing: "0.18em", textTransform: "uppercase", margin: 0 }}>
            О КОМПАНИИ 
          </h1>
        </div>
        {/* breadcrumb */}
        <nav style={{ position: "absolute", right: "48px", display: "flex", alignItems: "center", gap: "4px", color: "#ccc", fontSize: "13px" }}>
          <Link href="/" className="flex items-center"><Home size={13} color="#fff" /><span style={{ color: "#fff", marginLeft: "4px" }}>Bosh Sahifa</span></Link>
          <ChevronRight size={13} />
          <span>О КОМПАНИИ </span>
        </nav>
      </div>

      {/* Main black section */}
      <div className="w-full pt-[3500px] bg-black">

        {/* About text */}
        <div>
          <h1 className="text-center relative mt-[-3420px] text-3xl font-semibold">
            Официальный дилер автомобилей Mercedes-Benz в Узбекистане
          </h1>

          <h2 className="ml-30 mt-5 text-center text-[21px]">
            Новый дилерский центр Mercedes-Benz «Автоцентр в Коканде» в 2022 году стал официальным дилером концерна Daimler AG в
            <p className="mr-6">Узбекистане. Наш дилерский центр имеет широкий диапазон услуг и гарантирует высокие стандарты обслуживания для всех</p>
            <p className="mr-22">ценителей культового автомобильного бренда. Благодаря сочетанию технологичности, первоклассных специалистов и</p>
            <p className="mr-95">удобного расположения, Вы сможете лично ощутить преимущества немецкого качества.</p>
          </h2>

          <h1 className="text-center mt-3 font-semibold text-2xl">
            Получайте лучший сервис от официального дилерского центра
          </h1>

          <h2 className="mt-3 text-center ml-30 text-[21px]">
            <p>Официальный дилерский центр имеет в своем распоряжении просторный демонстрационный зал. Стильный и лаконичный</p>
            <p>дизайн подчеркивает атмосферу роскоши и помогает сконцентрироваться на мощных автомобилях Mercedes-Benz. Кроме того,</p>
            <p>«Автоцентр в Коканде» оборудован складом оригинальных запасных частей и авторизованным отделением сервисного</p>
            <p>обслуживания для гарантийного и послегарантийного ремонта.</p>
          </h2>

          <h2 className="mt-3 text-center ml-30 text-[21px]">
            <p>Еще одной особенностью нашего автосалона является высококвалифицированная команда. В работе с клиентами мы</p>
            <p>руководствуемся принципами честности, открытости и ответственности. Все сотрудники, будь то менеджер или автослесарь,</p>
            <p>имеют успешный профессиональный опыт и большой спектр специальных знаний.</p>
          </h2>

          <h2 className="mt-3 text-center ml-30 text-[21px]">
            <p>Благодаря строгому отбору и постоянному обучению, наши специалисты соответствуют высоким стандартам марки Mercedes-</p>
            <p>Benz, что позволяет обеспечить премиальный сервис. В нашем автосалоне в дополнение к превосходному качеству</p>
            <p>автомобилей Вы получите внимательное отношение ко всем Вашим пожеланиям.</p>
          </h2>

          <h2 className="mt-3 text-center ml-30 text-[21px]">
            <p>В официальном дилерском центре Вы можете получить необходимую экспертную консультацию, сконфигурировать</p>
            <p>автомобиль соответственно Вашим личным требованиям, а также, выбрать любую из актуальных моделей для тест-драйва. Для</p>
            <p>комфорта наших гостей и клиентов дилерский центр оборудован удобной мягкой мебелью и доступом к Wi-Fi.</p>
          </h2>
        </div>

        {/* Image */}
        <div className="flex justify-center mt-10">
          <img src="https://mercedes-benz-uzbekistan.uz/wp-content/uploads/2022/02/about3.webp" alt="" />
        </div>

        {/* More text */}
        <div>
          <h2 className="mt-10 text-center ml-30 text-[21px]">
            Также, «Автоцентр в Коканде» предоставляет различные финансовые услуги, такие как кредитование, лизинг и программы
            <p>автострахования. Для всех видов услуг мы гарантируем минимальный срок оформления и подбор оптимальных для Вас</p>
            <p>условий. Кроме того, в нашем автосалоне Вам доступны услуги официального технического обслуживания, включая мойку и</p>
            сервисный центр, а также покупка оригинальных запасных частей и эксклюзивных аксессуаров Mercedes-Benz.
          </h2>

          <h2 className="mt-3 text-center ml-30 text-[21px]">
            Современная станция технического обслуживания оснащена в соответствии с высокими стандартами качества Daimler AG и
            <p>гарантирует клиентам широкий спектр сервисных услуг для автомобилей Mercedes-Benz. Постоянное обновление и</p>
            <p>модернизация оборудования позволяет обеспечивать не только высокое, но и стабильное качество услуг. В результате Вы</p>
            получаете отлично выполненную работу, а мы лояльного клиента.
          </h2>

          <h2 className="mt-3 text-center ml-30 text-[21px]">
            <p>Вы можете доверить нашему салону любые кузовные и покрасочные работы, заказ и регистрацию автомобильных ключей,</p>
            <p>регулировку развала/схождения, замену замков, балансировку шин и разнообразные услуги по ремонту двигателей. При</p>
            <p>выборе любой услуги Вы можете быть абсолютно уверены, что Ваш автомобиль в надежных и профессиональных руках</p>
            специалистов нашего автоцентра.
          </h2>

          <h2 className="mt-3 text-center ml-30 text-[21px]">
            Все работы осуществляются в указанные Вами сроки с использованием исключительно лицензированного оборудования и
            <p>материалов. Таким образом, флагманские технологии позволяют осуществлять комплексный ремонт высокой сложности.</p>
            <p>Официальный дилерский центр «Автоцентр в Коканде» полностью разделяет ценности бренда Mercedes-Benz и стремится к</p>
            безукоризненности, притягательности и надежности.
          </h2>

          <h2 className="mt-3 text-center ml-30 text-[21px]">
            Каждый консультант обладает исчерпывающими знаниями о комплектациях, системах
            <p>безопасности, техническом оснащении автомобилей Mercedes-Benz. Для нас важно сделать процесс выбора автомобиля,</p>
            <p>тест-драйв или сервисное обслуживание максимально комфортным и легким. Мы ценим каждого клиента и не ищем универсальный</p>
            подход. Именно поэтому мы гарантируем индивидуальные решения и сервис высокого уровня!
          </h2>

          {/* Why choose us */}
          <div className="flex flex-col items-center group cursor-pointer mt-20">
            <h2 className="text-center text-[40px]">Почему выбирают нас?</h2>
            <div className="relative h-[6px] w-40">
              <div className="absolute left-0 top-0 h-[2px] w-40 bg-gray-400 transition-all duration-300 group-hover:w-20"></div>
              <div className="absolute left-10 top-[10px] h-[2px] w-20 bg-gray-300 transition-all duration-300 group-hover:w-40 group-hover:left-0"></div>
            </div>
          </div>

          {/* Features & Services */}
          <FeaturesGrid />
          <StatsSection />
          <ServiceCards />
        </div>

      </div>
    </div>
  );
}