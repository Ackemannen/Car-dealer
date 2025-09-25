import CarList from "../components/CarList";

const Cars = () => {
  return (
    <div className="p-6 py-6 md:px-12 lg:px-24 mt-30 min-h-screen">
      <h1 className="text-2xl md:!text-4xl font-semibold mb-4">
        Available Cars
      </h1>
      <p className="text-gray-700 mb-6">Browse our selection of cars</p>
      <CarList />
    </div>
  );
};

export default Cars;
