import { SearchIcon } from "lucide-react";
import heroImg from "../assets/img/heroImg.jpg";
import { useEffect, useRef, useState } from "react";

interface Props {
  handleSearch: (searchTerm: string) => void;
}

const Hero = ({ handleSearch }: Props) => {
  const [isSearching, setIsSearching] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setIsSearching(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div>
      <img
        src={heroImg}
        alt="Hero image"
        className="w-full h-screen object-cover absolute top-0 left-0 -z-10"
      />
      <div className="h-screen w-full flex flex-col justify-center items-center gap-12 text-white">
        <div className="w-3/4 md:w-1/2 lg:w-1/3 text-center bg-black opacity-85 p-6 pb-10 rounded-2xl">
          <h1 className="text-4xl md:!text-6xl font-bold mb-4">
            Welcome to CarDealer
          </h1>
          <div
            ref={searchContainerRef}
            className="text-black relative flex items-center"
          >
            <input
              type="text"
              placeholder="Search for a car..."
              className={`p-3 !text-lg bg-white w-full pl-4 focus:outline-none pr-8 md:pr-12 ${
                isSearching ? "rounded-b-none rounded-t-2xl" : "rounded-full"
              }`}
              onFocus={() => setIsSearching(true)}
              onChange={(e) => handleSearch(e.target.value)}
            />
            <SearchIcon className="text-black right-4 absolute cursor-pointer" />

            {/* Search results dropdown */}
            {isSearching && (
              <div className="absolute top-full left-0 w-full bg-white rounded-b-2xl shadow-lg z-50 min-h-[400px] overflow-y-auto">
                <div className="p-4">
                  {/* Add your search results content here */}
                  <p>Search results will appear here...</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-24">
          <button className="bg-green-400 !text-xl text-black font-semibold py-2 px-4 md:py-3 md:px-6 rounded-md md:rounded-2xl cursor-pointer hover:bg-green-500 hover:scale-105 transition-all duration-300">
            View Cars
          </button>
          <button className="bg-gray-800 !text-xl text-white font-semibold py-2 px-4 md:py-3 md:px-6 rounded-md md:rounded-2xl cursor-pointer hover:bg-gray-700 hover:scale-105 transition-all duration-300">
            About Us
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
