interface Props {
  year: string;
  maker: string;
  model: string;
  mileage: string;
  fuel: string;
  price: string;
  image: string;
}

const CarPopup = ({ car, onClose }: { car: Props; onClose: () => void }) => {
  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };
  return (
    <div
      onClick={handleOverlayClick}
      className="fixed flex items-center justify-center bg-[rgba(0,0,0,0.5)] top-0 left-0 w-full h-full"
    >
      <div className="flex flex-col md:flex-row border border-gray-300 rounded-lg shadow-lg p-2 group cursor-pointer bg-white">
        <img
          src={car.image}
          alt={car.model}
          className="w-full group-hover:scale-105 transition-all duration-500"
        />
        <div className="flex flex-col gap-2">
          <h1 className="font-semibold text-2xl md:!text-3xl group-hover:underline">{`${car.year} ${car.maker} ${car.model}`}</h1>
          <p className="text-gray-600 font-semibold">
            Mileage: {car.mileage}km
          </p>
          <p className="text-gray-600 font-semibold">Fuel: {car.fuel}</p>
          <div className="flex justify-between">
            <p className="!text-2xl font-bold">${car.price}</p>
            <button className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded cursor-pointer">
              Buy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarPopup;
