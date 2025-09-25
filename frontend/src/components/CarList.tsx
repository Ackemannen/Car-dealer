import { useState } from "react";
import CarCard from "./CarCard";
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
import CarPopup from "./CarPopup";

const CarList = () => {
  const handleSearch = () => {
    console.log(filter);
  };

  const [cars, setCars] = useState([
    {
      id: 1,
      maker: "Volkswagen",
      model: "Golf",
      fuel: "Electric",
      year: "2010",
      mileage: "10000",
      image: car1,
      price: "20,000",
    },
    {
      id: 2,
      maker: "Audi",
      model: "A3",
      fuel: "Gasoline",
      year: "2015",
      mileage: "15000",
      image: car2,
      price: "20,500",
    },
    {
      id: 3,
      maker: "BMW",
      model: "3 Series",
      fuel: "Electric",
      year: "2018",
      mileage: "20000",
      image: car3,
      price: "29,000",
    },
    {
      id: 4,
      maker: "Mercedes-Benz",
      model: "C-Class",
      fuel: "Hybrid",
      year: "2020",
      mileage: "25000",
      image: car4,
      price: "22,000",
    },
    {
      id: 5,
      maker: "Volvo",
      model: "V60",
      fuel: "Gasoline",
      year: "2019",
      mileage: "30000",
      image: car5,
      price: "37,000",
    },
    {
      id: 6,
      maker: "Ford",
      model: "Mustang",
      fuel: "Hybrid",
      year: "2021",
      mileage: "35000",
      image: car6,
      price: "34,000",
    },
    {
      id: 7,
      maker: "Volkswagen",
      model: "Golf",
      fuel: "Gasoline",
      year: "2010",
      mileage: "10000",
      image: car7,
      price: "19,000",
    },
    {
      id: 8,
      maker: "Audi",
      model: "A3",
      fuel: "Gasoline",
      year: "2015",
      mileage: "15000",
      image: car8,
      price: "24,000",
    },
    {
      id: 9,
      maker: "BMW",
      model: "3 Series",
      fuel: "Gasoline",
      year: "2018",
      mileage: "20000",
      image: car9,
      price: "25,000",
    },
    {
      id: 10,
      maker: "Mercedes-Benz",
      model: "C-Class",
      fuel: "Electric",
      year: "2020",
      mileage: "25000",
      image: car10,
      price: "30,000",
    },
  ]);
  const [carWindowOpen, setCarWindowOpen] = useState(false);
  interface Car {
    id: number;
    maker: string;
    model: string;
    fuel: string;
    year: string;
    mileage: string;
    image: string;
    price: string;
  }

  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  const handleCarClick = (car: Car) => {
    setSelectedCar(car);
    setCarWindowOpen(true);
    console.log(car);
  };

  const [filter, setFilter] = useState({
    maker: "All",
    model: "All",
    fuel: "All",
    year: "1950",
    mileage: "0",
  });
  return (
    <div className="flex flex-col">
      {/* Filters */}
      <div className="grid grid-cols-2 md:grid-cols-3">
        <div className="border border-b-0 rounded-tl-lg relative">
          <label
            htmlFor="maker"
            className="absolute top-1 left-3 text-sm text-gray-600"
          >
            Maker
          </label>
          <select
            name="maker"
            id="maker"
            className="w-full h-full relative p-2 pt-6"
            onChange={(e) => setFilter({ ...filter, maker: e.target.value })}
          >
            <option value="All">All</option>
            <option value="Volkswagen">Volkswagen</option>
            <option value="Audi">Audi</option>
            <option value="BMW">BMW</option>
            <option value="Volvo">Volvo</option>
            <option value="Ford">Ford</option>
          </select>
        </div>
        <div className="border-t-1 relative">
          <label
            htmlFor="model"
            className="absolute top-1 left-3 text-sm text-gray-600"
          >
            Model
          </label>
          <select
            name="model"
            id="model"
            className="w-full h-full relative p-2 pt-6"
            onChange={(e) => setFilter({ ...filter, model: e.target.value })}
          >
            <option value="All">All</option>
            <option value="Model1">Model1</option>
            <option value="Model2">Model2</option>
            <option value="Model3">Model3</option>
            <option value="Model4">Model4</option>
            <option value="Model5">Model5</option>
          </select>
        </div>
        <div className="border border-b-0 rounded-tr-lg relative">
          <label
            htmlFor="fuel"
            className="absolute top-1 left-3 text-sm text-gray-600"
          >
            Fuel
          </label>
          <select
            name="fuel"
            id="fuel"
            className="w-full h-full relative p-2 pt-6"
            onChange={(e) => setFilter({ ...filter, fuel: e.target.value })}
          >
            <option value="All">All</option>
            <option value="Gas">Gas</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Electric">Electric</option>
          </select>
        </div>
        <div className="border rounded-bl-lg relative flex justify-center p-2 pt-8">
          <label
            htmlFor="year"
            className="absolute top-1 left-3 text-sm text-gray-600"
          >
            From Year
          </label>
          <p className="absolute top-1 right-3 text-sm text-gray-600">
            {filter.year}
          </p>
          <input
            type="range"
            min={1950}
            max={2025}
            value={filter.year}
            onChange={(e) => setFilter({ ...filter, year: e.target.value })}
            className="w-4/5"
          />
        </div>
        <div className="border-0 border-t-1 border-b-1 relative flex justify-center p-2 pt-8">
          <label
            htmlFor="mileage"
            className="absolute top-1 left-3 text-sm text-gray-600"
          >
            Highest Mileage (km)
          </label>
          <p className="absolute top-1 right-3 text-sm text-gray-600">
            {filter.mileage}
          </p>
          <input
            type="range"
            min={0}
            max={400000}
            value={filter.mileage}
            onChange={(e) => setFilter({ ...filter, mileage: e.target.value })}
            className="w-4/5"
          />
        </div>
        <button
          className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-br-lg cursor-pointer"
          onClick={handleSearch}
        >
          Search
        </button>
      </div>

      {/* List of cars */}
      <p className="mt-10">Cars found: {cars.length}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {cars.map((car) => (
          <CarCard key={car.id} car={car} onClick={() => handleCarClick(car)} />
        ))}
      </div>
      {/* Popup for selected car */}
      {selectedCar && carWindowOpen && (
        <CarPopup car={selectedCar} onClose={() => setCarWindowOpen(false)} />
      )}
    </div>
  );
};

export default CarList;
