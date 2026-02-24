import Image from "next/image";   

export default function Home() {
  return (
    <main className="bg-black min-h-screen text-white">

      <header className="flex justify-between items-center px-10 py-4 border-b border-gray-800">
        <h1 className="text-xl font-semibold">Mercedes-Benz</h1>
        <nav className="space-x-6 text-sm">
          <a href="#">ГЛАВНАЯ</a>
          <a href="#">О КОМПАНИИ</a>
          <a href="#">ВСЕ АВТОМОБИЛИ</a>
          <a href="#">МАГАЗИН</a>
          <a href="#">НОВОСТИ</a>
          <a href="#">КОНТАКТЫ</a>
        </nav>
      </header>

      <div className="max-w-6xl mx-auto py-10">
        
         <div className="mb-16 bg-white text-black">
         
          <div className="relative w-full h-[650px]">
            {/* <img
              src="https://restylingcar.com/wp-content/uploads/2021/01/2012-mercedes-benz-cls-class-cls-63-amg-1.jpg"
              alt="car2"
              fill
              className="object-cover"
            /> */}
          </div> 
          <img src="https://amg-benz.ru/files/categories/mercedes-benz-e-coupe-c238.jpg" />
                                                                                                                                                                                                                                                                                                
       

          <div className="bg-gray-200 p-6">
            <h2 className="text-lg font-semibold mb-2">
              Представлен электрический кроссовер EQE SUV
            </h2>

            <p className="text-sm text-gray-600 mb-2">
              17 Окт 2022 | 👁 297393
            </p>

            <p className="mb-4">
              Вчера поздно вечером Mercedes-Benz представила электрический кроссовер EQE SUV...
            </p>

            <button className="font-medium">Подробнее</button>
          </div>
        </div>


        <div className="mb-16 bg-white text-black">
          <div className="relative w-full h-[450px]">
            {/* <img
              src="https://restylingcar.com/wp-content/uploads/2021/01/2012-mercedes-benz-cls-class-cls-63-amg-1.jpg"
              alt="car2"
              fill
              className="object-cover"
            /> */}
          </div> 
          <img src="https://restylingcar.com/wp-content/uploads/2021/01/2012-mercedes-benz-cls-class-cls-63-amg-1.jpg" alt="" />



          <div className="bg-gray-200 p-6">
            <h2 className="text-lg font-semibold mb-2">
               Mercedes-AMG Track Days
            </h2>

            <p className="text-sm text-gray-600 mb-2">
              11 Фев 2022 | 👁 314435
            </p>

            <p className="mb-4">
              В рамках AMG Performance Tour прошли Track Days...
            </p>

            <button className="font-medium">Подробнее</button>
          </div>
        </div>


       <div className="mb-16 bg-white text-black">
          <div className="relative w-full h-[500px]">
            {/* <img
              src="https://restylingcar.com/wp-content/uploads/2021/01/2012-mercedes-benz-cls-class-cls-63-amg-1.jpg"
              alt="car2"
              fill
              className="object-cover"
            /> */}
          </div> 
          <img src="https://img.mercedes-benz-kiev.com/data/news/181-mercedes-benz-vision-avtr/181-Mercedes-Benz-vision-avtr-1.jpg" />


          <div className="bg-gray-200 p-6">
            <h2 className="text-lg font-semibold mb-2">
              Программа MANUFAKTUR
            </h2>

            <p className="text-sm text-gray-600 mb-2">
              11 Фев 2022 | 👁 316897
            </p>

            <p className="mb-4">
              Программа MANUFAKTUR доступна для автомобилей Mercedes-Maybach...
            </p>    \Я

            <button className="font-medium">Подробнее</button>
          </div>
        </div>

      </div>
    </main>
  );
}
