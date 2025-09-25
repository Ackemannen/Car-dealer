interface Props {
  year: string;
  maker: string;
  model: string;
  mileage: string;
  fuel: string;
  price: string;
  image: string;
}

interface CarCardProps {
  car: Props;
  onClick: () => void;
}

const CarCard = ({ car, onClick }: CarCardProps) => {
  return (
    <div
      onClick={onClick}
      className="flex flex-col border border-gray-300 rounded-lg shadow-lg p-2 group cursor-pointer"
    >
      <img
        src={car.image}
        alt={car.model}
        className="w-full group-hover:scale-105 transition-all duration-500"
      />
      <div className="flex flex-col gap-2">
        <h1 className="font-semibold text-2xl md:!text-3xl group-hover:underline">{`${car.year} ${car.maker} ${car.model}`}</h1>
        <p className="text-gray-600 font-semibold">Mileage: {car.mileage}km</p>
        <p className="text-gray-600 font-semibold">Fuel: {car.fuel}</p>
        <div className="flex justify-between">
          <p className="!text-2xl font-bold">${car.price}</p>
          <button className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded cursor-pointer">
            Buy
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
