import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";

const ShopCollection = () => {
  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-12 lg:px-24">
        <div className="space-y-10">
          {/* Title */}
          <h1 className="font-semibold text-2xl md:text-3xl lg:text-4xl text-(--text-dark)">
            Shop Collection
          </h1>

          {/* Collections Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* 1 */}
            <div className="bg-(--image-bg) p-6 ">
              <div className="h-82 mb-3 lg:h-144">
                <img src="./images/10.png" alt="" className="w-full h-full" />
              </div>
              <h1 className="text-[##121212] font-medium text-2xl mb-1 lg:text-3xl">
                Juniors Set
              </h1>
              <button className="flex items-center gap-2 border-b-2 cursor-pointer font-medium text-[#121212] text-sm lg:text-base">
                Collections <FaArrowRightLong />
              </button>
            </div>
            <div className="flex flex-col gap-6 md:gap-8">
              {/* 2 */}
              <div className="bg-(--image-bg) p-6 flex items-end justify-between">
                <div className="order-2 w-52 lg:w-72">
                  <img src="./images/11.png" alt="" className="w-full h-full" />
                </div>
                <div>
                  <h1 className="text-[##121212] font-medium text-2xl mb-1 lg:text-3xl">
                    Men’s Set
                  </h1>
                  <button className="flex items-center gap-2 border-b-2 cursor-pointer font-medium text-[#121212] text-sm lg:text-base">
                    Collections <FaArrowRightLong />
                  </button>
                </div>
              </div>
              {/* 3 */}
              <div className="bg-(--image-bg) p-6 flex items-end justify-between">
                <div className="order-2 w-52 lg:w-72">
                  <img src="./images/12.png" alt="" className="w-full h-full" />
                </div>
                <div>
                  <h1 className="text-[##121212] font-medium text-2xl mb-1 lg:text-3xl">
                    Women’s Set
                  </h1>
                  <button className="flex items-center gap-2 border-b-2 cursor-pointer font-medium text-[#121212] text-sm lg:text-base">
                    Collections <FaArrowRightLong />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopCollection;





