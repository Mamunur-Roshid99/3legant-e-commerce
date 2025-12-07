import React from "react";

const categories = [
  {
    id: 1,
    name: "Golf Clubs",
    image: "./images/6.jpg",
  },
  {
    id: 2,
    name: "Golf Balls",
    image: "./images/7.jpg",
  },
  {
    id: 3,
    name: "Golf Bags",
    image: "./images/8.jpg",
  },
  {
    id: 4,
    name: "Clothing & Rainwear",
    image: "./images/2.jpg",
  },
  {
    id: 5,
    name: "Footwear",
    image: "./images/3.png",
  },
  {
    id: 6,
    name: "Accessories",
    image: "./images/5.png",
  },
];

const ShopByCategories = () => {
  return (
    <div className="py-14">
      <div className="max-w-7xl mx-auto px-4 md:px-12 lg:px-24">
        <div className="space-y-8">
          {/* Title */}
          <h1 className="font-semibold text-2xl lg:text-4xl text-center">
            Shop by Categories
          </h1>

          {/* Categories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {categories.map((category) => (
              <div
                key={category.id}
                className="flex flex-col items-center cursor-pointer group"
              >
                {/* Image Container */}
                <div className="bg-(--image-bg) w-full p-8 md:p-12 flex items-center justify-center mb-4">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-auto max-h-48 object-contain"
                  />
                </div>
                {/* Category Name */}
                <h3 className="font-semibold text-(--text-dark) text-base md:text-lg text-center">
                  {category.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopByCategories;

