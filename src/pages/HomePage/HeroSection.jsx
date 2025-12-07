import React from "react";

const HeroSection = () => {
  return (
    <div className="bg-[#000000] flex items-center relative pb-12 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 md:px-12 lg:px-24 w-full relative z-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          {/* left */}
          <div className="w-full flex justify-end relative md:order-2 lg:w-[60%] lg:h-[700px]">
            <img
              src="./images/hero.jpg"
              alt="Golf equipment"
              className="w-full lg:w-full h-auto max-w-full object-contain relative z-10 brightness-95 contrast-130"
            />
          </div>
          {/* right */}
          <div className="text-white space-y-5 w-full lg:w-[40%]">
            <h1 className="text-4xl lg:text-6xl font-medium leading-16">
              More than just a game. It's a lifestyle.
            </h1>
            <p className="md:text-xl text-(--text-white)">
              Whether you're just starting out, have played your whole life or
              you're a Tour pro, your swing is like a fingerprint.
            </p>
            <button className="bg-(--secondary) text-(--text-dark) font-medium px-12 py-4 rounded-md text-sm md:text-xl hover:opacity-90 transition-opacity cursor-pointer">
              Shopping Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
