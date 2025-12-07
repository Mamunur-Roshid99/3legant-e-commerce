import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";

const articles = [
  {
    id: 1,
    title: "Air Jordan x Travis Scott Event",
    image: "./images/13.jpg",
    link: "Read More",
  },
  {
    id: 2,
    title: "The timeless classics on the green",
    image: "./images/14.jpg",
    link: "Read More",
  },
  {
    id: 3,
    title: "The 2023 Ryder Cup",
    image: "./images/15.jpg",
    link: "Read More",
  },
];

const LatestArticles = () => {
  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-12 lg:px-24">
        <div className="space-y-10">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h1 className="font-semibold text-2xl md:text-3xl lg:text-4xl text-(--text-dark)">
              Latest Articles
            </h1>
            <button className="flex items-center gap-2 border-b-2 cursor-pointer font-medium text-[#121212] text-sm lg:text-base hover:text-(--secondary) duration-300">
              View More <FaArrowRightLong />
            </button>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {articles.map((article) => (
              <div
                key={article.id}
                className="flex flex-col cursor-pointer group"
              >
                {/* Image */}
                <div className="bg-white mb-4 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                {/* Title */}
                <h2 className="font-semibold text-lg text-(--text-dark) mb-3">
                  {article.title}
                </h2>
                {/* Read More Link */}
                <button className="flex items-center gap-2 border-b cursor-pointer font-medium text-[#121212] text-sm lg:text-base w-fit">
                  Read More <FaArrowRightLong />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LatestArticles;
