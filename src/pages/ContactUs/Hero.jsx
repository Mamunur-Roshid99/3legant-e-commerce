import React from "react";
import { MdOutlineNavigateNext } from "react-icons/md";

const Hero = () => {
  return (
    <div className="space-y-4 pt-10">
      <div className="flex items-center gap-2 text-sm font-medium mb-7">
        <h1 className="text-(--text-gray)">Home</h1>
        <MdOutlineNavigateNext />
        <h1 className="cursor-pointer">Contact Us</h1>
      </div>
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-medium text-(--text-dark) leading-tight lg:max-w-3xl">
        We believe in sustainable decor. We’re passionate about life at home.
      </h1>
      <p className="text-(--text-dark) text-sm md:text-base leading-relaxed lg:max-w-4xl">
        Our features timeless furniture, with natural fabrics, curved lines,
        plenty of mirrors and classic design, which can be incorporated into any
        decor project. The pieces enchant for their sobriety, to last for
        generations, faithful to the shapes of each period, with a touch of the
        present.
      </p>
    </div>
  );
};

export default Hero;
