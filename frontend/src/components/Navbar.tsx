import { MenuIcon } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <div className="flex flex-col">
      <div className="flex justify-between items-center py-1 px-6 md:px-12 lg:px-24 bg-black opacity-100 md:opacity-80 hover:opacity-100 transition-all duration-500 text-white shadow-md fixed w-full top-0 z-10">
        <Link to="/">
          <h1 className="text-2xl md:!text-4xl font-semibold">CarDealer</h1>
        </Link>
        <div>
          <ul className="hidden md:flex items-center gap-6 lg:gap-12 text-lg lg:text-xl mr-8">
            <Link to={"/"}>
              <li
                className="font-semibold cursor-pointer flex flex-col items-center gap-1 group"
                onClick={() => setActiveSection("home")}
              >
                <span>Home</span>
                <span
                  className={`w-0 h-1 bg-green-400 transition-all group-hover:w-full ${
                    activeSection === "home" ? "w-full" : ""
                  }`}
                ></span>
              </li>
            </Link>
            <Link to={"/cars"}>
              <li
                className="font-semibold cursor-pointer flex flex-col items-center gap-1 group"
                onClick={() => setActiveSection("cars")}
              >
                <span>Cars</span>
                <span
                  className={`w-0 h-1 bg-green-400 transition-all group-hover:w-full ${
                    activeSection === "cars" ? "w-full" : ""
                  }`}
                ></span>
              </li>
            </Link>
            <Link to={"/about"}>
              <li
                className="font-semibold cursor-pointer flex flex-col items-center gap-1 group"
                onClick={() => setActiveSection("about")}
              >
                <span>About</span>
                <span
                  className={`w-0 h-1 bg-green-400 transition-all group-hover:w-full ${
                    activeSection === "about" ? "w-full" : ""
                  }`}
                ></span>
              </li>
            </Link>
            <Link to={"/contact"}>
              <li
                className="font-semibold cursor-pointer flex flex-col items-center gap-1 group"
                onClick={() => setActiveSection("contact")}
              >
                <span>Contact</span>
                <span
                  className={`w-0 h-1 bg-green-400 transition-all group-hover:w-full ${
                    activeSection === "contact" ? "w-full" : ""
                  }`}
                ></span>
              </li>
            </Link>
          </ul>
        </div>
        <button className="hidden md:block bg-green-400 !text-lg text-black font-semibold px-4 py-2 rounded-md hover:bg-green-500 transition-colors duration-300 cursor-pointer">
          Contact us
        </button>

        <MenuIcon
          className={`md:hidden size-8 cursor-pointer ${
            isMenuOpen ? "rotate-90" : ""
          } transition-all duration-500`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        />
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden flex flex-col items-center bg-black text-white w-full py-4 gap-6 fixed 
        transition-all duration-500 ease-in-out z-5
        ${isMenuOpen ? "top-[90px] opacity-100" : "-top-[500px] opacity-0"}`}
      >
        <ul className="flex flex-col items-center gap-6 text-lg">
          <li className="cursor-pointer hover:text-green-400 transition-colors">
            Home
          </li>
          <li className="cursor-pointer hover:text-green-400 transition-colors">
            Cars
          </li>
          <li className="cursor-pointer hover:text-green-400 transition-colors">
            About
          </li>
          <li className="cursor-pointer hover:text-green-400 transition-colors">
            Contact
          </li>
        </ul>
        <button className="bg-green-400 text-black font-semibold px-4 py-2 rounded-md hover:bg-green-500 transition-colors duration-300">
          Contact us
        </button>
      </div>
    </div>
  );
};

export default Navbar;
