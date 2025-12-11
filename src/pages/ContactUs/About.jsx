import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";

const About = () => {
  return (
    <div className="flex flex-col md:flex-row md:justify-between">
      {/* left */}
      <div className="w-full h-full md:w-1/2">
        <img src="./images/24.jpg" alt="" className="w-full h-full" />
      </div>
      {/* right */}
      <div className="bg-(--image-bg) p-5 space-y-4 md:w-1/2 md:flex md:flex-col md:justify-center lg:p-10">
        <h1 className="font-medium text-3xl lg:text-5xl">About Us</h1>
        <p className="text-sm leading-6 lg:text-base">
          3legant is a gift & decorations store based in HCMC, Vietnam. Est
          since 2019. <br /> Our customer service is always prepared to support
          you 24/7
        </p>
        <button className="font-semibold flex items-center gap-3 border-b-2 border-b-(--text-dark) pb-1 cursor-pointer w-fit">
          Shop Now <FaArrowRightLong />
        </button>
      </div>
    </div>
  );
};

export default About;

