import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";

const TopNavBar = () => {
  return (
    <div className="bg-(--secondary) py-2">
      <div className="flex items-center justify-center text-xs font-semibold gap-3 md:text-sm">
        {/* Image */}
        <div>
          <img src="./images/Vector.png" alt="" className="w-4 md:w-5" />
        </div>
        <h1>30% off storewide — Limited time! </h1>
        <button className="flex items-center gap-2 border-b cursor-pointer">
          Shop Now <FaArrowRightLong />
        </button>
      </div>
    </div>
  );
};

export default TopNavBar;
