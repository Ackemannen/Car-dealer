import car1 from "../assets/img/cars/car1.png";
import car2 from "../assets/img/cars/car2.png";
import car3 from "../assets/img/cars/car3.png";
import car4 from "../assets/img/cars/car4.png";
import car5 from "../assets/img/cars/car5.png";
import car6 from "../assets/img/cars/car6.png";
import car7 from "../assets/img/cars/car7.png";
import car8 from "../assets/img/cars/car8.png";
import car9 from "../assets/img/cars/car9.png";
import car10 from "../assets/img/cars/car10.png";
import car11 from "../assets/img/cars/car11.png";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

const Featured = () => {
  const carsData = [
    { id: 1, name: "Car Model 1", image: car1, price: "20,000" },
    { id: 2, name: "Car Model 2", image: car2, price: "25,000" },
    { id: 3, name: "Car Model 3", image: car3, price: "30,000" },
    { id: 4, name: "Car Model 4", image: car4, price: "35,000" },
    { id: 5, name: "Car Model 5", image: car5, price: "40,000" },
    { id: 6, name: "Car Model 6", image: car6, price: "45,000" },
    { id: 7, name: "Car Model 7", image: car7, price: "42,000" },
    { id: 8, name: "Car Model 8", image: car8, price: "33,000" },
    { id: 9, name: "Car Model 9", image: car9, price: "21,000" },
    { id: 10, name: "Car Model 10", image: car10, price: "31,000" },
    { id: 11, name: "Car Model 11", image: car11, price: "44,000" },
  ];

  const scroll = (direction: "left" | "right") => {
    const container = document.querySelector(".cars-container");
    if (container) {
      const scrollAmount = 1000;
      const scrollPosition =
        direction === "left"
          ? container.scrollLeft - scrollAmount
          : container.scrollLeft + scrollAmount;

      container.scrollTo({
        left: scrollPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="p-6 py-6 md:px-12 lg:px-24 mb-10">
      <h1 className="text-2xl md:!text-4xl font-semibold mb-4">
        Featured Cars
      </h1>
      <div className="relative">
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white/90 hover:bg-white rounded-full p-2 shadow-md cursor-pointer"
          aria-label="Scroll left"
        >
          <ChevronLeftIcon />
        </button>
        <div className="flex overflow-auto gap-6 cars-container scroll-smooth no-scrollbar">
          {carsData.map((car) => (
            <div
              key={car.id}
              className="min-w-[200px] md:min-w-[250px] lg:min-w-[300px] flex-shrink-0 border border-gray-400 rounded-lg p-4 shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer group"
            >
              <img
                src={car.image}
                alt={car.name}
                className="mb-2 group-hover:scale-105 transition-transform duration-300"
              />
              <h2 className="text-xl font-semibold group-hover:underline">
                {car.name}
              </h2>
              <p className="text-gray-700">
                <span className="text-black font-semibold">$</span>
                {car.price}
              </p>
            </div>
          ))}
        </div>
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white/90 hover:bg-white rounded-full p-2 shadow-md cursor-pointer"
          aria-label="Scroll right"
        >
          <ChevronRightIcon />
        </button>
      </div>
    </div>
  );
};

export default Featured;
