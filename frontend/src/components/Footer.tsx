import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
} from "lucide-react";
import React from "react";

const Footer = () => {
  return (
    <div className="bg-gray-950 p-6 md:p-12 flex flex-col text-white">
      <div className="flex flex-col md:flex-row justify-between mb-6 gap-6">
        <div className="mb-6 md:mb-0 flex flex-col w-1/2">
          <h1 className="text-2xl md:!text-4xl font-semibold">CarDealer</h1>
          <p className="text-sm text-gray-300 w-2/3">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro harum
            error id culpa architecto eius. Rerum exercitationem laboriosam
            omnis sunt, quod expedita nesciunt, placeat nostrum libero ullam
            dolore nam amet.
          </p>
        </div>
        <div className="mb-6 md:mb-0 w-1/4 flex items-center">
          <ul className="flex flex-col gap-2 md:gap-4">
            <li className="font-semibold cursor-pointer hover:text-gray-400">
              Cars
            </li>
            <li className="font-semibold cursor-pointer hover:text-gray-400">
              About Us
            </li>
            <li className="font-semibold cursor-pointer hover:text-gray-400">
              Contact
            </li>
            <li className="font-semibold cursor-pointer hover:text-gray-400">
              Privacy Policy
            </li>
          </ul>
        </div>
        <div className="mb-6 md:mb-0 w-1/4 flex flex-col items-center">
          <p className="text-xl font-semibold mb-2 pr-3">Follow us</p>
          <ul className="flex flex-col gap-4">
            <li className="flex items-center gap-1 hover:text-gray-400 cursor-pointer">
              Facebook <FacebookIcon className="size-5" />
            </li>
            <li className="flex items-center gap-1 hover:text-gray-400 cursor-pointer">
              Twitter <TwitterIcon className="size-5" />
            </li>
            <li className="flex items-center gap-1 hover:text-gray-400 cursor-pointer">
              Instagram <InstagramIcon className="size-5" />
            </li>
            <li className="flex items-center gap-1 hover:text-gray-400 cursor-pointer">
              LinkedIn <LinkedinIcon className="size-5" />
            </li>
          </ul>
        </div>
      </div>
      <p className="text-sm mt-10 text-gray-400">
        &copy; 2023 CarDealer. All rights reserved.
      </p>
    </div>
  );
};

export default Footer;
