import React from "react";
import { MdOutlineMail } from "react-icons/md";

const NewsletterBanner = () => {
  return (
    <div className="bg-(--text-black) mt-8  lg:overflow-hidden">
      <div className="flex items-center justify-center lg:justify-between mx-auto lg:px-2 max-w-7xl px-4">
        {/* left */}
        <div className="hidden lg:block w-[30%] h-86">
          <img src="./images/16.png" alt="" className="w-full h-full" />
        </div>
        {/* content */}
        <div className="text-center py-20 lg:py-0 lg:w-[40%]">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-3 text-(--text-white)">
            Join Our Newsletter
          </h2>
          <p className="text-sm md:text-base text-(--text-white) mb-8">
            Sign up for deals, new products and promotions
          </p>
          {/* email */}
          <div className="flex items-center gap-14 justify-between border-b border-white pb-3">
            <div className="flex items-center gap-2 text-(--text-white)">
              <MdOutlineMail className="text-lg" />
              <span className="text-sm md:text-base">Email address</span>
            </div>
            <button className="text-sm md:text-base hover:text-(--secondary) transition-colors text-(--text-white) cursor-pointer">
              Signup
            </button>
          </div>
        </div>
        {/* right */}
        <div className="hidden lg:block w-[30%] h-86">
          <img src="./images/17.png" alt="" className="w-full h-full" />
        </div>
      </div>
    </div>
  );
};

export default NewsletterBanner;
